'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { RiCloseLine, RiZoomInLine, RiZoomOutLine } from '@remixicon/react';
import Button from '~/src/components/Atoms/Button';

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
        <span className="mt-3 flex justify-end">
          <span className="group-hard-lift inline-flex items-center gap-1.5 border-2 border-secondary bg-primary px-3 py-1.5 font-suisse font-medium uppercase text-xs">
            <RiZoomInLine size={14} aria-hidden="true" />
            {t('open')}
          </span>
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
          <div className="flex items-center justify-end gap-3 border-b-2 border-secondary p-3">
            <Button
              type="button"
              variant="small"
              isInverted
              wrapperClassName="w-auto h-10"
              className="gap-1.5"
              onClick={() => setEnlarged((value) => !value)}
            >
              {enlarged ? <RiZoomOutLine size={16} aria-hidden="true" /> : <RiZoomInLine size={16} aria-hidden="true" />}
              {enlarged ? t('fit') : t('enlarge')}
            </Button>
            <Button
              type="button"
              variant="small"
              wrapperClassName="w-auto h-10"
              className="gap-1.5"
              onClick={() => dialogRef.current?.close()}
            >
              <RiCloseLine size={16} aria-hidden="true" />
              {t('close')}
            </Button>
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
