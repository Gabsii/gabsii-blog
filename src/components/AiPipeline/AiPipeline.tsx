import {
  RiCheckDoubleLine,
  RiMindMap,
  RiRobot2Line,
  RiShieldCheckLine,
  RiUserStarLine,
  type RemixiconComponentType,
} from '@remixicon/react'

import { cn } from '~/util/cn'

import DrawLine from './DrawLine'

export type PipelineStep = { key: string; title: string; description: string }

const ICONS: Record<string, RemixiconComponentType> = {
  context: RiMindMap,
  agents: RiRobot2Line,
  verification: RiCheckDoubleLine,
  quality: RiShieldCheckLine,
}

export default function AiPipeline({ steps, final }: { steps: PipelineStep[]; final: Omit<PipelineStep, 'key'> }) {
  const nodes = [...steps.map((step) => ({ ...step, isFinal: false })), { key: 'review', ...final, isFinal: true }]

  return (
    <div className="relative">
      {/* Through the node centres (1.75rem = half a node); it ends under the opaque last node. */}
      <DrawLine className="hidden lg:block left-7 right-[calc(20%-1.75rem)] top-7 h-0.5" />
      <ol className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-6">
        {nodes.map((node, index) => {
          const Icon = node.isFinal ? RiUserStarLine : ICONS[node.key]

          return (
            <li key={node.key} className="relative flex lg:flex-col gap-6 lg:gap-5">
              {/* -bottom-10 bridges the gap-10 to the next node. */}
              {!node.isFinal && <DrawLine vertical className="lg:hidden left-7 top-14 -bottom-10 w-0.5" />}
              <span
                aria-hidden="true"
                className={cn(
                  'relative z-10 flex size-14 shrink-0 items-center justify-center border-2 border-secondary',
                  node.isFinal ? 'bg-secondary text-primary rounded-full' : 'bg-primary',
                )}
              >
                {Icon && <Icon className="size-6" />}
              </span>
              <div className="flex flex-col gap-2">
                <span className="font-suisse font-medium text-grey text-sm tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-suisse font-medium text-base uppercase tracking-widest">{node.title}</h3>
                <p className="font-suisse font-light text-sm leading-relaxed">{node.description}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
