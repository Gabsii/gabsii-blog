'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { RiCloseLine, RiZoomInLine, RiZoomOutLine } from '@remixicon/react';

type ZoomableImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
};

/**
 * A diagram that opens full screen on tap. Wide diagrams are unreadable at
 * phone width, so the dialog can also enlarge them past the screen, to pan.
 */
const ZoomableImage = ({ src, alt, width, height, priority }: ZoomableImageProps) => {
  const t = useTranslations('ImageZoom');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [enlarged, setEnlarged] = useState(false);

  const open = () => {
    // Fitted to a phone screen a wide diagram is as small as inline, so
    // phones start enlarged.
    setEnlarged(window.matchMedia('(max-width: 1023px)').matches);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="group block w-full cursor-zoom-in text-left"
      >
        <Image src={src} alt={alt} width={width} height={height} priority={priority} unoptimized className="w-full h-auto" />
        <span className="mt-2 flex items-center justify-end gap-1.5 font-suisse text-xs text-grey group-hover:text-secondary">
          <RiZoomInLine size={14} aria-hidden="true" />
          {t('open')}
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={alt || t('open')}
        onClose={() => setEnlarged(false)}
        // A click on the backdrop lands on the dialog itself.
        onClick={(event) => event.target === event.currentTarget && dialogRef.current?.close()}
        className="m-0 h-dvh max-h-none w-dvw max-w-none bg-primary p-0 text-secondary backdrop:bg-black/60"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-end gap-2 border-b border-secondary/15 p-2">
            <button
              type="button"
              onClick={() => setEnlarged((value) => !value)}
              className="inline-flex min-h-11 items-center gap-1.5 px-3 font-suisse text-sm"
            >
              {enlarged ? <RiZoomOutLine size={18} aria-hidden="true" /> : <RiZoomInLine size={18} aria-hidden="true" />}
              {enlarged ? t('fit') : t('enlarge')}
            </button>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="inline-flex min-h-11 items-center gap-1.5 px-3 font-suisse text-sm"
            >
              <RiCloseLine size={18} aria-hidden="true" />
              {t('close')}
            </button>
          </div>
          <div className="flex-1 overflow-auto overscroll-contain">
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              unoptimized
              className={
                enlarged
                  ? 'h-auto w-[250vw] max-w-none lg:w-[180vw]'
                  : 'h-full w-full object-contain p-4 lg:p-10'
              }
            />
          </div>
        </div>
      </dialog>
    </>
  );
};

export default ZoomableImage;
