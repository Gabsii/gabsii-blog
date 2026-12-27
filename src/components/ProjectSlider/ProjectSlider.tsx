import { getPayload } from "payload";

import config from '@payload-config';
import { ProjectSliderWrapper } from "./ProjectSlider.client";

export default async function ProjectSlider() {
  let result;

  try {
    const payload = await getPayload({ config })

    result = await payload.find({
      collection: 'projects',
      select: {
        title: true,
        image: true,
        slug: true
      }
    })
  } catch (error) {
    console.error('[ProjectSlider] Failed to fetch projects:', {
      error: error instanceof Error ? error.message : error,
      stack: error instanceof Error ? error.stack : undefined,
    });
    // Return null to gracefully degrade - user will still see rest of page
    return null;
  }

  const { docs: projects, totalDocs } = result;

  if (totalDocs === 0) {
    return null;
  }

  return (
    // The client wrapper sets the height: it depends on the animation timeline.
    <section className="bg-secondary text-primary" id="slider">
      <ProjectSliderWrapper projects={projects} />
    </section>
  )
}
