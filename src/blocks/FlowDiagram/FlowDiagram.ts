import type { Block } from 'payload';

/**
 * A left-to-right flow of boxes joined by labelled arrows, drawn as inline SVG
 * by the frontend. Optionally one extra box below a node, joined to it by a
 * dashed arrow (a check, a dependency, a side system).
 *
 * Kept as data rather than an uploaded SVG so the text is localized and the
 * colours follow the site theme. Long box labels break onto two lines at a
 * space, or at a soft hyphen (U+00AD) for long single words such as
 * "Identitäts\u00ADmanagement".
 */
export const FlowDiagram: Block = {
  slug: 'flow-diagram',
  labels: { singular: 'Flow Diagram', plural: 'Flow Diagrams' },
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
      name: 'nodes',
      label: 'Nodes (left to right)',
      minRows: 2,
      maxRows: 5,
      required: true,
      fields: [
        {
          type: 'text',
          name: 'label',
          label: 'Label',
          required: true,
          localized: true,
        },
        {
          type: 'text',
          name: 'edgeLabel',
          label: 'Arrow label to the next node (optional)',
          localized: true,
        },
        {
          type: 'checkbox',
          name: 'emphasis',
          label: 'Emphasize (filled box)',
          defaultValue: false,
        },
      ],
    },
    {
      type: 'group',
      name: 'aside',
      label: 'Box below a node (optional)',
      fields: [
        {
          type: 'text',
          name: 'label',
          label: 'Label',
          localized: true,
        },
        {
          type: 'text',
          name: 'edgeLabel',
          label: 'Arrow label',
          localized: true,
        },
        {
          type: 'number',
          name: 'attachTo',
          label: 'Below node number (1 = first)',
          min: 1,
          max: 5,
          admin: { step: 1 },
        },
      ],
    },
    {
      type: 'text',
      name: 'caption',
      label: 'Caption (optional)',
      localized: true,
    },
  ],
};
