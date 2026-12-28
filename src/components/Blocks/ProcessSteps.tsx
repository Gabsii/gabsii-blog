import Section from '../Atoms/Section';

type ProcessStepsBlock = {
  title?: string | null;
  intro?: string | null;
  steps: { title: string; detail?: string | null; id?: string | null }[];
  id?: string | null;
  blockName?: string | null;
  blockType: 'process-steps';
};

type ProcessStepsProps = {
  block: ProcessStepsBlock;
};

/**
 * Process steps block: a ruled strip of numbered steps that wraps on small screens.
 */
const ProcessSteps = ({ block }: ProcessStepsProps) => {
  const { title, intro, steps } = block;
  if (!steps?.length) return null;

  return (
    <Section>
      <SectionHeading title={title} intro={intro} />
      <ol className="flex flex-wrap border-y border-secondary list-none p-0 m-0">
        {steps.map((step, i) => (
          <li
            key={step.id ?? i}
            className="flex-[1_1_220px] px-4 pt-6 pb-5 border-r border-secondary/15 last:border-r-0"
          >
            <span className="block font-suisse text-sm text-grey mb-2.5" aria-hidden="true">
              {i + 1} →
            </span>
            <span className="block font-piazzolla font-semibold text-xl leading-tight">{step.title}</span>
            <StepDetail detail={step.detail} />
          </li>
        ))}
      </ol>
    </Section>
  );
};

/** One line is a caption; several lines become a checklist. */
const StepDetail = ({ detail }: { detail?: string | null }) => {
  const lines = (detail ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length === 0) return null;
  if (lines.length === 1) {
    return <span className="block font-suisse text-sm text-grey mt-1.5">{lines[0]}</span>;
  }

  return (
    <ul className="mt-3.5 list-none p-0 m-0">
      {lines.map((line, i) => (
        <li
          key={i}
          className="relative border-t border-secondary/15 py-1.5 pl-5.5 font-suisse text-[15px] leading-snug before:absolute before:left-0 before:top-1.5 before:text-xs before:text-grey before:content-['✓']"
        >
          {line}
        </li>
      ))}
    </ul>
  );
};

export const SectionHeading = ({ title, intro }: { title?: string | null; intro?: string | null }) => {
  if (!title && !intro) return null;

  return (
    <div className="grid lg:grid-cols-2 gap-x-10 gap-y-3 items-end mb-10">
      {title && <h3 className="font-piazzolla font-semibold text-3xl lg:text-4xl leading-tight">{title}</h3>}
      {intro && <p className="font-suisse text-grey max-w-xl">{intro}</p>}
    </div>
  );
};

export default ProcessSteps;
