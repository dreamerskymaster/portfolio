import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowRight,
  Github,
  Award,
  Clock,
  Layers,
  Lock,
  ChevronDown,
  Factory,
  Cog,
  GraduationCap,
  FlaskConical,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import Chip from '../components/ui/Chip';
import StatusChip from '../components/ui/StatusChip';
import ProjectCover from '../components/ui/ProjectCover';

import { profile, Project } from '../data/profile';
import { sortProjectsForDisplay } from '../data/featured';
import PageTransition from '../components/PageTransition';
import { TiltWrapper } from '../components/TiltWrapper';

/** Cards shown before "Show all" when no filter is active (even: 2 columns). */
const INITIAL_COUNT = 8;

/**
 * Filter groups, mapped from each project's free-text `category` in
 * profile.ts (so the data file needs no new field). A category this table
 * does not know lands in "Other", so a new project never disappears.
 */
const GROUPS = [
  { id: 'vdrs', label: 'Van Dyk Recycling Solutions', icon: Factory },
  { id: 'hero', label: 'Hero MotoCorp', icon: Cog },
  { id: 'northeastern', label: 'Northeastern University', icon: GraduationCap },
  { id: 'undergrad', label: 'Research & undergraduate', icon: FlaskConical },
  { id: 'personal', label: 'Personal projects', icon: Wrench },
  { id: 'other', label: 'Other', icon: Layers },
] as const satisfies ReadonlyArray<{ id: string; label: string; icon: LucideIcon }>;

type GroupId = (typeof GROUPS)[number]['id'];
type Filter = 'all' | GroupId;

const UNDERGRAD_CATEGORIES = ['research', 'undergraduate projects', 'mechanical engineering', 'supply chain'];
const PERSONAL_CATEGORIES = ['personal tools', 'ai agents & automation', 'web development', 'job search tooling'];

const groupOf = (project: Project): GroupId => {
  const category = (project.category || '').trim().toLowerCase();
  if (category.startsWith('van dyk')) return 'vdrs';
  if (category.startsWith('hero motocorp')) return 'hero';
  if (category.startsWith('northeastern')) return 'northeastern';
  if (UNDERGRAD_CATEGORIES.includes(category)) return 'undergrad';
  if (PERSONAL_CATEGORIES.includes(category)) return 'personal';
  return 'other';
};

const groupById = (id: GroupId) => GROUPS.find(g => g.id === id) ?? GROUPS[GROUPS.length - 1];

const Projects: React.FC = () => {
  // Filter and "show all" live in the URL (?group=, ?all=1), so Back from a
  // project returns to the same list and scroll position (ScrollToTop).
  const [params, setParams] = useSearchParams();
  const requested = params.get('group');
  const filter: Filter = GROUPS.some(g => g.id === requested) ? (requested as GroupId) : 'all';
  const showAll = params.get('all') === '1';

  const update = (next: { group?: Filter; all?: boolean }) => {
    const p = new URLSearchParams(params);
    const group = next.group ?? filter;
    if (group === 'all') p.delete('group'); else p.set('group', group);
    if (next.all) p.set('all', '1'); else p.delete('all');
    setParams(p, { replace: true });
  };

  // Strongest work first (src/data/featured.ts), then newest.
  const ordered = useMemo(() => sortProjectsForDisplay(profile.projects), []);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: ordered.length };
    ordered.forEach(p => {
      const g = groupOf(p);
      c[g] = (c[g] || 0) + 1;
    });
    return c;
  }, [ordered]);

  const filtered = filter === 'all' ? ordered : ordered.filter(p => groupOf(p) === filter);
  const visible = filter === 'all' && !showAll ? filtered.slice(0, INITIAL_COUNT) : filtered;
  const hiddenCount = filtered.length - visible.length;

  const filters: Array<{ id: Filter; label: string }> = [
    { id: 'all', label: 'All' },
    ...GROUPS.filter(g => counts[g.id]).map(g => ({ id: g.id as Filter, label: g.label })),
  ];

  return (
    <PageTransition>
      <Helmet>
        <title>Projects | Ajith Srikanth</title>
        <meta
          name="description"
          content={`${profile.projects.length} engineering and applied-AI projects spanning inventory analytics, AI agents and automation, computer vision, PLC control and manufacturing systems.`}
        />
      </Helmet>
      <div className="min-h-screen relative overflow-hidden">

        <div className="container mx-auto px-4 md:px-6 relative z-10 py-16 md:py-24">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-10 md:mb-14"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-md mb-6 md:mb-8">
              <Layers className="w-4 h-4 text-primary" aria-hidden="true" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Engineering Portfolio</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 md:mb-8 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/60 tracking-tight font-serif">
              Selected Works
            </h1>

            <p className="text-lg md:text-2xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              {profile.projects.length} projects from work, study and my own time: inventory analytics, AI agents
              and automation, computer vision, PLC control and manufacturing systems.
            </p>
          </motion.div>

          {/* Filter chips */}
          <div
            role="group"
            aria-label="Filter projects"
            className="flex gap-2 overflow-x-auto pb-2 mb-8 md:mb-12 md:flex-wrap md:justify-center md:overflow-visible max-w-6xl mx-auto"
          >
            {filters.map(f => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => update({ group: f.id, all: false })}
                  className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${active
                    ? 'bg-primary text-primary-contrast border-primary'
                    : 'bg-card/60 text-foreground border-border hover:border-primary/40 hover:bg-primary/5'
                    }`}
                >
                  {f.label}
                  <span className={`text-xs tabular-nums ${active ? 'opacity-80' : 'text-muted-foreground'}`}>{counts[f.id]}</span>
                </button>
              );
            })}
          </div>

          {/* Projects grid: two columns from tablet width up */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {visible.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {hiddenCount > 0 && (
            <div className="text-center mt-10">
              <button
                type="button"
                onClick={() => update({ all: true })}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-border text-foreground font-semibold hover:bg-muted/50 hover:border-primary/40 transition-colors"
              >
                Show all {filtered.length} projects
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const group = groupById(groupOf(project));
  const cover = project.images?.[0];
  const isNda = project.category === 'Van Dyk Recycling Solutions' && (!project.links?.repo || project.links.repo === '#');

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4 }}
      className="group relative h-full"
    >
      <TiltWrapper className="rounded-3xl h-full" maxTilt={3}>
        <div className="relative h-full flex flex-col bg-card/70 backdrop-blur-xl border border-border rounded-3xl overflow-hidden hover:border-primary/40 transition-colors duration-300 hover:shadow-xl">

          {/* Cover image, or a compact themed band for a project without one;
              the band, not the text, takes up any extra row height. */}
          <ProjectCover image={cover} icon={group.icon} className={cover ? '' : 'flex-1'} />

          <div className={`p-6 flex flex-col ${cover ? 'flex-1' : ''}`}>
            <div className="mb-3 flex items-center gap-2 flex-wrap">
              {project.category && (
                <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 rounded-full border border-primary/20">{project.category}</span>
              )}
              {project.status && <StatusChip status={project.status} />}
            </div>

            {project.timeline && (
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Clock className="w-3 h-3" aria-hidden="true" /> {project.timeline}
              </p>
            )}

            <h2 className="text-xl md:text-2xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
              {/* Stretched link: the whole card opens the case study. The state
                  tells the project page the visitor came from this list. */}
              <Link
                to={`/projects/${project.id}`}
                state={{ from: 'projects' }}
                className="after:absolute after:inset-0 after:content-[''] after:rounded-3xl"
              >
                {project.title}
              </Link>
            </h2>

            <p className="text-base text-muted-foreground leading-relaxed mb-4 line-clamp-3">
              {project.summary}
            </p>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.slice(0, 4).map(tech => (
                <Chip key={tech} variant="secondary" size="sm">
                  {tech}
                </Chip>
              ))}
              {project.technologies.length > 4 && (
                <Chip variant="muted" size="sm">
                  +{project.technologies.length - 4} more
                </Chip>
              )}
            </div>

            {/* Headline impact: tablet and up only, keeps phone cards short */}
            {project.impact && project.impact.length > 0 && (
              <div className="hidden md:block mb-4 p-3 rounded-xl bg-muted/40 border border-border/60">
                <div className="flex items-start gap-2.5">
                  <Award className="w-4 h-4 text-accent-1 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm text-foreground/80 line-clamp-2">{project.impact[0]}</p>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3 mt-auto pt-1">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-primary" aria-hidden="true">
                View case study <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>

              <span className="ml-auto flex items-center gap-2">
                {project.links?.repo && project.links.repo !== '#' && (
                  <a
                    href={project.links.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 p-2.5 rounded-xl bg-card border border-border hover:bg-muted transition-colors text-foreground"
                    title="View source code"
                    aria-label={`Source code for ${project.title} on GitHub`}
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                {/* NDA badge for Van Dyk projects with no public repo */}
                {isNda && (
                  <span className="flex items-center gap-1.5 px-2.5 py-1.5 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-700 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
                    <Lock className="w-3 h-3" aria-hidden="true" />
                    NDA
                  </span>
                )}
              </span>
            </div>
          </div>
        </div>
      </TiltWrapper>
    </motion.article>
  );
};

export default Projects;
