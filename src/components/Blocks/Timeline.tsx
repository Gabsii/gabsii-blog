import Image from 'next/image';
import type { Media } from '~/payload-types';
import { cn } from '~/util/cn';

type TimelineItem = {
  date: string;
  title: string;
  description?: string | null;
  image?: number | Media | null;
  id?: string | null;
};

type TimelineBlock = {
  items: TimelineItem[];
  id?: string | null;
  blockName?: string | null;
  blockType: 'timeline';
};

type TimelineProps = {
  block: TimelineBlock;
  className?: string;
};

/**
 * Timeline block: bordered cards on a spine, alternating sides on desktop
 * and in one column on mobile. Each card has a date label, title,
 * description and an optional image.
 */
const Timeline = ({ block, className }: TimelineProps) => {
  const { items } = block;
  if (!items?.length) return null;

  return (
    <section className={className} aria-label="Timeline">
      <div className="relative">
        {/* Spine line */}
        <div
          className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-secondary -translate-x-1/2"
          aria-hidden="true"
        />
        {/* Mobile spine */}
        <div
          className="lg:hidden absolute left-5 top-0 bottom-0 w-0.5 bg-secondary -translate-x-1/2"
          aria-hidden="true"
        />

        <ol className="relative space-y-6 lg:space-y-0">
          {items.map((item, i) => {
            const isEven = i % 2 === 0;
            const image = item.image as Media | null | undefined;

            return (
              <li
                key={item.id ?? i}
                className={cn(
                  'relative lg:grid lg:grid-cols-2 lg:gap-12',
                  'pl-12 lg:pl-0',
                  // Cards alternate sides, so each starts beside the end of
                  // the one before.
                  i > 0 && 'lg:-mt-10'
                )}
              >
                {/* Line from the spine to the card, level with the marker. It
                    runs on under the card, so no gap opens when the card lifts. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute top-6 left-5 h-0.5 w-9 bg-secondary lg:w-16',
                    isEven ? 'lg:left-[calc(50%-4rem)]' : 'lg:left-1/2'
                  )}
                />

                {/* Node marker */}
                <div
                  className={cn(
                    'absolute z-10 top-[17px] left-5 -translate-x-1/2',
                    'lg:left-1/2'
                  )}
                  aria-hidden="true"
                >
                  <span className="block w-4 h-4 border-2 border-secondary bg-primary rotate-45" />
                </div>

                {/* Left cell (desktop) — even items: content; odd items: image/spacer */}
                <div
                  className={cn(
                    'hidden lg:flex lg:flex-col',
                    isEven ? 'lg:items-end lg:pr-8 lg:text-right' : 'lg:items-start lg:pl-8'
                  )}
                >
                  {isEven ? (
                    <TimelineContent item={item} align="right" />
                  ) : (
                    image?.url ? (
                      <TimelineImage image={image} />
                    ) : null
                  )}
                </div>

                {/* Right cell (desktop) — even items: image/spacer; odd items: content */}
                <div
                  className={cn(
                    'hidden lg:flex lg:flex-col',
                    'lg:items-start lg:pl-8'
                  )}
                >
                  {isEven ? (
                    image?.url ? (
                      <TimelineImage image={image} />
                    ) : null
                  ) : (
                    <TimelineContent item={item} align="left" />
                  )}
                </div>

                {/* Mobile layout — always single column */}
                <div className="lg:hidden">
                  <TimelineContent item={item} align="left" />
                  {image?.url && (
                    <div className="mt-3">
                      <TimelineImage image={image} />
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

const TimelineContent = ({
  item,
  align,
}: {
  item: TimelineItem;
  align: 'left' | 'right';
}) => (
  <div
    className={cn(
      'hard-lift relative w-full max-w-md border-2 border-secondary bg-primary p-5',
      align === 'right' ? 'lg:text-right' : 'text-left'
    )}
  >
    <time className="inline-block bg-secondary px-2 py-0.5 font-suisse font-medium text-xs tracking-widest uppercase text-primary mb-3">
      {item.date}
    </time>
    <h3 className="font-piazzolla font-semibold text-xl text-secondary leading-tight">
      {item.title}
    </h3>
    {item.description && (
      <p className="mt-2 font-suisse text-sm text-grey leading-relaxed">
        {item.description}
      </p>
    )}
  </div>
);

const TimelineImage = ({ image }: { image: Media }) => (
  <div className="relative w-full max-w-xs aspect-video overflow-hidden border-2 border-secondary">
    <Image
      src={image.url!}
      alt={image.alt || ''}
      fill
      sizes="(max-width: 640px) 80vw, 300px"
      className="object-cover"
    />
  </div>
);

export default Timeline;
