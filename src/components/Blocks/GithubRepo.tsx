import { getLocale, getTranslations } from 'next-intl/server';
import { RiGitBranchLine, RiGithubFill, RiStarLine } from '@remixicon/react';
import Section from '../Atoms/Section';

type GithubRepoBlock = {
  repo: string;
  description?: string | null;
  packagist?: string | null;
  contributor?: string | null;
  id?: string | null;
  blockName?: string | null;
  blockType: 'github-repo';
};

const DAY = 60 * 60 * 24;

// Stats are refreshed at most once a day. A failed request only hides its
// numbers; the card itself always renders.
const getJson = async <T,>(url: string): Promise<T | null> => {
  try {
    const res = await fetch(url, { headers: { Accept: 'application/json' }, next: { revalidate: DAY } });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
};

const GithubRepo = async ({ block }: { block: GithubRepoBlock }) => {
  const [owner, name] = block.repo.split('/');
  if (!owner || !name) return null;

  const [t, locale, repo, contributors, packagist] = await Promise.all([
    getTranslations('GithubRepo'),
    getLocale(),
    getJson<{ description: string | null; language: string | null; stargazers_count: number; forks_count: number }>(
      `https://api.github.com/repos/${owner}/${name}`,
    ),
    block.contributor
      ? getJson<{ login: string; contributions: number }[]>(`https://api.github.com/repos/${owner}/${name}/contributors?per_page=100`)
      : null,
    block.packagist ? getJson<{ package: { downloads: { total: number } } }>(`https://packagist.org/packages/${block.packagist}.json`) : null,
  ]);

  const format = new Intl.NumberFormat(locale);
  const description = block.description || repo?.description;
  const installs = packagist?.package.downloads.total;
  const mine = contributors?.find((c) => c.login.toLowerCase() === block.contributor?.toLowerCase())?.contributions;
  const total = contributors?.reduce((sum, c) => sum + c.contributions, 0);
  const url = `https://github.com/${owner}/${name}`;

  const stats = [
    repo?.language && <span key="lang">{repo.language}</span>,
    installs !== undefined && <span key="installs">{t('installs', { count: format.format(installs) })}</span>,
    mine !== undefined && total && <span key="commits">{t('commits', { mine, total })}</span>,
    repo && repo.stargazers_count > 0 && (
      <span key="stars" className="inline-flex items-center gap-1">
        <RiStarLine size={14} aria-hidden="true" />
        {t('stars', { count: repo.stargazers_count })}
      </span>
    ),
    repo && (
      <span key="forks" className="inline-flex items-center gap-1">
        <RiGitBranchLine size={14} aria-hidden="true" />
        {t('forks', { count: repo.forks_count })}
      </span>
    ),
  ].filter(Boolean);

  return (
    <Section>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block border border-secondary p-6 lg:p-8 transition-colors hover:bg-secondary hover:text-primary"
      >
        <div className="flex items-start justify-between gap-4">
          <p className="font-piazzolla text-2xl lg:text-3xl leading-tight break-words">
            <span className="text-grey group-hover:text-primary/70">{owner} / </span>
            <span className="font-semibold">{name}</span>
          </p>
          <RiGithubFill size={28} aria-hidden="true" className="shrink-0" />
        </div>
        {description && <p className="mt-3 max-w-2xl font-suisse text-base leading-relaxed">{description}</p>}
        {stats.length > 0 && (
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-suisse text-sm text-grey group-hover:text-primary/70">{stats}</p>
        )}
        <span className="mt-6 inline-block font-suisse text-sm uppercase tracking-widest">{t('view')} →</span>
      </a>
    </Section>
  );
};

export default GithubRepo;
