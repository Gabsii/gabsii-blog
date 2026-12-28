import { Suspense } from "react";

import ContactForm from "@/components/ContactForm/ContactForm";
import { VelocityScroll } from "@/components/Marquee/Marquee";
import NewsOverview from "@/components/NewsOverview/NewsOverview";
import ProjectSlider from "@/components/ProjectSlider/ProjectSlider";
import ProfileFacts from "@/components/ProfileFacts/ProfileFacts";
import ScrollIndicator from "@/components/ScrollIndicator/ScrollIndicator";

import HoverablePopoverEmoji from "@/app/(app)/[locale]/components/HoverablePopupEmoji";
import TimeDisplay from "@/components/TimeDisplay/TimeDisplay";

import { getAvailability } from "@/lib/availability";
import { getLocale, getTranslations } from "next-intl/server";
import { setRequestLocale } from 'next-intl/server'

// Loading fallbacks for Suspense boundaries
const ProjectSliderFallback = ({ label }: { label: string }) => (
  <section className="bg-secondary text-primary h-screen flex items-center justify-center">
    <div role="status" className="motion-safe:animate-pulse font-piazzolla text-2xl">{label}</div>
  </section>
);

const ContactFormFallback = ({ label }: { label: string }) => (
  <section className="min-h-[500px] flex items-center justify-center">
    <div role="status" className="motion-safe:animate-pulse font-piazzolla text-2xl">{label}</div>
  </section>
);

export default async function Home(
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('General');

  return (
    <>
      <Hero />
      <ProfileFacts linkToProfile />
      <Suspense fallback={<ProjectSliderFallback label={t('loadingProjects')} />}>
        <ProjectSlider />
      </Suspense>
      {/* <Services /> */}
      <Suspense fallback={<div role="status">{t('loadingNews')}</div>}>
        <NewsOverview />
      </Suspense>
      <Suspense fallback={<ContactFormFallback label={t('loadingContact')} />}>
        <ContactForm />
      </Suspense>
    </>
  );
}

const Hero = async () => {
  // Parallelize independent async calls
  const [locale, t] = await Promise.all([
    getLocale(),
    getTranslations('Hero')
  ]);

  const { text: availability, icon: availabilityIcon } = await getAvailability(locale);

  return (
  <section className="relative h-screen">
    <h1 className="sr-only">{t('h1')}</h1>
    <div className="absolute top-8 right-8 lg:right-24">
      <TimeDisplay />
    </div>
    <div className="max-w-1200 mx-auto w-full h-full grid grid-cols-4 gap-px py-8 lg:py-24">
      <div className="col-span-full flex flex-col font-suisse font-medium">
        <VelocityScroll default_velocity={10} text="Gabsii" className="text-5xl lg:text-9xl" />
        <div className="mt-20 lg:mt-[10vh] font-piazzolla font-light text-2xl lg:text-5xl leading-normal lg:leading-normal col-span-2 col-start-2 flex flex-col items-center text-center">
          <div>
            {t('isA')}<HoverablePopoverEmoji text={t('creativeFreelanceDeveloper')} popoverEmoji="👨‍💻" />
            <br />{t('building')}<HoverablePopoverEmoji text={t('memorable')} popoverEmoji="🧠" /> {t('and')} <HoverablePopoverEmoji text={t('performant')} popoverEmoji="🚀" />
            <p className="mx-auto w-max font-medium">✨ {t('virtualExperiences')} ✨</p>
          </div>
          <span className="mt-2 font-light text-xl">{t('availability')}<span className="mr-2">{availabilityIcon}</span>{availability}</span>
        </div>
      </div>
      <ScrollIndicator />
    </div>
  </section>
)}
