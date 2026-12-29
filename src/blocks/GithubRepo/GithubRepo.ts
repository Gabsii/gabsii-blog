import type { Block } from 'payload';

export const GithubRepo: Block = {
  slug: 'github-repo',
  labels: { singular: 'GitHub Repo', plural: 'GitHub Repos' },
  fields: [
    {
      type: 'text',
      name: 'repo',
      label: 'Repository (owner/name)',
      required: true,
      admin: { placeholder: 'towa-digital/spryker-social-oauth' },
    },
    {
      type: 'textarea',
      name: 'description',
      label: 'Description (optional, else the GitHub description)',
      localized: true,
    },
    {
      type: 'text',
      name: 'packagist',
      label: 'Packagist package (optional, vendor/name)',
    },
    {
      type: 'text',
      name: 'contributor',
      label: 'My GitHub login (optional, shows my share of commits)',
    },
  ],
};
