'use client';

import { useState, useId } from 'react';
import { cn } from '~/util/cn';

type FootnoteBlock = {
  label: string;
  content: string;
  id?: string | null;
  blockName?: string | null;
  blockType: 'footnote';
};

type FootnoteProps = {
  block: FootnoteBlock;
  className?: string;
};

/** A note whose text opens below its label, in the bordered style of the buttons. */
const Footnote = ({ block, className }: FootnoteProps) => {
  const { label, content } = block;
  const [open, setOpen] = useState(false);
  const contentId = useId();

  return (
    <aside className={className}>
      <div data-open={open} className="hard-lift border-2 border-secondary bg-primary">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={contentId}
          className={cn(
            'w-full flex items-center gap-4 px-4 py-3 text-left cursor-pointer transition-colors duration-150',
            open && 'bg-secondary text-primary'
          )}
        >
          <span aria-hidden="true" className="shrink-0 inline-flex items-center justify-center w-7 h-7 border-2 border-current font-suisse font-medium text-sm">
            ※
          </span>
          <span className="flex-1 font-suisse font-medium uppercase tracking-wide text-sm">{label}</span>
          <span
            aria-hidden="true"
            className={cn('shrink-0 font-suisse text-2xl leading-none transition-transform duration-200', open && 'rotate-45')}
          >
            +
          </span>
        </button>

        <div
          id={contentId}
          inert={!open}
          aria-hidden={!open}
          className={cn(
            'overflow-hidden motion-safe:transition-all motion-safe:duration-300 ease-in-out',
            open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          )}
        >
          <p className="border-t-2 border-secondary px-4 py-4 font-suisse text-sm leading-relaxed">{content}</p>
        </div>
      </div>
    </aside>
  );
};

export default Footnote;
