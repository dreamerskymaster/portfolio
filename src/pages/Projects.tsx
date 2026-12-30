import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowRight,
  Github,
  Award,
  Clock,
  Layers,
  Lock,
  ChevronDown,
} from 'lucide-react';
import Chip from '../components/ui/Chip';
import StatusChip from '../components/ui/StatusChip';

import { profile, Project } from '../data/profile';
import { sortProjectsForDisplay, projectGroup, PROJECT_GROUPS, ProjectGroupId } from '../data/featured';
import PageTransition from '../components/PageTransition';
import { TiltWrapper, TiltImage } from '../components/TiltWrapper';

/** Cards shown before "Show all" when no filter is active. */
const INITIAL_COUNT = 9;

type Filter = 'all' | ProjectGroupId;

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<Filter>('all');
  const [showAll, setShowAll] = useState(false);

  // Strongest work first (src/data/featured.ts), then newest.
  const ordered = useMemo(() => sortProjectsForDisplay(profile.projects), []);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: ordered.length };
    ordered.forEach(p => {
      const g = projectGroup(p);
      c[g] = (c[g] || 0) + 1;
    });
    return c;
  }, [ordered]);

  const filtered = filter === 'all' ? ordered : ordered.filter(p => projectGroup(p) === filter);
  const visible = filter === 'all' && !showAll ? filtered.slice(0, INITIAL_COUNT) : filtered;
  const hiddenCount = filtered.length - visible.length;

  const filters: Array<{ id: Filter; label: string }> = [
    { id: 'all', label: 'All' },
    ...PROJECT_GROUPS.filter(g => counts[g.id]).map(g => ({ id: g.id as Filter, label: g.label })),
  ];

  return (
    <PageTransition>
      <Helmet>
        <title>Engineering Projects | Ajith Srikanth Portfolio</title>
        <meta name="description" content="A curated collection of intelligent systems, automation architectures, and digital transformations. Featuring work from Hero MotoCorp, VDRS, and academic research." />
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
              A curated collection of intelligent systems, automation architectures, and digital transformations.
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
                  onClick={() => { setFilter(f.id); setShowAll(false); }}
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

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {visible.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {hiddenCount > 0 && (
            <div className="text-center mt-10">
              <button
                type="button"
                onClick={() => setShowAll(true)}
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
  const hasImage = !!(project.images && project.images.length > 0);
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

          {/* Image only when the project has one; text-only cards stay compact. */}
          {hasImage && (
            <div className="relative aspect-video overflow-hidden bg-muted">
              <TiltImage src={project.images![0]} alt={project.title} className="transition-transform duration-700" />
            </div>
          )}

          <div className="p-6 md:p-7 flex flex-col flex-1">
            <div className="mb-4 flex items-center gap-2 flex-wrap">
              {project.category && (
                <span className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary bg-primary/10 rounded-full border border-primary/20">{project.category}</span>
              )}
              {project.status && <StatusChip status={project.status} />}
            </div>

            {project.timeline && (
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Clock className="w-3 h-3" aria-hidden="true" /> {project.timeline}
              </p>
            )}

            <h2 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
              {/* Stretched link: the whole card opens the case study. */}
              <Link
                to={`/projects/${project.id}`}
                className="after:absolute after:inset-0 after:content-[''] after:rounded-3xl"
              >
                {project.title}
              </Link>
            </h2>

            <p className="text-base text-muted-foreground leading-relaxed mb-5 line-clamp-3">
              {project.summary}
            </p>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-2 mb-5">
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
              <div className="hidden md:block mb-5 p-3 rounded-xl bg-muted/40 border border-border/60">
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
                  <span className="flex items-center gap-1.5 px-2.5 py-1.5 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-700 dark:text-amber-400 text-[11px] font-bold uppercase tracking-wider">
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
