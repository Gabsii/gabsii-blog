import type { Block } from 'payload';

/**
 * A row of numbered steps (a pipeline, a process, a "how it works").
 * Every text is localized, so the same block serves both languages.
 */
export const ProcessSteps: Block = {
  slug: 'process-steps',
  labels: { singular: 'Process Steps', plural: 'Process Steps' },
  fields: [
    {
      type: 'text',
      name: 'title',
      label: 'Title (optional)',
      localized: true,
    },
    {
      type: 'textarea',
      name: 'intro',
      label: 'Intro (optional)',
      localized: true,
    },
    {
      type: 'array',
      name: 'steps',
      label: 'Steps',
      minRows: 2,
      maxRows: 8,
      required: true,
      fields: [
        {
          type: 'text',
          name: 'title',
          label: 'Title',
          required: true,
          localized: true,
        },
        {
          type: 'textarea',
          name: 'detail',
          label: 'Detail (optional, one item per line)',
          localized: true,
        },
      ],
    },
  ],
};
