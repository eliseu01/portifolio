// Layout dos diagramas de arquitetura dos estudos de caso. Função pura: recebe colunas, caixas e setas
// e devolve coordenadas para um SVG. Duas versões: "wide" (colunas lado a lado, PC) e "narrow" (colunas
// viram linhas, celular). Sem biblioteca de grafos: as posições vêm da coluna/linha declarada nos dados.

import type { Lang, T } from "../data/site";

export type NodeKind = "service" | "store" | "external";

export interface DiagramNode {
  id: string;
  col: number;
  /** Posição vertical na coluna (PC). Pode ser fracionária, ex. 0.5 para centralizar entre duas linhas. */
  row: number;
  label: T;
  sub?: T;
  kind?: NodeKind;
}

export interface DiagramEdge {
  from: string;
  to: string;
  /** Tracejada: assíncrona (fila, webhook, agendamento). */
  dashed?: boolean;
}

export interface Diagram {
  cols: T[];
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export type Mode = "wide" | "narrow";

export interface PlacedNode {
  id: string;
  kind: NodeKind;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string[];
  sub: string[];
}

export interface PlacedEdge {
  d: string;
  dashed: boolean;
}

export interface PlacedTitle {
  text: string;
  x: number;
  y: number;
  anchor: "middle" | "start";
}

export interface Layout {
  width: number;
  height: number;
  nodes: PlacedNode[];
  edges: PlacedEdge[];
  titles: PlacedTitle[];
  font: { label: number; sub: number; title: number; line: number; subLine: number; pad: number };
}

const SPEC = {
  wide: { width: 920, colGap: 56, rowGap: 22, titleH: 30, label: 13, sub: 12, title: 11, line: 17, subLine: 15, pad: 12 },
  narrow: { width: 360, colGap: 10, rowGap: 46, titleH: 22, label: 12, sub: 11, title: 10, line: 16, subLine: 14, pad: 10 },
} as const;

// Largura média de um caractere em em: mono é fixa; a sans (Geist) fica perto de 0,56.
const MONO_EM = 0.6;
const SANS_EM = 0.56;

/** Quebra o texto em linhas de até `max` caracteres, preferindo espaços e depois hífens. */
export function wrap(text: string, max: number): string[] {
  const words = text.split(" ").flatMap((w) => splitLong(w, max));
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (next.length <= max || !cur) cur = next;
    else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function splitLong(word: string, max: number): string[] {
  if (word.length <= max) return [word];
  const cut = word.lastIndexOf("-", max - 1);
  const at = cut > 0 ? cut + 1 : max;
  return [word.slice(0, at), ...splitLong(word.slice(at), max)];
}

type Side = "left" | "right" | "top" | "bottom";

export function layout(diagram: Diagram, lang: Lang, mode: Mode): Layout {
  const s = SPEC[mode];
  const nCols = diagram.cols.length;
  const byId = new Map(diagram.nodes.map((n) => [n.id, n]));

  // 1. Largura de cada caixa.
  const widthOf = new Map<string, number>();
  if (mode === "wide") {
    const w = (s.width - (nCols - 1) * s.colGap) / nCols;
    for (const n of diagram.nodes) widthOf.set(n.id, w);
  } else {
    for (let c = 0; c < nCols; c++) {
      const inRow = diagram.nodes.filter((n) => n.col === c);
      const w = (s.width - (inRow.length - 1) * s.colGap) / Math.max(inRow.length, 1);
      for (const n of inRow) widthOf.set(n.id, w);
    }
  }

  // 2. Texto quebrado e altura uniforme (todas as caixas do diagrama com a mesma altura).
  const text = new Map<string, { label: string[]; sub: string[] }>();
  for (const n of diagram.nodes) {
    const inner = widthOf.get(n.id)! - s.pad * 2;
    text.set(n.id, {
      label: wrap(n.label[lang], Math.floor(inner / (s.label * MONO_EM))),
      sub: n.sub ? wrap(n.sub[lang], Math.floor(inner / (s.sub * SANS_EM))) : [],
    });
  }
  const need = (n: DiagramNode) => {
    const t = text.get(n.id)!;
    return s.pad * 2 + t.label.length * s.line + (t.sub.length ? 4 + t.sub.length * s.subLine : 0);
  };
  // No PC todas as caixas têm a mesma altura (as linhas se alinham entre colunas);
  // no celular cada linha tem a sua, para caixas largas não sobrarem vazias.
  const h = Math.max(...diagram.nodes.map(need));
  const rowH = (c: number) => Math.max(...diagram.nodes.filter((n) => n.col === c).map(need));

  // 3. Posições.
  const nodes: PlacedNode[] = [];
  const titles: PlacedTitle[] = [];
  let height = 0;
  if (mode === "wide") {
    const w = widthOf.get(diagram.nodes[0].id)!;
    diagram.cols.forEach((c, i) =>
      titles.push({ text: c[lang], x: i * (w + s.colGap) + w / 2, y: s.title + 2, anchor: "middle" }),
    );
    for (const n of diagram.nodes) {
      const y = s.titleH + n.row * (h + s.rowGap);
      nodes.push({ id: n.id, kind: n.kind ?? "service", x: n.col * (w + s.colGap), y, w, h, ...text.get(n.id)! });
      height = Math.max(height, y + h);
    }
  } else {
    let y = 0;
    for (let c = 0; c < nCols; c++) {
      titles.push({ text: diagram.cols[c][lang], x: 0, y: y + s.title + 2, anchor: "start" });
      y += s.titleH;
      const inRow = diagram.nodes.filter((n) => n.col === c).sort((a, b) => a.row - b.row);
      const hr = rowH(c);
      let x = 0;
      for (const n of inRow) {
        const w = widthOf.get(n.id)!;
        nodes.push({ id: n.id, kind: n.kind ?? "service", x, y, w, h: hr, ...text.get(n.id)! });
        x += w + s.colGap;
      }
      y += hr + (c < nCols - 1 ? s.rowGap : 0);
    }
    height = y;
  }
  const placed = new Map(nodes.map((n) => [n.id, n]));

  // 4. Setas: escolhe o lado de saída/chegada e espalha as pontas que dividem o mesmo lado.
  const ends = diagram.edges.map((e) => {
    const a = byId.get(e.from)!;
    const b = byId.get(e.to)!;
    let out: Side;
    let inn: Side;
    if (a.col !== b.col) {
      const fwd = b.col > a.col;
      if (mode === "wide") [out, inn] = fwd ? ["right", "left"] : ["left", "right"];
      else [out, inn] = fwd ? ["bottom", "top"] : ["top", "bottom"];
    } else {
      const down = b.row > a.row;
      if (mode === "wide") [out, inn] = down ? ["bottom", "top"] : ["top", "bottom"];
      else [out, inn] = down ? ["right", "left"] : ["left", "right"];
    }
    return { e, a: placed.get(e.from)!, b: placed.get(e.to)!, out, inn };
  });

  const slots = new Map<string, { key: number; set: (p: [number, number]) => void }[]>();
  const points = ends.map(() => ({ p1: [0, 0] as [number, number], p2: [0, 0] as [number, number] }));
  const center = (n: PlacedNode): [number, number] => [n.x + n.w / 2, n.y + n.h / 2];
  ends.forEach((en, i) => {
    const add = (node: PlacedNode, side: Side, other: PlacedNode, set: (p: [number, number]) => void) => {
      const k = `${node.id}:${side}`;
      const vertical = side === "left" || side === "right";
      const key = vertical ? center(other)[1] : center(other)[0];
      (slots.get(k) ?? slots.set(k, []).get(k)!).push({ key, set });
    };
    add(en.a, en.out, en.b, (p) => (points[i].p1 = p));
    add(en.b, en.inn, en.a, (p) => (points[i].p2 = p));
  });
  for (const [k, list] of slots) {
    const [id, side] = k.split(":") as [string, Side];
    const n = placed.get(id)!;
    list.sort((x, y) => x.key - y.key);
    list.forEach((item, j) => {
      const f = (j + 1) / (list.length + 1);
      if (side === "left") item.set([n.x, n.y + n.h * f]);
      if (side === "right") item.set([n.x + n.w, n.y + n.h * f]);
      if (side === "top") item.set([n.x + n.w * f, n.y]);
      if (side === "bottom") item.set([n.x + n.w * f, n.y + n.h]);
    });
  }

  const edges: PlacedEdge[] = ends.map((en, i) => {
    const [x1, y1] = points[i].p1;
    const [x2, y2] = points[i].p2;
    const dir = (side: Side): [number, number] =>
      side === "right" ? [1, 0] : side === "left" ? [-1, 0] : side === "bottom" ? [0, 1] : [0, -1];
    const [ox, oy] = dir(en.out);
    const [ix, iy] = dir(en.inn);
    const c = Math.max(18, (ox ? Math.abs(x2 - x1) : Math.abs(y2 - y1)) * 0.5);
    const d = `M${r(x1)} ${r(y1)} C${r(x1 + ox * c)} ${r(y1 + oy * c)} ${r(x2 + ix * c)} ${r(y2 + iy * c)} ${r(x2)} ${r(y2)}`;
    return { d, dashed: !!en.e.dashed };
  });

  return {
    width: s.width,
    height: Math.ceil(height) + 2,
    nodes,
    edges,
    titles,
    font: { label: s.label, sub: s.sub, title: s.title, line: s.line, subLine: s.subLine, pad: s.pad },
  };
}

const r = (n: number) => Math.round(n * 10) / 10;
