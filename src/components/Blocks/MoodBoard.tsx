import Image from 'next/image';
import type { Media } from '~/payload-types';
import { cn } from '~/util/cn';

type MoodBoardImage = {
  image: number | Media;
  caption?: string | null;
  id?: string | null;
};

type MoodBoardBlock = {
  images: MoodBoardImage[];
  id?: string | null;
  blockName?: string | null;
  blockType: 'mood-board';
};

type MoodBoardProps = {
  block: MoodBoardBlock;
  className?: string;
};

/**
 * Mood board: images in an asymmetric grid, framed and lifting like the
 * buttons. Captions sit in a strip below each image instead of over it.
 * Supports 1–8 images.
 */
const MoodBoard = ({ block, className }: MoodBoardProps) => {
  const { images } = block;
  if (!images?.length) return null;

  const mediaImages = images
    .map((item) => ({ media: item.image as Media, caption: item.caption }))
    .filter((item) => item.media?.url);

  if (!mediaImages.length) return null;

  return (
    <figure className={className}>
      <MoodBoardGrid items={mediaImages} />
    </figure>
  );
};

type GridItem = { media: Media; caption?: string | null };

const SPANS: Record<number, string[]> = {
  1: ['col-span-2 row-span-2'],
  2: ['col-span-1 row-span-2', 'col-span-1 row-span-2'],
  3: ['col-span-2 row-span-1', 'col-span-1 row-span-2', 'col-span-1 row-span-2 lg:col-span-2 lg:row-span-1'],
  4: ['col-span-1 row-span-2', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-2'],
  5: ['col-span-2 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-2', 'col-span-1 row-span-1', 'col-span-1 row-span-1'],
  6: ['col-span-1 row-span-2', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-2', 'col-span-1 row-span-1'],
  7: ['col-span-2 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-2', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1'],
  8: ['col-span-1 row-span-2', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-2', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1'],
};

const MoodBoardGrid = ({ items }: { items: GridItem[] }) => {
  const count = Math.min(items.length, 8);
  const spans = SPANS[count] ?? SPANS[4];

  return (
    <div
      className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4 auto-rows-[200px] lg:auto-rows-[240px]"
      aria-label="Photo mood board"
    >
      {items.slice(0, count).map((item, i) => (
        <div
          key={item.media.id ?? i}
          className={cn(
            'hard-lift flex flex-col overflow-hidden border-2 border-secondary bg-primary',
            spans[i] ?? 'col-span-1 row-span-1'
          )}
        >
          <div className="relative flex-1 min-h-0">
            <Image
              src={item.media.url!}
              alt={item.media.alt || item.caption || ''}
              fill
              sizes="(max-width: 1024px) 50vw, 400px"
              className="object-cover object-top"
            />
          </div>
          {item.caption && (
            <p className="shrink-0 border-t-2 border-secondary px-3 py-2 font-suisse font-medium text-xs leading-snug">
              {item.caption}
            </p>
          )}
        </div>
      ))}
    </div>
  );
};

export default MoodBoard;
