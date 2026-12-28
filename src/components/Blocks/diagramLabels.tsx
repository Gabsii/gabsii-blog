/**
 * Label helpers for the Flow Diagram block, kept apart so other SVG blocks can reuse them.
 * Text is fitted by character count, not measured, so it renders on the server.
 */

const SOFT_HYPHEN = '\u00AD';
// Rough average glyph width of the label fonts, in em. Good enough to decide
// when a label must break or shrink; no text measuring on the server.
const GLYPH_EM = 0.56;

export const visible = (text: string) => text.replaceAll(SOFT_HYPHEN, '');
const emWidth = (text: string) => visible(text).length * GLYPH_EM;

/**
 * Fits a box label: one line at 20px if it fits, otherwise two lines broken at
 * the space or soft hyphen (U+00AD) that balances them best, shrinking to 14px
 * at most. A single long word without a soft hyphen shrinks instead.
 */
export function fitLabel(label: string, boxWidth: number): { lines: string[]; fontSize: number } {
  const room = boxWidth - 20;
  if (emWidth(label) * 20 <= room) return { lines: [visible(label)], fontSize: 20 };

  const cuts: [string, string][] = [];
  for (let i = 0; i < label.length; i++) {
    if (label[i] === ' ') cuts.push([label.slice(0, i), label.slice(i + 1)]);
    if (label[i] === SOFT_HYPHEN) cuts.push([`${label.slice(0, i)}-`, label.slice(i + 1)]);
  }

  if (cuts.length === 0) {
    return { lines: [visible(label)], fontSize: Math.max(13, room / emWidth(label)) };
  }

  const best = cuts
    .map((cut) => ({ lines: cut.map(visible), width: Math.max(...cut.map(emWidth)) }))
    .reduce((a, b) => (b.width < a.width ? b : a));

  return { lines: best.lines, fontSize: Math.max(14, Math.min(20, room / best.width)) };
}

/** Arrow labels shrink from 14px to 11px to stay inside the gap. */
export const edgeFontSize = (label: string, gap: number) =>
  Math.max(11, Math.min(14, (gap - 12) / (visible(label).length * 0.5)));

export const BoxLabel = ({
  x,
  y,
  width,
  height,
  label,
  inverted,
  scale = 1,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  inverted?: boolean;
  /** Multiplies the fitted size, e.g. for a hub's larger centre box. */
  scale?: number;
}) => {
  const fitted = fitLabel(label, width / scale);
  const lines = fitted.lines;
  const fontSize = fitted.fontSize * scale;
  const lineHeight = fontSize * 1.15;
  const firstBaseline = y + height / 2 - ((lines.length - 1) * lineHeight) / 2 + fontSize * 0.35;

  return (
    <text
      textAnchor="middle"
      className={`font-piazzolla font-semibold ${inverted ? 'fill-primary' : 'fill-secondary'}`}
      fontSize={fontSize}
    >
      {lines.map((line, i) => (
        <tspan key={i} x={x + width / 2} y={firstBaseline + i * lineHeight}>
          {line}
        </tspan>
      ))}
    </text>
  );
};
