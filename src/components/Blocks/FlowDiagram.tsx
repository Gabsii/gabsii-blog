import Section from '../Atoms/Section';
import { SectionHeading } from './ProcessSteps';
import { BoxLabel, edgeFontSize, visible } from './diagramLabels';

type FlowNode = {
  label: string;
  edgeLabel?: string | null;
  emphasis?: boolean | null;
  id?: string | null;
};

type FlowDiagramBlock = {
  title?: string | null;
  intro?: string | null;
  nodes: FlowNode[];
  aside?: {
    label?: string | null;
    edgeLabel?: string | null;
    attachTo?: number | null;
  } | null;
  caption?: string | null;
  id?: string | null;
  blockName?: string | null;
  blockType: 'flow-diagram';
};

type FlowDiagramProps = {
  block: FlowDiagramBlock;
};

const WIDTH = 1000;
const BOX_HEIGHT = 64;
const TOP = 30;
const ASIDE_TOP = 176;
/**
 * Flow diagram block: boxes left to right joined by labelled arrows, drawn as
 * inline SVG. Colours come from currentColor and the theme tokens, so it reads
 * in light and dark mode. Scrolls sideways on narrow screens instead of
 * shrinking the text.
 */
const FlowDiagram = ({ block }: FlowDiagramProps) => {
  const { title, intro, nodes, aside, caption } = block;
  if (!nodes?.length) return null;

  const count = nodes.length;
  // Arrows get a fixed share of the width; boxes split the rest.
  const gap = count > 4 ? 90 : 120;
  const boxWidth = (WIDTH - gap * (count - 1)) / count;
  const x = (i: number) => i * (boxWidth + gap);

  const attachIndex = aside?.label && aside.attachTo ? Math.min(aside.attachTo, count) - 1 : -1;
  const hasAside = attachIndex >= 0;
  const height = hasAside ? ASIDE_TOP + BOX_HEIGHT + 10 : TOP + BOX_HEIGHT + 10;
  const description = nodes.map((node) => visible(node.label)).join(' → ');

  return (
    <Section>
      <SectionHeading title={title} intro={intro} />
      <figure className="m-0">
        <div className="border border-secondary/15 rounded-md p-4 lg:p-9 overflow-x-auto text-secondary">
          <svg
            viewBox={`0 0 ${WIDTH} ${height}`}
            role="img"
            aria-label={hasAside ? `${description}; ${visible(aside!.label!)}` : description}
            className="block w-full min-w-155 h-auto"
          >
            <defs>
              <marker id={`arrow-${block.id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto">
                <path d="M0 0L10 5L0 10z" className="fill-grey" />
              </marker>
            </defs>

            {nodes.map((node, i) => {
              const left = x(i);
              const next = i < count - 1;
              const y = TOP + BOX_HEIGHT / 2;

              return (
                <g key={node.id ?? i}>
                  <rect
                    x={left}
                    y={TOP}
                    width={boxWidth}
                    height={BOX_HEIGHT}
                    rx={4}
                    className={node.emphasis ? 'fill-secondary stroke-secondary' : 'fill-none stroke-secondary'}
                    strokeWidth={1.5}
                  />
                  <BoxLabel x={left} y={TOP} width={boxWidth} height={BOX_HEIGHT} label={node.label} inverted={!!node.emphasis} />
                  {next && (
                    <>
                      <line
                        x1={left + boxWidth}
                        y1={y}
                        x2={left + boxWidth + gap - 6}
                        y2={y}
                        className="stroke-grey"
                        strokeWidth={1.5}
                        markerEnd={`url(#arrow-${block.id})`}
                      />
                      {node.edgeLabel && (
                        <text
                          x={left + boxWidth + gap / 2}
                          y={y - 12}
                          textAnchor="middle"
                          className="font-suisse fill-grey"
                          fontSize={edgeFontSize(node.edgeLabel, gap)}
                        >
                          {visible(node.edgeLabel)}
                        </text>
                      )}
                    </>
                  )}
                </g>
              );
            })}

            {hasAside && (
              <g>
                <rect
                  x={x(attachIndex)}
                  y={ASIDE_TOP}
                  width={boxWidth}
                  height={BOX_HEIGHT}
                  rx={4}
                  className="fill-none stroke-secondary"
                  strokeWidth={1.5}
                />
                <BoxLabel x={x(attachIndex)} y={ASIDE_TOP} width={boxWidth} height={BOX_HEIGHT} label={aside!.label!} />
                <line
                  x1={x(attachIndex) + boxWidth / 2}
                  y1={ASIDE_TOP}
                  x2={x(attachIndex) + boxWidth / 2}
                  y2={TOP + BOX_HEIGHT + 8}
                  className="stroke-grey"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  markerEnd={`url(#arrow-${block.id})`}
                />
                {aside!.edgeLabel && (
                  <text
                    x={x(attachIndex) + boxWidth / 2 + 17}
                    y={(ASIDE_TOP + TOP + BOX_HEIGHT) / 2 + 5}
                    className="font-suisse fill-grey"
                    fontSize={14}
                  >
                    {aside!.edgeLabel}
                  </text>
                )}
              </g>
            )}
          </svg>
        </div>
        {caption && <figcaption className="mt-3.5 font-suisse text-sm text-grey">{caption}</figcaption>}
      </figure>
    </Section>
  );
};

export default FlowDiagram;
