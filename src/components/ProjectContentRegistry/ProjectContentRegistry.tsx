import type { Project } from "~/payload-types";
import { AmbientColorWash } from "~/src/blocks/AmbientColorWash/AmbientColorWash";
import { HardFacts } from "~/src/blocks/HardFacts/HardFacts";
import { PostParagraph } from "~/src/blocks/PostParagraph/PostParagraph";
import { Timeline } from "~/src/blocks/Timeline/Timeline";
import { MoodBoard } from "~/src/blocks/MoodBoard/MoodBoard";
import { Footnote } from "~/src/blocks/Footnote/Footnote";
import { SectionDivider } from "~/src/blocks/SectionDivider/SectionDivider";
import { PullQuote } from "~/src/blocks/PullQuote/PullQuote";
import { PostImage } from "~/src/blocks/PostImage/PostImage";
import { ProcessSteps } from "~/src/blocks/ProcessSteps/ProcessSteps";
import { FlowDiagram } from "~/src/blocks/FlowDiagram/FlowDiagram";
import Section from "@/components/Atoms/Section";

const defaulted = (promise: Promise<{ default: React.ComponentType<any> }>) => promise.then((module) => module.default);

const registry = {
  [HardFacts.slug]: () => defaulted(import('@/components/Blocks/HardFacts')),
  [PostParagraph.slug]: () => defaulted(import('@/components/Blocks/PostParagraph')),
  [PostImage.slug]: () => defaulted(import('@/components/Blocks/PostImage')),
  [PullQuote.slug]: () => defaulted(import('@/components/Blocks/PullQuote')),
  [SectionDivider.slug]: () => defaulted(import('@/components/Blocks/SectionDivider')),
  [Footnote.slug]: () => defaulted(import('@/components/Blocks/Footnote')),
  [MoodBoard.slug]: () => defaulted(import('@/components/Blocks/MoodBoard')),
  [Timeline.slug]: () => defaulted(import('@/components/Blocks/Timeline')),
  [AmbientColorWash.slug]: () => defaulted(import('@/components/Blocks/AmbientColorWash')),
  [ProcessSteps.slug]: () => defaulted(import('@/components/Blocks/ProcessSteps')),
  [FlowDiagram.slug]: () => defaulted(import('@/components/Blocks/FlowDiagram')),
}

// These blocks bring no Section of their own. Wrap them so they share the
// content width and side padding; their own margins handle the spacing.
const unframed = new Set<string>([PullQuote.slug, Footnote.slug, MoodBoard.slug, Timeline.slug]);

const ProjectContentRegistry = async ({ content, ...props }: Project) => {
  return (
    <>
      {
        content.map(async (block) => {
          const loadComponent = registry[block.blockType];

          if (!loadComponent) {
            return null;
          }

          const Component = (await loadComponent());

          const element = <Component key={block.id} block={block} {...props} />;

          return unframed.has(block.blockType)
            ? <Section as="div" key={block.id} className="py-0 lg:py-0">{element}</Section>
            : element;
        })
      }
    </>
  );
}

export default ProjectContentRegistry
