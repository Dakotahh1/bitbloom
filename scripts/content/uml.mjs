// ```uml blocks: class and object diagrams, drawn as SVG when the content is built.
//
//   class Curso                       one box per class, interface, enum or object
//     - sigla: String                 its members, indented: attributes, and methods with ( )
//     + inscribir(a: Alumno): boolean
//     + contar(): int {static}        {static} underlines; {abstracto} turns italic
//   abstract class Figura
//   interface Pagable
//   enum Zona
//     NORTE
//   object ana: Alumno                an object of an object diagram, with its values
//     nota = 6.5
//   object :Proyecto as p2            an anonymous object, named p2 for the lines below
//
//   Curso "1" -- "0..* alumnos" Alumno : inscripción
//   Figura <|-- Circulo               extends (<|..  implements)
//   Pedido *-- "1..*" Item            composition (o-- aggregation)
//   Cliente --> Cuenta                navigable association (..> dependency, .. dashed line)
//   (Persona, Perro) .. Propiedad     association class
//
//   fila: Figura                      optional: the rows, top to bottom
//   fila: Circulo Cuadrado
//
// Each end of a line takes a multiplicity and a role in quotes, and the line a name after ":".
// Without rows, a class goes above the classes that extend or implement it.

const CHAR = 0.632; // advance of Atkinson Hyperlegible Mono, in em
const SIZE = { name: 14, member: 13, small: 12 };
const LINE = { name: 20, member: 18, small: 16 };
const PAD_X = 10;
const PAD_Y = 6;
const GAP_X = 70; // between two boxes joined by a line
const GAP_FREE = 40; // between two boxes with nothing to join them
const GAP_Y = 64;
const MAX_ROW = 520;
const LOOP = 28;

const textWidth = (s, size) => Math.ceil(String(s).length * CHAR * size);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const round = (v) => Math.round(v * 10) / 10;

const ARROWS = [
  // [operator, kind, decoration at the first end, decoration at the second end, swap ends]
  ['<|--', 'extends', 'triangle', null, false],
  ['--|>', 'extends', 'triangle', null, true],
  ['<|..', 'implements', 'triangle', null, false],
  ['..|>', 'implements', 'triangle', null, true],
  ['o--', 'aggregation', 'diamond', null, false],
  ['--o', 'aggregation', 'diamond', null, true],
  ['*--', 'composition', 'filled', null, false],
  ['--*', 'composition', 'filled', null, true],
  ['-->', 'navigable', null, 'arrow', false],
  ['<--', 'navigable', null, 'arrow', true],
  ['..>', 'dependency', null, 'arrow', false],
  ['<..', 'dependency', null, 'arrow', true],
  ['--', 'association', null, null, false],
  ['..', 'dashed', null, null, false],
];
const OPS = ARROWS.map((a) => a[0].replace(/[|*.]/g, '\\$&')).join('|');
const RELATION = new RegExp(`^(\\S+)\\s+(?:"([^"]*)"\\s+)?(${OPS})\\s+(?:"([^"]*)"\\s+)?(\\S+)(?:\\s*:\\s*(.+))?$`);
const DASHED = new Set(['implements', 'dependency', 'dashed']);
const PARENT_KINDS = new Set(['extends', 'implements']);
/** How much of the line each decoration covers, and how far from the box its labels start. */
const DECO_LEN = { triangle: 13, diamond: 18, filled: 18, arrow: 0 };
const LABEL_BACK = { ...DECO_LEN, arrow: 10 };

/** "0..* alumnos" -> { mult: '0..*', role: 'alumnos' } */
function endLabel(text = '') {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const isMult = (w) => /^(?:\d+|\*|n)(?:\.\.(?:\d+|\*|n))?$/.test(w);
  return { mult: words.filter(isMult).join(' '), role: words.filter((w) => !isMult(w)).join(' ') };
}

export function parseUml(src) {
  const elements = [];
  const byId = new Map();
  const edges = [];
  const links = [];
  const rows = [];
  let current = null;

  const fail = (n, msg) => {
    throw new Error(`uml, línea ${n + 1}: ${msg}`);
  };

  for (const [n, raw] of src.replace(/\r/g, '').split('\n').entries()) {
    const line = raw.replace(/\s+$/, '');
    if (!line.trim() || /^\s*\/\//.test(line)) continue;

    if (/^\s/.test(line)) {
      if (!current) fail(n, 'un miembro tiene que ir bajo una clase');
      const indent = line.match(/^\s*/)[0].length;
      current.indent ??= indent;
      // A line indented deeper than the members continues the one before it.
      if (indent > current.indent && current.members.length) current.members[current.members.length - 1] += `\n${line.trim()}`;
      else current.members.push(line.trim());
      continue;
    }
    current = null;

    let m = line.match(/^(abstract class|class|interface|enum)\s+(\S.*)$/);
    if (m) {
      const kind = m[1] === 'abstract class' ? 'abstract' : m[1];
      const title = m[2].trim();
      current = { id: title.split(/\s+/)[0], kind, title, members: [] };
    } else if ((m = line.match(/^object\s+(\S.*?)(?:\s+as\s+(\S+))?$/))) {
      const title = m[1].replace(/\s*:\s*/, ':');
      const id = m[2] ?? (title.startsWith(':') ? title : title.split(':')[0]);
      current = { id, kind: 'object', title, members: [] };
    } else if ((m = line.match(/^fila:\s*(.+)$/))) {
      rows.push(m[1].trim().split(/\s+/));
      continue;
    } else if ((m = line.match(/^\((\S+?),\s*(\S+?)\)\s+\.\.\s+(\S+)$/))) {
      links.push({ a: m[1], b: m[2], cls: m[3], n });
      continue;
    } else if ((m = line.match(RELATION))) {
      const [, left, leftLabel, op, rightLabel, right, name] = m;
      const [, kind, decoFirst, decoSecond, swap] = ARROWS.find((a) => a[0] === op);
      const first = { id: left, ...endLabel(leftLabel) };
      const second = { id: right, ...endLabel(rightLabel) };
      const [a, b] = swap ? [second, first] : [first, second];
      edges.push({ a, b, kind, decoA: decoFirst, decoB: decoSecond, name: name?.trim() ?? '', n });
      continue;
    } else {
      fail(n, `no se entiende "${line.trim()}"`);
    }

    if (byId.has(current.id)) fail(n, `"${current.id}" aparece dos veces`);
    byId.set(current.id, current);
    elements.push(current);
  }

  for (const e of edges) {
    for (const end of [e.a, e.b]) if (!byId.has(end.id)) fail(e.n, `"${end.id}" no está declarada`);
  }
  for (const l of links) {
    for (const id of [l.a, l.b, l.cls]) if (!byId.has(id)) fail(l.n, `"${id}" no está declarada`);
    if (!edges.some((e) => (e.a.id === l.a && e.b.id === l.b) || (e.a.id === l.b && e.b.id === l.a)))
      fail(l.n, `no hay una línea entre ${l.a} y ${l.b} para su clase asociación`);
  }
  const seen = new Set();
  for (const id of rows.flat()) {
    if (!byId.has(id)) throw new Error(`uml: la fila nombra "${id}", que no está declarada`);
    if (seen.has(id)) throw new Error(`uml: "${id}" está en dos filas`);
    seen.add(id);
  }
  if (!elements.length) throw new Error('uml: el diagrama no tiene clases');

  for (const el of elements) sortMembers(el);
  return { elements, edges, links, rows };
}

/** Splits an element's lines into its compartments. */
function sortMembers(el) {
  el.values = [];
  el.attrs = [];
  el.ops = [];
  for (const text of el.members) {
    const member = {
      lines: text.replace(/\s*\{(?:static|estático)\}/, '').split('\n'),
      isStatic: /\{(?:static|estático)\}/.test(text),
      isAbstract: /\{(?:abstracto|abstract)\}/.test(text),
    };
    member.text = member.lines.join(' ');
    if (el.kind === 'enum' && /^[A-ZÁÉÍÓÚÑ][A-ZÁÉÍÓÚÑ0-9_]*(?:\(.*\))?,?$/.test(text)) el.values.push(member);
    else if (el.kind !== 'object' && text.includes('(')) el.ops.push(member);
    else el.attrs.push(member);
  }
}

/** The lines of each compartment, and the size of the box. */
function measure(el) {
  const head = [];
  if (el.kind === 'interface') head.push({ text: '«interfaz»', cls: 'uml-stereo', size: SIZE.small, line: LINE.small });
  if (el.kind === 'enum') head.push({ text: '«enum»', cls: 'uml-stereo', size: SIZE.small, line: LINE.small });
  if (el.kind === 'object') head.push({ text: el.title, cls: 'uml-object', size: SIZE.member, line: LINE.name, underline: true });
  else head.push({ text: el.title, cls: el.kind === 'abstract' ? 'uml-name uml-abstract' : 'uml-name', size: SIZE.name, line: LINE.name });
  if (el.kind === 'abstract') head.push({ text: '{abstracta}', cls: 'uml-stereo', size: SIZE.small, line: LINE.small });

  const sections = [];
  const hasMembers = el.values.length + el.attrs.length + el.ops.length > 0;
  if (el.kind === 'enum') {
    if (el.values.length) sections.push(el.values);
    if (el.attrs.length || el.ops.length) sections.push(el.attrs, el.ops);
  } else if (el.kind === 'interface') {
    if (el.attrs.length) sections.push(el.attrs);
    sections.push(el.ops);
  } else if (el.kind === 'object') {
    if (el.attrs.length) sections.push(el.attrs);
  } else if (hasMembers) {
    sections.push(el.attrs, el.ops);
  }

  let w = 90;
  for (const h of head) w = Math.max(w, textWidth(h.text, h.size) + 2 * PAD_X);
  // A continued line is indented two characters under the first one.
  const indent = 2 * CHAR * SIZE.member;
  for (const s of sections)
    for (const m of s) for (const [i, l] of m.lines.entries()) w = Math.max(w, textWidth(l, SIZE.member) + (i ? indent : 0) + 2 * PAD_X);
  const headH = 2 * PAD_Y + head.reduce((t, h) => t + h.line, 0);
  const count = (s) => s.reduce((t, m) => t + m.lines.length, 0);
  const sectionH = sections.map((s) => (s.length ? 2 * PAD_Y + count(s) * LINE.member : 12));
  el.box = { w, h: headH + sectionH.reduce((t, h) => t + h, 0), headH, sectionH, head, sections };
}

/** Which row each element goes in. */
function assignRows(model) {
  const { elements, edges, links, rows } = model;
  if (rows.length) {
    const out = rows.map((r) => r.slice());
    const placed = new Set(out.flat());
    const rest = elements.filter((e) => !placed.has(e.id)).map((e) => e.id);
    if (rest.length) out.push(rest);
    return out;
  }
  const rank = new Map(elements.map((e) => [e.id, 0]));
  // A parent goes above its children; repeat until stable (the graph is small and has no cycles).
  for (let i = 0; i <= elements.length; i++) {
    for (const e of edges) {
      if (PARENT_KINDS.has(e.kind) && e.a.id !== e.b.id) rank.set(e.b.id, Math.max(rank.get(e.b.id), rank.get(e.a.id) + 1));
    }
    // An association class goes below the two classes it joins.
    for (const l of links) rank.set(l.cls, Math.max(rank.get(l.cls), Math.max(rank.get(l.a), rank.get(l.b)) + 1));
  }
  const out = [];
  for (const e of elements) (out[rank.get(e.id)] ??= []).push(e.id);
  return out.filter(Boolean);
}

/**
 * A single row of classes that is too wide for the panel of a statement becomes a column, when the
 * lines join each class to the next one.
 */
function stackWideRow(model, rows, byId, gapAfter) {
  if (model.rows.length || rows.length !== 1 || rows[0].length < 2) return rows;
  const [ids] = rows;
  const width = ids.reduce((t, id, i) => t + byId.get(id).box.w + (i ? gapAfter(byId.get(ids[i - 1]), byId.get(id)) : 0), 0);
  const chain = model.edges.every((e) => Math.abs(ids.indexOf(e.a.id) - ids.indexOf(e.b.id)) <= 1);
  return width > MAX_ROW && chain ? ids.map((id) => [id]) : rows;
}

const smallWidth = (s) => (s ? textWidth(s, SIZE.small) : 0);
/** Multiplicity and role in one piece, for lines that have another one close by. */
const together = (end) => [end.mult, end.role].filter(Boolean).join(' ');

/** Room that a horizontal line needs for its labels; `joined` when they all go on the same side. */
function lineRoom(e, joined) {
  const ends = (LABEL_BACK[e.decoA] ?? 0) + (LABEL_BACK[e.decoB] ?? 0) + 2 * 6;
  const side = (...labels) => labels.filter(Boolean).reduce((t, s) => t + smallWidth(s) + 22, ends - 8);
  if (joined) return side(together(e.a), e.name, together(e.b));
  return Math.max(side(e.a.mult, e.name, e.b.mult), side(e.a.role, e.b.role));
}
const samePair = (e, a, b) => (e.a.id === a && e.b.id === b) || (e.a.id === b && e.b.id === a);

/** Places the boxes: rows top to bottom, each one left to right. */
function layout(model) {
  const byId = new Map(model.elements.map((e) => [e.id, e]));
  for (const el of model.elements) measure(el);

  // Room between two neighbors for the labels of the lines that join them.
  const gapAfter = (a, b) => {
    const loops = model.edges.filter((e) => e.a.id === a.id && e.b.id === a.id);
    const lines = a.id === b.id ? [] : model.edges.filter((e) => samePair(e, a.id, b.id));
    let gap = loops.length + lines.length ? GAP_X : GAP_FREE;
    for (const e of loops) {
      gap = Math.max(gap, LOOP + smallWidth(e.name), smallWidth(together(e.a)), smallWidth(together(e.b))) + 30;
    }
    // The line of an association class comes down between the roles.
    const hung = model.links.some((l) => [l.a, l.b].includes(a.id) && [l.a, l.b].includes(b.id));
    for (const e of lines) gap = Math.max(gap, lineRoom(e, lines.length > 1) + (hung ? 20 : 0));
    return gap;
  };
  const rows = stackWideRow(model, assignRows(model), byId, gapAfter).map((ids) => ids.map((id) => byId.get(id)));

  let y = 0;
  model.rowTop = [];
  model.rowBottom = [];
  for (const [r, row] of rows.entries()) {
    let x = 0;
    for (const [i, el] of row.entries()) {
      if (i) x += gapAfter(row[i - 1], el);
      Object.assign(el, { x, y, row: r, col: i });
      x += el.box.w;
    }
    const h = Math.max(...row.map((el) => el.box.h));
    model.rowTop.push(y);
    model.rowBottom.push(y + h);
    y += h + GAP_Y;
  }

  // Children under their parents and parents over their children, keeping order and gaps.
  const parentsOf = (el) => model.edges.filter((e) => PARENT_KINDS.has(e.kind) && e.b.id === el.id).map((e) => byId.get(e.a.id));
  const childrenOf = (el) => model.edges.filter((e) => PARENT_KINDS.has(e.kind) && e.a.id === el.id).map((e) => byId.get(e.b.id));
  const center = (el) => el.x + el.box.w / 2;
  // `want` gives the center a box should have, or null if it has nothing to line up with: those stay
  // next to their neighbors.
  const settle = (row, want) => {
    const wanted = row.map(want);
    const first = wanted.findIndex((x) => x !== null);
    if (first === -1) return;
    const after = (i) => row[i - 1].x + row[i - 1].box.w + gapAfter(row[i - 1], row[i]);
    for (let i = first, last; i < row.length; i = last + 1) {
      last = i;
      row[i].x = i === first ? 0 : after(i);
      if (wanted[i] === null) continue;
      // Neighbors that want the same place, such as two parents of one class, share it.
      while (last + 1 < row.length && wanted[last + 1] !== null && Math.abs(wanted[last + 1] - wanted[i]) < 0.5) {
        last++;
        row[last].x = after(last);
      }
      const move = wanted[i] - (center(row[i]) + center(row[last])) / 2;
      for (let k = i; k <= last; k++) row[k].x += i === first ? move : Math.max(0, move);
    }
    for (let i = first - 1; i >= 0; i--) row[i].x = row[i + 1].x - gapAfter(row[i], row[i + 1]) - row[i].box.w;
  };
  // Without parents or children in that row, a box lines up with the ones it is associated with.
  const linkedTo = (el, row) =>
    model.edges
      .filter((e) => e.a.id === el.id || e.b.id === el.id)
      .map((e) => byId.get(e.a.id === el.id ? e.b.id : e.a.id))
      .filter((o) => o.row === row);
  // An association class goes under the middle of the line it hangs from.
  const underLine = (el) => {
    const link = model.links.find((l) => l.cls === el.id);
    if (!link) return null;
    const [l, r] = [byId.get(link.a), byId.get(link.b)].sort((p, q) => p.x - q.x);
    return l.row === el.row - 1 && r.row === l.row ? (l.x + l.box.w + r.x) / 2 : null;
  };
  const inRow = (list, row, el) => {
    const near = list.filter((o) => o.row === row);
    return near.length ? near : linkedTo(el, row);
  };
  for (let r = 1; r < rows.length; r++) {
    settle(rows[r], (el) => {
      const hung = underLine(el);
      if (hung !== null) return hung;
      const above = inRow(parentsOf(el), r - 1, el);
      return above.length ? above.reduce((t, p) => t + center(p), 0) / above.length : null;
    });
  }
  for (let r = rows.length - 2; r >= 0; r--) {
    settle(rows[r], (el) => {
      const below = inRow(childrenOf(el), r + 1, el).map(center);
      return below.length ? (Math.min(...below) + Math.max(...below)) / 2 : null;
    });
  }
  model.rows = rows;
}

/** The path of a line between two boxes: a list of points from a to b. */
function route(model, a, b, shift) {
  const cx = (el) => el.x + el.box.w / 2;
  if (a === b) {
    const r = a.x + a.box.w;
    const y1 = a.y + Math.min(a.box.h * 0.3, 24);
    const y2 = a.y + Math.max(a.box.h * 0.7, a.box.h - 24);
    return [
      [r, y1],
      [r + LOOP, y1],
      [r + LOOP, y2],
      [r, y2],
    ];
  }
  if (a.row === b.row) {
    const [l, r] = a.col < b.col ? [a, b] : [b, a];
    if (Math.abs(a.col - b.col) === 1) {
      const y = l.y + Math.min(l.box.h, r.box.h) / 2 + shift;
      const pts = [
        [l.x + l.box.w, y],
        [r.x, y],
      ];
      return l === a ? pts : pts.reverse();
    }
    const below = Math.max(...model.rows[a.row].map((el) => el.y + el.box.h)) + 18 + Math.abs(shift);
    return [
      [cx(a) + shift, a.y + a.box.h],
      [cx(a) + shift, below],
      [cx(b) + shift, below],
      [cx(b) + shift, b.y + b.box.h],
    ];
  }
  const [up, down] = a.row < b.row ? [a, b] : [b, a];
  const lo = Math.max(up.x, down.x) + 14;
  const hi = Math.min(up.x + up.box.w, down.x + down.box.w) - 14;
  let pts;
  if (hi >= lo) {
    const x = (lo + hi) / 2 + shift;
    pts = [
      [x, up.y + up.box.h],
      [x, down.y],
    ];
  } else {
    // Of two lines side by side, the one that starts closer to the other box turns first.
    const mid = (model.rowBottom[up.row] + model.rowTop[up.row + 1]) / 2 - shift * Math.sign(cx(down) - cx(up));
    pts = [
      [cx(up) + shift, up.y + up.box.h],
      [cx(up) + shift, mid],
      [cx(down) + shift, mid],
      [cx(down) + shift, down.y],
    ];
  }
  return up === a ? pts : pts.reverse();
}

/** Draws into a list of SVG pieces and keeps track of how far they reach. */
class Canvas {
  constructor() {
    this.parts = [];
    this.box = [Infinity, Infinity, -Infinity, -Infinity];
  }
  grow(x0, y0, x1, y1) {
    const b = this.box;
    this.box = [Math.min(b[0], x0), Math.min(b[1], y0), Math.max(b[2], x1), Math.max(b[3], y1)];
  }
  points(pts) {
    for (const [x, y] of pts) this.grow(x, y, x, y);
  }
  add(svg) {
    this.parts.push(svg);
  }
  path(cls, pts) {
    this.points(pts);
    this.add(`<path class="${cls}" d="M${pts.map(([x, y]) => `${round(x)} ${round(y)}`).join(' L')}"/>`);
  }
  text(x, y, s, cls, anchor = 'start', size = SIZE.small) {
    if (!s) return;
    const w = textWidth(s, size);
    const x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2;
    this.grow(x0, y - size, x0 + w, y + 4);
    const a = anchor === 'start' ? '' : ` text-anchor="${anchor}"`;
    this.add(`<text x="${round(x)}" y="${round(y)}"${cls ? ` class="${cls}"` : ''}${a}>${esc(s)}</text>`);
  }
}

/** The shape at the end of a line that arrives at p going in direction d. */
function decoration(c, kind, p, d) {
  if (!kind) return;
  const [x, y] = p;
  const [dx, dy] = d;
  const at = (back, side) => [x - dx * back - dy * side, y - dy * back + dx * side];
  const list = (pts) => pts.map(([px, py]) => `${round(px)},${round(py)}`).join(' ');
  let pts;
  if (kind === 'triangle') pts = [p, at(13, 7.5), at(13, -7.5)];
  else if (kind === 'arrow') pts = [at(10, 5.5), p, at(10, -5.5)];
  else pts = [p, at(9, 5.5), at(18, 0), at(9, -5.5)];
  c.points(pts);
  if (kind === 'arrow') c.add(`<polyline class="uml-edge" points="${list(pts)}"/>`);
  else c.add(`<polygon class="${kind === 'filled' ? 'uml-filled' : 'uml-hollow'}" points="${list(pts)}"/>`);
}

/**
 * Multiplicity on one side of the line and role on the other, next to the box. With `side`, both go
 * above or to the left (-1), or below or to the right (1): the other side belongs to another line.
 */
function endLabels(c, end, p, d, deco, side = 0) {
  const back = (LABEL_BACK[deco] ?? 0) + 6;
  const [x, y] = [p[0] - d[0] * back, p[1] - d[1] * back];
  // Above a box, with no arrow in between, the text needs some air under it.
  const ty = d[1] > 0 ? y + (LABEL_BACK[deco] ? 4 : 0) : y + 8;
  if (side) {
    if (d[1] === 0) c.text(x, side < 0 ? y - 6 : y + 15, together(end), 'uml-label', d[0] > 0 ? 'end' : 'start');
    else c.text(x + 7 * side, ty, together(end), 'uml-label', side < 0 ? 'end' : 'start');
  } else if (d[1] === 0) {
    const anchor = d[0] > 0 ? 'end' : 'start';
    c.text(x, y - 6, end.mult, 'uml-label', anchor);
    c.text(x, y + 15, end.role, 'uml-label', anchor);
  } else {
    c.text(x + 7, ty, end.mult, 'uml-label', 'start');
    c.text(x - 7, ty, end.role, 'uml-label', 'end');
  }
}

const unit = (from, to) => {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len = Math.hypot(dx, dy) || 1;
  return [dx / len, dy / len];
};

/** Cuts a path short so the line ends at the back of its decoration. */
function trim(points, atEnd, by) {
  if (!by) return points;
  const pts = points.map((p) => p.slice());
  const [i, j] = atEnd ? [pts.length - 1, pts.length - 2] : [0, 1];
  const d = unit(pts[j], pts[i]);
  pts[i] = [pts[i][0] - d[0] * by, pts[i][1] - d[1] * by];
  return pts;
}

function midpoint(points) {
  const len = (s) => Math.hypot(s[1][0] - s[0][0], s[1][1] - s[0][1]);
  let best = [points[0], points[1]];
  for (let i = 1; i < points.length - 1; i++) if (len([points[i], points[i + 1]]) > len(best)) best = [points[i], points[i + 1]];
  return { x: (best[0][0] + best[1][0]) / 2, y: (best[0][1] + best[1][1]) / 2, horizontal: best[0][1] === best[1][1] };
}

/** Where to center the name of a horizontal line: between the labels of its ends. */
function nameX(e, full, m, side) {
  if (full.length !== 2) return m.x;
  const taken = (end, deco) => (LABEL_BACK[deco] ?? 0) + 6 + smallWidth(side ? together(end) : end.mult);
  const away = (taken(e.a, e.decoA) - taken(e.b, e.decoB)) / 2;
  return m.x + (full[0][0] < full[1][0] ? away : -away);
}

function drawEdges(c, model) {
  const byId = new Map(model.elements.map((e) => [e.id, e]));
  const routes = new Map();

  // extends and implements toward the row just above share one bus per parent.
  const buses = new Map();
  const rest = [];
  for (const e of model.edges) {
    const a = byId.get(e.a.id);
    const b = byId.get(e.b.id);
    if (PARENT_KINDS.has(e.kind) && b.row === a.row + 1 && !e.a.mult && !e.b.mult && !e.name) {
      const key = `${e.a.id}|${e.kind}`;
      if (!buses.has(key)) buses.set(key, { parent: a, kind: e.kind, children: [] });
      buses.get(key).children.push(b);
    } else rest.push(e);
  }
  const perGap = new Map();
  for (const bus of buses.values()) perGap.set(bus.parent.row, [...(perGap.get(bus.parent.row) ?? []), bus]);

  // A class with several parents gets one line per parent, side by side and in the order of the parents.
  const topOf = (bus) => bus.parent.x + bus.parent.box.w / 2;
  const arrival = (bus, ch) => {
    const mine = [...buses.values()].filter((o) => o.children.includes(ch)).sort((p, q) => topOf(p) - topOf(q));
    const step = Math.min(26, ch.box.w / (mine.length + 1));
    return ch.x + ch.box.w / 2 + (mine.indexOf(bus) - (mine.length - 1) / 2) * step;
  };
  for (const [row, list] of perGap) {
    const mid = (model.rowBottom[row] + model.rowTop[row + 1]) / 2;
    for (const [k, bus] of list.entries()) {
      const busY = mid + (k - (list.length - 1) / 2) * 10;
      const px = bus.parent.x + bus.parent.box.w / 2;
      const top = bus.parent.y + bus.parent.box.h;
      const xs = bus.children.map((ch) => arrival(bus, ch));
      const cls = `uml-edge${bus.kind === 'implements' ? ' uml-dashed' : ''}`;
      c.path(cls, [
        [px, top + 13],
        [px, busY],
      ]);
      const lo = Math.min(px, ...xs);
      const hi = Math.max(px, ...xs);
      if (hi > lo)
        c.path(cls, [
          [lo, busY],
          [hi, busY],
        ]);
      for (const [i, ch] of bus.children.entries())
        c.path(cls, [
          [xs[i], busY],
          [xs[i], ch.y],
        ]);
      decoration(c, 'triangle', [px, top], [0, -1]);
    }
  }

  // Lines between the same two boxes go side by side.
  const pairCount = new Map();
  const pairKey = (e) => [e.a.id, e.b.id].sort().join('|');
  for (const e of rest) pairCount.set(pairKey(e), (pairCount.get(pairKey(e)) ?? 0) + 1);
  const pairSeen = new Map();

  for (const e of rest) {
    const key = pairKey(e);
    const k = pairSeen.get(key) ?? 0;
    pairSeen.set(key, k + 1);
    const lines = pairCount.get(key);
    const shift = (k - (lines - 1) / 2) * (lines > 2 ? 40 : 22);
    const loop = e.a.id === e.b.id;
    const side = lines === 2 && !loop ? (k ? 1 : -1) : 0;
    const full = route(model, byId.get(e.a.id), byId.get(e.b.id), shift);
    routes.set(e, full);
    const dA = unit(full[1], full[0]);
    const dB = unit(full[full.length - 2], full[full.length - 1]);
    const pts = trim(trim(full, false, DECO_LEN[e.decoA] ?? 0), true, DECO_LEN[e.decoB] ?? 0);
    c.path(`uml-edge${DASHED.has(e.kind) ? ' uml-dashed' : ''}`, pts);
    decoration(c, e.decoA, full[0], dA);
    decoration(c, e.decoB, full[full.length - 1], dB);
    endLabels(c, e.a, full[0], dA, e.decoA, loop ? -1 : side);
    endLabels(c, e.b, full[full.length - 1], dB, e.decoB, loop ? 1 : side);
    if (e.name) {
      const m = midpoint(full);
      if (m.horizontal && !loop) c.text(nameX(e, full, m, side), side > 0 ? m.y + 15 : m.y - 6, e.name, 'uml-label uml-assoc', 'middle');
      else if (side < 0) c.text(m.x - 8, m.y + 4, e.name, 'uml-label uml-assoc', 'end');
      else c.text(m.x + 8, m.y + 4, e.name, 'uml-label uml-assoc');
    }
  }

  for (const l of model.links) {
    const e = model.edges.find((x) => samePair(x, l.a, l.b));
    const full = routes.get(e) ?? route(model, byId.get(e.a.id), byId.get(e.b.id), 0);
    const m = midpoint(full);
    const cls = byId.get(l.cls);
    const target = cls.y > m.y ? [cls.x + cls.box.w / 2, cls.y] : [cls.x + cls.box.w / 2, cls.y + cls.box.h];
    c.path('uml-edge uml-dashed', [[m.x, m.y], target]);
  }
}

function drawBox(c, el) {
  const { x, y } = el;
  const { w, h, headH, sectionH, head, sections } = el.box;
  c.grow(x, y, x + w, y + h);
  c.add(`<rect class="uml-box" x="${round(x)}" y="${round(y)}" width="${w}" height="${h}" rx="3"/>`);
  c.add(`<rect class="uml-head" x="${round(x + 0.75)}" y="${round(y + 0.75)}" width="${w - 1.5}" height="${headH - 0.75}" rx="2.5"/>`);
  let ty = y + PAD_Y;
  for (const line of head) {
    const base = ty + line.line * 0.72;
    c.text(x + w / 2, base, line.text, line.cls, 'middle', line.size);
    if (line.underline) {
      const half = textWidth(line.text, line.size) / 2;
      c.path('uml-rule', [
        [x + w / 2 - half, base + 3],
        [x + w / 2 + half, base + 3],
      ]);
    }
    ty += line.line;
  }
  let sy = y + headH;
  for (const [i, section] of sections.entries()) {
    c.path('uml-sep', [
      [x, sy],
      [x + w, sy],
    ]);
    let my = sy + PAD_Y;
    for (const m of section) {
      for (const [i, l] of m.lines.entries()) {
        const base = my + LINE.member * 0.72;
        const lx = x + PAD_X + (i ? 2 * CHAR * SIZE.member : 0);
        c.text(lx, base, l, m.isAbstract ? 'uml-abstract' : '', 'start', SIZE.member);
        if (m.isStatic)
          c.path('uml-rule', [
            [lx, base + 3],
            [lx + textWidth(l, SIZE.member), base + 3],
          ]);
        my += LINE.member;
      }
    }
    sy += sectionH[i];
  }
}

const KIND_WORD = { class: 'Clase', abstract: 'Clase abstracta', interface: 'Interfaz', enum: 'Enum', object: 'Objeto' };
const VERB = {
  extends: 'es la superclase de',
  implements: 'es implementada por',
  aggregation: 'agrupa a',
  composition: 'se compone de',
  navigable: 'conoce a',
  dependency: 'usa a',
  association: 'se relaciona con',
  dashed: 'se relaciona con',
};

/** The diagram in words, for screen readers. */
function describe(model) {
  const isObjects = model.elements.every((e) => e.kind === 'object');
  const parts = [isObjects ? 'Diagrama de objetos.' : 'Diagrama de clases.'];
  for (const el of model.elements) {
    const members = [...el.values, ...el.attrs, ...el.ops].map((m) => m.text).join('; ');
    parts.push(`${KIND_WORD[el.kind]} ${el.title}${members ? `: ${members}` : ''}.`);
  }
  const end = (x) => [x.id, x.mult && `(${x.mult})`, x.role && `como ${x.role}`].filter(Boolean).join(' ');
  for (const e of model.edges) parts.push(`${end(e.a)} ${VERB[e.kind]} ${end(e.b)}${e.name ? `, en la asociación ${e.name}` : ''}.`);
  for (const l of model.links) parts.push(`${l.cls} es la clase de la asociación entre ${l.a} y ${l.b}.`);
  return parts.join(' ');
}

export function renderUml(src) {
  const model = parseUml(src);
  layout(model);
  const lines = new Canvas();
  drawEdges(lines, model);
  const boxes = new Canvas();
  for (const el of model.elements) drawBox(boxes, el);
  const pad = 8;
  const x0 = Math.floor(Math.min(lines.box[0], boxes.box[0]) - pad);
  const y0 = Math.floor(Math.min(lines.box[1], boxes.box[1]) - pad);
  const w = Math.ceil(Math.max(lines.box[2], boxes.box[2]) + pad - x0);
  const h = Math.ceil(Math.max(lines.box[3], boxes.box[3]) + pad - y0);
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${w} ${h}" style="width: ${round(w / 16)}rem; min-width: ${round((w * 0.8) / 16)}rem" aria-hidden="true" focusable="false">` +
    lines.parts.join('') +
    boxes.parts.join('') +
    '</svg>';
  return `<figure class="uml" role="img" aria-label="${esc(describe(model))}">${svg}</figure>\n`;
}
