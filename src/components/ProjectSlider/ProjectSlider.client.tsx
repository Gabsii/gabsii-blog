'use client';

import { RefObject, useRef } from 'react';
import Image from 'next/image';
import { Link } from "@/i18n/navigation";
import {
  motion,
  MotionValue,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  easeOut,
  easeInOut,
} from 'motion/react';

import type { Project, Media } from '~/payload-types';
import { useTranslations } from "next-intl";
import { cn } from '~/util/cn';

type ProjectSliderWrapperProps = Pick<Project, 'title' | 'slug' | 'image'>;

/**
 * Scroll-expand gallery: a sticky full-screen frame in which every next
 * project starts as a small card in the centre and grows to fill the frame,
 * covering the one before. The parent section is `n * 100vh` tall, so each
 * expansion takes one viewport of scrolling.
 */
export const ProjectSliderWrapper = ({ projects }: { projects: ProjectSliderWrapperProps[] }) => {
  const targetRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: targetRef as RefObject<HTMLDivElement>,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    mass: 0.1,
    stiffness: 100,
    damping: 20,
  });

  // Keyboard users: slides are stacked inside a sticky frame, so focusing a
  // covered slide would not scroll it into view. Jump to its expanded state.
  const scrollToSlide = (index: number) => {
    const el = targetRef.current;
    if (!el || prefersReducedMotion) return;
    // Slide i is fully expanded at step `i - 1 + EXPAND` (see the timeline below).
    const step = index === 0 ? 0 : LEAD + index - 1 + EXPAND;
    const top = el.getBoundingClientRect().top + window.scrollY + step * window.innerHeight;
    window.scrollTo({ top });
  };

  // Reduced motion: plain stack of full-height slides, no scroll-linked effects.
  if (prefersReducedMotion) {
    return (
      <div ref={targetRef} className="relative h-full">
        {projects.map((project, i) => (
          <div key={`${project.slug}-${i}`} className="relative h-screen">
            <ProjectSlide project={project} index={i} total={projects.length} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div ref={targetRef} className="relative" style={{ height: `${(scrollSteps(projects.length) + 1) * 100}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* `isolate` keeps the slides' z-indexes below the header and progress bar. */}
        <div className="absolute inset-0 isolate">
          {projects.map((project, i) => (
            <ExpandingSlide
              key={`${project.slug}-${i}`}
              project={project}
              index={i}
              total={projects.length}
              progress={smoothProgress}
              onFocus={() => scrollToSlide(i)}
            />
          ))}
        </div>

        <GalleryHeader total={projects.length} />

        {/* Progress bar */}
        {projects.length > 1 && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30">
            <div className="w-32 lg:w-48 h-px bg-light/25 overflow-hidden">
              <motion.div
                className="h-full bg-light origin-left"
                style={{ scaleX: smoothProgress }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const GalleryHeader = ({ total }: { total: number }) => {
  const t = useTranslations('General');

  return (
    <div className="absolute inset-x-0 top-0 z-20 pt-8 pb-16 px-8 lg:px-16 pointer-events-none bg-gradient-to-b from-black/50 to-transparent">
      <div className="flex items-baseline justify-between text-light">
        <h2 className="font-piazzolla text-2xl lg:text-3xl font-light tracking-tight">
          {t('selectedWork')}
        </h2>
        <span className="font-suisse text-sm text-light/70 uppercase tracking-widest">
          {total.toString().padStart(2, '0')} {t('projectsCount')}
        </span>
      </div>
    </div>
  );
};

/*
 * Timeline, measured in "steps" (one step = one viewport of scrolling). The
 * first LEAD steps are a rest on the first slide after the section pins; then
 * slide i (i >= 1) owns step LEAD + i - 1 (written relative to that below):
 *
 *   [i-1, i-1+APPEAR]       a card grows out of the centre
 *   [i-1+APPEAR, i-1+EXPAND] the card expands to fill the frame
 *   [i-1+EXPAND, i]         hold: the slide rests full-screen, on its own
 *
 * At rest a slide is never overlapped: the next card only appears once the
 * visitor scrolls on, and later slides stay fully clipped (invisible).
 */
const LEAD = 0.5;
const APPEAR = 0.25;
const EXPAND = 0.8;

/** Scroll distance of the pinned frame, in viewports. */
const scrollSteps = (total: number) => (total > 1 ? LEAD + total - 1 : 0);

/** Vertical clip-path insets in %. The card sits a little above centre so it
 * stays clear of the outgoing slide's title at the bottom. */
const HIDDEN = { top: 43, bottom: 57 };
const CARD = { top: 22, bottom: 36 };
/** Half the card's width, sized from the viewport so the card keeps a
 * sensible shape on phones as well as wide screens. */
const CARD_HALF_WIDTH = 'min(34vw, 22vh)';

const lerp = (from: number, to: number, t: number) => from + (to - from) * t;

const ExpandingSlide = ({
  project,
  index,
  total,
  progress,
  onFocus,
}: {
  project: ProjectSliderWrapperProps;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onFocus: () => void;
}) => {
  const steps = Math.max(scrollSteps(total), 1);
  const isFirst = index === 0;
  const isLast = index === total - 1;

  // Convert step positions to scroll progress (0..1).
  const at = (step: number) => (LEAD + step) / steps;
  const appearStart = at(index - 1);
  const expandStart = at(index - 1 + APPEAR);
  const expandEnd = at(index - 1 + EXPAND);
  // This slide is covered while the next one expands.
  const coverStart = at(index);
  const coverEnd = at(index + EXPAND);

  // `appear` grows the card from a point to card size; `remaining`
  // then shrinks every inset to zero as it expands to the full frame.
  const appear = useTransform(progress, [appearStart, expandStart], [0, 1], { ease: easeOut });
  const remaining = useTransform(progress, [expandStart, expandEnd], [1, 0], { ease: easeInOut });
  // Clip-path also clips hit-testing, so clicks outside the card fall through
  // to the slide beneath.
  const clipPath = useTransform([appear, remaining] as MotionValue<number>[], ([a, f]: number[]) => {
    const top = lerp(HIDDEN.top, CARD.top, a) * f;
    const bottom = lerp(HIDDEN.bottom, CARD.bottom, a) * f;
    const x = `calc((50% - ${CARD_HALF_WIDTH} * ${a}) * ${f})`;
    return `inset(${top}% ${x} ${bottom}% ${x} round ${20 * f}px)`;
  });

  // The image settles from a zoomed-in crop as the card grows.
  const imageScale = useTransform(progress, [appearStart, expandEnd], [1.3, 1], { ease: easeInOut });

  // Only one title is ever readable: it rises in over the last part of this
  // slide's expansion and fades out as soon as the next card starts growing.
  const titleIn = at(index - 1 + EXPAND * 0.7);
  const titleOut = at(index + EXPAND * 0.25);
  const titleInput = [
    ...(isFirst ? [] : [titleIn, expandEnd]),
    ...(isLast ? [] : [coverStart, titleOut]),
  ];
  const titleOutput = [...(isFirst ? [] : [0, 1]), ...(isLast ? [] : [1, 0])];
  const titleOpacity = useTransform(progress, titleInput, titleOutput);
  const titleY = useTransform(progress, isFirst ? [0, 1] : [titleIn, expandEnd], isFirst ? [0, 0] : [40, 0]);

  // Covered slide darkens so the incoming card reads clearly. No scaling:
  // shrinking it would expose the frame's edges.
  const coverDim = useTransform(progress, [coverStart, coverEnd], [0, 0.55]);

  return (
    <motion.div
      className="absolute inset-0"
      style={{
        zIndex: index + 1,
        clipPath: isFirst ? undefined : clipPath,
        willChange: isFirst ? undefined : 'clip-path',
      }}
    >
      <ProjectSlide
        project={project}
        index={index}
        total={total}
        imageScale={isFirst ? undefined : imageScale}
        titleStyle={total > 1 ? { opacity: titleOpacity, y: titleY } : undefined}
        onFocus={onFocus}
      />
      {!isLast && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-30 bg-black"
          style={{ opacity: coverDim }}
        />
      )}
    </motion.div>
  );
};

const ProjectSlide = ({
  project,
  index,
  total,
  imageScale,
  titleStyle,
  onFocus,
}: {
  project: ProjectSliderWrapperProps;
  index: number;
  total: number;
  imageScale?: MotionValue<number>;
  titleStyle?: { opacity: MotionValue<number>; y: MotionValue<number> };
  onFocus?: () => void;
}) => {
  const t = useTranslations('General');
  const image = project.image as Media;

  return (
    <Link
      href={`/projects/${project.slug}`}
      onFocus={onFocus}
      className="group absolute inset-0 block overflow-hidden"
    >
      {/* Image */}
      <motion.div className="absolute inset-0" style={imageScale ? { scale: imageScale } : undefined}>
        <Image
          src={image?.url || ''}
          alt=""
          fill
          priority={index < 2}
          sizes="100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </motion.div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/75 via-black/20 to-transparent transition-opacity duration-300 group-hover:from-black/65" />

      {/* Content */}
      <motion.div
        style={titleStyle}
        className="relative z-20 h-full w-full px-8 pb-20 lg:px-16 lg:pb-24 flex flex-col justify-end"
      >
        <span className="font-suisse text-sm lg:text-base text-light/60 mb-4">
          {(index + 1).toString().padStart(2, '0')} / {total.toString().padStart(2, '0')}
        </span>

        <h3 className={cn(
          "font-piazzolla text-5xl md:text-7xl xl:text-[9rem]",
          "text-light leading-[0.95] tracking-tight",
          "transition-transform duration-300 ease-out",
          "group-hover:translate-x-2"
        )}>
          {project.title}
        </h3>

        <div className={cn(
          "flex items-center gap-3 mt-6",
          "opacity-0 translate-y-2 transition-all duration-300",
          "group-hover:opacity-100 group-hover:translate-y-0",
          "group-focus-visible:opacity-100 group-focus-visible:translate-y-0"
        )}>
          <span className="font-suisse text-sm uppercase tracking-widest text-light/80">
            {t('viewProject')}
          </span>
          <span className="text-light/80">&rarr;</span>
        </div>
      </motion.div>
    </Link>
  );
};
