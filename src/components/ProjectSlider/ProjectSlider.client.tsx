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
    const top = el.getBoundingClientRect().top + window.scrollY + index * window.innerHeight;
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
    <div ref={targetRef} className="relative h-full">
      <div className="sticky top-0 h-screen overflow-hidden">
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
  const steps = Math.max(total - 1, 1);
  const isLast = index === total - 1;
  // Slide i expands during [(i-1)/steps, i/steps]; the first slide is already full.
  const start = index === 0 ? -1 : (index - 1) / steps;
  const end = index === 0 ? 0 : index / steps;
  // Once the next slide starts covering it, this one recedes slightly.
  const coverEnd = Math.min((index + 1) / steps, 1);

  // Small centred card -> full frame. Clip-path also clips hit-testing, so
  // clicks outside the card fall through to the slide beneath.
  const inset = useTransform(progress, [start, end], [32, 0], { clamp: true });
  const radius = useTransform(progress, [start, end], [16, 0], { clamp: true });
  const clipPath = useTransform(
    [inset, radius] as MotionValue<number>[],
    ([i, r]: number[]) => `inset(${i}% ${i * 1.1}% ${i}% ${i * 1.1}% round ${r}px)`
  );

  // Image counter-zooms while the card grows, giving a subtle parallax.
  const imageScale = useTransform(progress, [start, end], [1.35, 1], { clamp: true });

  // Title rises in during the last part of the expansion.
  const titleStart = start + (end - start) * 0.55;
  const titleOpacity = useTransform(progress, [titleStart, end], [0, 1], { clamp: true });
  const titleY = useTransform(progress, [titleStart, end], [40, 0], { clamp: true });

  // Covered slide darkens and shrinks a touch.
  const coverScale = useTransform(progress, [end, coverEnd], [1, 0.92], { clamp: true });
  const coverDim = useTransform(progress, [end, coverEnd], [0, 0.5], { clamp: true });

  return (
    <motion.div
      className="absolute inset-0 will-change-[clip-path]"
      style={{ zIndex: index + 1, clipPath: index === 0 ? undefined : clipPath }}
    >
      <motion.div className="absolute inset-0" style={isLast ? undefined : { scale: coverScale }}>
        <ProjectSlide
          project={project}
          index={index}
          total={total}
          imageScale={imageScale}
          titleStyle={index === 0 ? undefined : { opacity: titleOpacity, y: titleY }}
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
