import type { Block } from 'payload';

export const PostImage: Block = {
  slug: 'image',
  fields: [
    {
      type: 'upload',
      name: 'image',
      label: 'Image',
      required: true,
      relationTo: 'media',
    },
    {
      // Graphics with text in them need one file per language. Left empty,
      // the shared image above is shown.
      type: 'upload',
      name: 'localizedImage',
      label: 'Image for this language (optional)',
      relationTo: 'media',
      localized: true,
    },
  ],
};
