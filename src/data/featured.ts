import type { Project } from './profile';

/**
 * Display order for project lists (Projects page, Home "Selected Work").
 *
 * profile.ts stays in whatever order it is maintained in; this list decides
 * what a visitor sees first. Ids listed here come first, in this order; every
 * other project follows, newest `date` first. Ids that no longer exist in
 * profile.ts are ignored, so removing a project never breaks the page.
 */
export const FEATURED_PROJECT_IDS: readonly string[] = [
  'spare-parts-data-quality',
  'lead-time-measurement',
  'parts-classification-engine',
  'drawing-bom-extraction',
  'dykscribe',
  'rag-knowledge-system',
  'hero-motocorp-transformation',
  'van-dyk-one',
  'cdms',
  'connecting-rod-assembly',
  'maya-agent-gateway',
  'home-agent-supervisor',
  'passat-obd-diagnostics',
  'decisiontrail-decision-capture',
  'mano-ai',
];

const dateValue = (p: Project): number => {
  const t = p.date ? Date.parse(p.date) : NaN;
  return Number.isNaN(t) ? -Infinity : t;
};

/** Featured ids first (in list order), then the rest by date, newest first. */
export function sortProjectsForDisplay<T extends Project>(projects: readonly T[]): T[] {
  const rank = new Map(FEATURED_PROJECT_IDS.map((id, i) => [id, i]));
  return projects.slice().sort((a, b) => {
    const ra = rank.get(a.id);
    const rb = rank.get(b.id);
    if (ra !== undefined || rb !== undefined) {
      if (ra === undefined) return 1;
      if (rb === undefined) return -1;
      return ra - rb;
    }
    return dateValue(b) - dateValue(a);
  });
}

/**
 * Filter groups for the Projects page, derived from each project's free-text
 * `category` so profile.ts does not need a new field.
 */
export const PROJECT_GROUPS = [
  { id: 'vdrs', label: 'Van Dyk (VDRS)' },
  { id: 'hero', label: 'Hero MotoCorp' },
  { id: 'academic', label: 'Academic & research' },
  { id: 'side', label: 'Side projects & client sites' },
] as const;

export type ProjectGroupId = (typeof PROJECT_GROUPS)[number]['id'];

export function projectGroup(p: Project): ProjectGroupId {
  const category = (p.category || '').toLowerCase();
  if (category.includes('van dyk')) return 'vdrs';
  if (category.includes('hero motocorp')) return 'hero';
  if (category.includes('independent') || category.includes('client')) return 'side';
  return 'academic';
}

/**
 * Formats a writing's date for display. Accepts 'YYYY-MM-DD' ('Jul 31, 2022'),
 * 'YYYY-MM' when only the issue month is known ('Jun 2022') and 'YYYY'.
 * Anything else is shown as written.
 */
export function formatPublicationDate(dateStr: string): string {
  const m = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/.exec(dateStr.trim());
  if (!m) return dateStr;
  const [, y, mo, d] = m;
  if (!mo) return y;
  const date = new Date(Number(y), Number(mo) - 1, d ? Number(d) : 1);
  return date.toLocaleDateString('en-US', d
    ? { year: 'numeric', month: 'short', day: 'numeric' }
    : { year: 'numeric', month: 'short' });
}
