import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
  ArrowLeft,
  ArrowRight,
  BarChart,
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Github,
  Lock,
  Settings,
  Target,
  User,
  Users,
  X,
} from 'lucide-react';

import { processMarkdownSync } from '../utils/content';
import { profile } from '../data/profile';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Chip from '../components/ui/Chip';
import Marquee from '../components/ui/Marquee';
import PageTransition from '../components/PageTransition';

/** Old project URLs that still circulate, mapped to the page that replaced them. */
const SLUG_ALIASES: Record<string, string> = {
  'peizoelectric-bag': 'piezoelectric-bag',
  'mano-ai-cnc-robotics': 'mano-ai',
};

/** Projects whose cover is a screenshot of the live public site rather than a diagram. */
const LIVE_SITE_COVERS = new Set([
  'half-marathon-pace-simulator',
  'srikanth-consulting-site',
  'vanna-reverie-art-portfolio',
  'ie4351-cyber-physical-labs',
]);

/** Van Dyk projects that are public (so no "Confidential" badge). */
const PUBLIC_VDRS_PROJECTS = new Set(['vdrs-website']);

const HERO_ID = 'hero-motocorp-transformation';

interface ViewProject {
  id: string;
  title: string;
  subtitle?: string;
  category?: string;
  /** Shown exactly as written in profile.ts ("May 2025 - Dec 2025", "Spring 2026", "2022-2024"). */
  timeline?: string;
  status?: string;
  role?: string;
  team?: string;
  summary: string;
  tech: string[];
  links: {
    demo?: string;
    repo?: string;
    case_study?: string;
    papers?: string;
    paper?: string;
  };
  cover?: string;
  coverAlt: string;
  /** Every image after the cover. */
  gallery: string[];
  /** Rendered HTML of the project's markdown body. */
  content: string;
  businessContext?: string;
  technicalSolution?: Record<string, string[]>;
  quantifiedResults: [string, string][];
}

/** The markdown body repeats the page title as `# Title`; the page already has that h1. */
const stripLeadingTitle = (markdown: string) => markdown.replace(/^\s*#\s[^\n]*\n+/, '');

/** "Team of 3", "About 30 direct reports" describe the team; "Solo Developer" describes the role. */
const describesTeam = (s: string) => /^(team|about|\d)/i.test(s.trim());

const isRealLink = (url?: string) => Boolean(url && url !== '#');

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string; tint: string }> = ({ icon, label, value, tint }) => (
  <div className="bg-card border border-border p-4 rounded-2xl flex items-center gap-3 min-w-0">
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${tint}`}>{icon}</div>
    <div className="min-w-0">
      <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">{label}</p>
      <p className="text-sm font-bold text-foreground break-words">{value}</p>
    </div>
  </div>
);

const ProjectDetail: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  // Cards on /projects pass { from: 'projects' }: going back keeps the
  // visitor's filter and scroll position. Anyone else gets a plain link.
  const cameFromList = (useLocation().state as { from?: string } | null)?.from === 'projects';
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  // profile.ts is the only source of project pages. Looking it up synchronously
  // lets the header, summary and body paint on the first frame.
  const project = useMemo<ViewProject | null>(() => {
    const p = profile.projects.find(item => item.id === slug);
    if (!p) return null;
    let content = '';
    try {
      content = processMarkdownSync(stripLeadingTitle(p.content || p.summary));
    } catch (error) {
      console.error('Error rendering project markdown:', error);
    }
    const team = p.teamSize?.trim() || undefined;
    let role = p.role?.trim() || undefined;
    // Older entries keep the role in teamSize ("Solo Developer"); show it as the role.
    if (!role && team && !describesTeam(team)) role = team;
    const images = p.images || [];
    return {
      id: p.id,
      title: p.title,
      subtitle: p.subtitle,
      category: p.category,
      timeline: p.timeline || (p.date ? p.date.slice(0, 4) : undefined),
      status: p.status,
      role,
      team: team && team !== role ? team : undefined,
      summary: p.summary,
      tech: p.technologies,
      links: p.links || {},
      cover: images[0],
      coverAlt: LIVE_SITE_COVERS.has(p.id)
        ? `Screenshot of the live ${p.title} site`
        : `Illustrative diagram of ${p.title}`,
      gallery: images.slice(1),
      content,
      businessContext: p.businessContext,
      technicalSolution: p.technicalSolution,
      quantifiedResults: Object.entries(p.quantifiedResults || {}),
    };
  }, [slug]);

  const neighbours = useMemo(() => {
    const i = profile.projects.findIndex(p => p.id === slug);
    if (i === -1) return { prev: undefined, next: undefined };
    return { prev: profile.projects[i - 1], next: profile.projects[i + 1] };
  }, [slug]);

  const galleryLength = project?.gallery.length ?? 0;
  const lightboxOpen = selectedIndex !== null && galleryLength > 0;

  const openImage = (index: number, trigger: HTMLElement) => {
    lastTriggerRef.current = trigger;
    setSelectedIndex(index);
  };

  const closeImage = useCallback(() => {
    setSelectedIndex(null);
    lastTriggerRef.current?.focus();
  }, []);

  const step = useCallback(
    (delta: number) => {
      if (galleryLength === 0) return;
      setSelectedIndex(i => (i === null ? i : (i + delta + galleryLength) % galleryLength));
    },
    [galleryLength],
  );

  // Close the lightbox when moving to another project.
  useEffect(() => {
    setSelectedIndex(null);
  }, [slug]);

  // Lightbox: move focus in, keep it inside, close on Escape, arrow keys page
  // through the photos, give focus back on close, and stop the page scrolling.
  useEffect(() => {
    if (!lightboxOpen) return;
    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeImage();
      } else if (e.key === 'ArrowRight') {
        step(1);
      } else if (e.key === 'ArrowLeft') {
        step(-1);
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button'));
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [lightboxOpen, closeImage, step]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  if (!project && SLUG_ALIASES[slug]) {
    return <Navigate to={`/projects/${SLUG_ALIASES[slug]}`} replace />;
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Helmet>
          <title>Project not found | {profile.name}</title>
          <meta name="description" content="This project does not exist. See all of Ajith Srikanth's projects instead." />
          <meta name="robots" content="noindex" />
        </Helmet>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">
            Project Not Found
          </h1>
          <p className="text-muted-foreground mb-8">
            The project you're looking for doesn't exist.
          </p>
          <Button to="/projects">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
          </Button>
        </div>
      </div>
    );
  }

  const isHero = project.id === HERO_ID;
  const showConfidential =
    project.category === 'Van Dyk Recycling Solutions' &&
    !isRealLink(project.links.repo) &&
    !PUBLIC_VDRS_PROJECTS.has(project.id);
  const selectedImage = lightboxOpen && selectedIndex !== null ? project.gallery[selectedIndex] : null;
  const firstResult = project.quantifiedResults[0];

  return (
    <PageTransition>
      <Helmet>
        <title>{project.title} | {profile.name}</title>
        <meta name="description" content={project.summary} />
      </Helmet>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="min-h-screen py-20"
      >
        <div className="container mx-auto px-6">
          {/* Back Button */}
          <motion.div variants={itemVariants} className="mb-8">
            <Button
              {...(cameFromList ? { onClick: () => navigate(-1) } : { to: '/projects' })}
              variant="ghost"
              className="flex items-center"
            >
              <ArrowLeft className="w-4 h-4 mr-2" aria-hidden="true" />
              Back to Projects
            </Button>
          </motion.div>

          {/* Project Header */}
          <motion.div variants={itemVariants} className="mb-12">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground mb-4">
                  {project.category && (
                    <div className="flex items-center space-x-2">
                      <Briefcase className="w-4 h-4" aria-hidden="true" />
                      <span>{project.category}</span>
                    </div>
                  )}
                  {project.timeline && (
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" aria-hidden="true" />
                      <span>{project.timeline}</span>
                    </div>
                  )}
                  {project.role && (
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4" aria-hidden="true" />
                      <span>{project.role}</span>
                    </div>
                  )}
                  {project.team && (
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4" aria-hidden="true" />
                      <span>{project.team}</span>
                    </div>
                  )}
                </div>

                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 break-words">
                  {project.title}
                </h1>

                {project.subtitle && (
                  <p className="text-lg md:text-xl font-medium text-foreground/80 mb-4">
                    {project.subtitle}
                  </p>
                )}

                <p className="text-lg md:text-xl text-muted-foreground mb-6">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech, index) => (
                    <Chip key={index} variant="primary" className="text-sm">
                      {tech}
                    </Chip>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
                  {isRealLink(project.links.demo) && (
                    <Button
                      href={project.links.demo}
                      target="_blank"
                      className="flex items-center"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" aria-hidden="true" />
                      View Live Site
                    </Button>
                  )}
                  {isRealLink(project.links.repo) && (
                    <Button
                      href={project.links.repo}
                      target="_blank"
                      variant="outline"
                      className="flex items-center"
                    >
                      <Github className="w-4 h-4 mr-2" aria-hidden="true" />
                      View Code
                    </Button>
                  )}
                  {(project.links.paper || project.links.papers) && (
                    <Button
                      href={project.links.paper || project.links.papers}
                      target="_blank"
                      variant="outline"
                      className="flex items-center"
                    >
                      <FileText className="w-4 h-4 mr-2" aria-hidden="true" />
                      Read Paper
                    </Button>
                  )}
                  {project.links.case_study && (
                    <Button
                      href={project.links.case_study}
                      target="_blank"
                      variant="outline"
                      className="flex items-center"
                    >
                      <FileText className="w-4 h-4 mr-2" aria-hidden="true" />
                      View Certificate
                    </Button>
                  )}
                  {showConfidential && (
                    <div className="inline-flex items-center px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-lg text-amber-800 dark:text-amber-300 text-sm font-medium">
                      <Lock className="w-4 h-4 mr-2" aria-hidden="true" />
                      Confidential (NDA)
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))] gap-4 mt-12">
              {project.timeline && (
                <StatCard
                  icon={<Calendar className="w-5 h-5 text-primary" aria-hidden="true" />}
                  tint="bg-primary/10"
                  label="Timeline"
                  value={project.timeline}
                />
              )}
              {project.role && (
                <StatCard
                  icon={<User className="w-5 h-5 text-accent-1" aria-hidden="true" />}
                  tint="bg-accent-1/10"
                  label="Role"
                  value={project.role}
                />
              )}
              {project.team && (
                <StatCard
                  icon={<Users className="w-5 h-5 text-accent-1" aria-hidden="true" />}
                  tint="bg-accent-1/10"
                  label="Team"
                  value={project.team}
                />
              )}
              {firstResult && (
                <StatCard
                  icon={<BarChart className="w-5 h-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />}
                  tint="bg-emerald-500/10"
                  label={firstResult[0]}
                  value={firstResult[1]}
                />
              )}
              {project.status && (
                <StatCard
                  icon={<Target className="w-5 h-5 text-purple-600 dark:text-purple-400" aria-hidden="true" />}
                  tint="bg-purple-500/10"
                  label="Status"
                  value={project.status}
                />
              )}
            </div>
          </motion.div>

          {/* grid-cols-1 / min-w-0: without them the implicit mobile column grew to
              the Hero MotoCorp marquee's full strip width (~9,700 px), widening
              the layout viewport and shifting fixed backgrounds (CLS 0.305). */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8 min-w-0">
              {/* Project Content */}
              <motion.div variants={itemVariants}>
                <Card className="overflow-hidden border-border/50">
                  {project.cover && (
                    <img
                      src={project.cover}
                      alt={project.coverAlt}
                      className="block w-full aspect-video object-cover border-b border-border"
                      decoding="async"
                    />
                  )}
                  <div className="p-5 sm:p-8 md:p-12">
                    {isHero ? (
                      <HeroMotoCorpContent
                        content={project.content}
                        photos={project.gallery}
                        onOpenPhoto={openImage}
                      />
                    ) : (
                      <div
                        className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-primary prose-img:rounded-3xl"
                        dangerouslySetInnerHTML={{ __html: project.content }}
                      />
                    )}
                  </div>
                </Card>
              </motion.div>

              {/* Gallery: every image after the cover. Hero MotoCorp shows its
                  photos in the strip inside the article instead. */}
              {!isHero && project.gallery.length > 0 && (
                <motion.div variants={itemVariants}>
                  <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <Briefcase className="w-6 h-6 text-primary" aria-hidden="true" />
                    Project Gallery
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {project.gallery.map((image, index) => (
                      <motion.button
                        type="button"
                        key={image}
                        whileHover={{ scale: 1.02 }}
                        className="group relative block w-full cursor-pointer overflow-hidden rounded-3xl border border-border text-left"
                        onClick={(e) => openImage(index, e.currentTarget)}
                        aria-label={`Open image ${index + 1} of ${project.gallery.length}: ${project.title}`}
                      >
                        <img
                          src={image}
                          alt={`${project.title}, image ${index + 1}`}
                          className="w-full h-auto aspect-video object-cover transition-transform duration-500 group-hover:scale-110"
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-300" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
                          <div className="bg-black/50 text-white p-3 rounded-full">
                            <ExternalLink className="w-6 h-6" aria-hidden="true" />
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Sidebar with Meta Data */}
            <div className="space-y-8 min-w-0">
              {project.businessContext && (
                <motion.div variants={itemVariants}>
                  <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-foreground">
                    <Briefcase className="w-5 h-5 text-primary" aria-hidden="true" />
                    Business Context
                  </h2>
                  <div className="bg-card border border-border p-6 rounded-3xl">
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {project.businessContext}
                    </p>
                  </div>
                </motion.div>
              )}

              {project.technicalSolution && Object.keys(project.technicalSolution).length > 0 && (
                <motion.div variants={itemVariants}>
                  <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-foreground">
                    <Settings className="w-5 h-5 text-primary" aria-hidden="true" />
                    Technical Solutions
                  </h2>
                  <div className="bg-card border border-border p-6 rounded-3xl space-y-4">
                    {Object.entries(project.technicalSolution).map(([key, items]) => (
                      <div key={key}>
                        <h3 className="text-xs font-bold text-primary uppercase mb-2">{key.replace(/_/g, ' ')}</h3>
                        <ul className="space-y-2">
                          {Array.isArray(items) && items.map((item, idx) => (
                            <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" aria-hidden="true" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {project.quantifiedResults.length > 0 && (
                <motion.div variants={itemVariants}>
                  <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-foreground">
                    <BarChart className="w-5 h-5 text-primary" aria-hidden="true" />
                    Impact & Results
                  </h2>
                  <dl className="grid grid-cols-1 gap-4">
                    {project.quantifiedResults.map(([key, value]) => (
                      <div key={key} className="bg-card border border-border p-4 rounded-2xl">
                        <dt className="text-xs text-muted-foreground mb-1 font-bold uppercase">{key}</dt>
                        <dd className="text-lg font-bold text-foreground">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </motion.div>
              )}
            </div>
          </div>

          {/* Previous / next project */}
          <motion.nav variants={itemVariants} className="mt-16" aria-label="More projects">
            <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
              More Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {neighbours.prev ? (
                <Link
                  to={`/projects/${neighbours.prev.id}`}
                  className="group bg-card border border-border rounded-2xl p-5 flex items-center gap-4 hover:border-primary/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">Previous project</span>
                    <span className="block font-semibold text-foreground group-hover:text-primary break-words">{neighbours.prev.title}</span>
                  </span>
                </Link>
              ) : <div className="hidden md:block" />}
              {neighbours.next && (
                <Link
                  to={`/projects/${neighbours.next.id}`}
                  className="group bg-card border border-border rounded-2xl p-5 flex items-center justify-end gap-4 text-right hover:border-primary/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors"
                >
                  <span className="min-w-0">
                    <span className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">Next project</span>
                    <span className="block font-semibold text-foreground group-hover:text-primary break-words">{neighbours.next.title}</span>
                  </span>
                  <ArrowRight className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                </Link>
              )}
            </div>
            <div className="text-center">
              <Button to="/projects" size="lg">
                View All Projects
              </Button>
            </div>
          </motion.nav>
        </div>
      </motion.div>

      {/* Lightbox */}
      {selectedImage && selectedIndex !== null && (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-sm"
          onClick={closeImage}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title}, image ${selectedIndex + 1} of ${project.gallery.length}`}
        >
          <button
            type="button"
            ref={closeButtonRef}
            onClick={closeImage}
            className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/60 text-white hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            aria-label="Close image"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
          {project.gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); step(-1); }}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/60 text-white hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); step(1); }}
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/60 text-white hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" aria-hidden="true" />
              </button>
            </>
          )}
          <figure className="max-w-7xl w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage}
              alt={`${project.title}, image ${selectedIndex + 1} of ${project.gallery.length}`}
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
            />
            <figcaption className="mt-3 text-sm text-white/80">
              {selectedIndex + 1} / {project.gallery.length}
            </figcaption>
          </figure>
        </div>
      )}
    </PageTransition>
  );
};

interface HeroParts {
  intro: string;
  lead: string;
  items: { title: string; body: string }[];
  outro: string;
}

/**
 * The Hero MotoCorp body is one markdown document. Only the h3 sections under
 * "Sub-Projects" are sub-projects; everything from the next h2 on
 * (Methodologies, Iterations & Challenges) is ordinary prose that follows them.
 */
const splitHeroContent = (html: string): HeroParts | null => {
  const heading = /<h2[^>]*>\s*Sub-Projects\s*<\/h2>/i.exec(html);
  if (!heading) return null;
  const afterHeading = heading.index + heading[0].length;
  const nextH2 = html.slice(afterHeading).search(/<h2[\s>]/i);
  const end = nextH2 === -1 ? html.length : afterHeading + nextH2;
  const [lead, ...sections] = html.slice(afterHeading, end).split(/<h3[^>]*>/i);
  const items = sections.map(section => {
    const [title, ...rest] = section.split(/<\/h3>/i);
    return { title: title.replace(/^\s*\d+\.\s*/, ''), body: rest.join('</h3>') };
  });
  if (items.length === 0) return null;
  return { intro: html.slice(0, heading.index), lead, items, outro: html.slice(end) };
};

const PROSE = 'prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-primary';

// Hero MotoCorp: overview, a photo strip, one card per sub-project, then the rest.
const HeroMotoCorpContent: React.FC<{
  content: string;
  photos: string[];
  onOpenPhoto: (index: number, trigger: HTMLElement) => void;
}> = ({ content, photos, onOpenPhoto }) => {
  const parts = useMemo(() => splitHeroContent(content), [content]);

  if (!parts) {
    return <div className={PROSE} dangerouslySetInnerHTML={{ __html: content }} />;
  }

  return (
    <div className="space-y-12">
      <div className={PROSE} dangerouslySetInnerHTML={{ __html: parts.intro }} />

      {photos.length > 0 && (
        <Marquee
          images={photos}
          alts={photos.map((_, i) => `Hero MotoCorp photo ${i + 1} of ${photos.length}`)}
          label="Photos from Hero MotoCorp"
          speed={60}
          onImageClick={onOpenPhoto}
        />
      )}

      <section aria-labelledby="hero-sub-projects">
        <h2 id="hero-sub-projects" className="text-3xl font-bold text-foreground mb-6">
          Sub-Projects
        </h2>
        {parts.lead.trim() && (
          <div className={`${PROSE} mb-8`} dangerouslySetInnerHTML={{ __html: parts.lead }} />
        )}
        <ol role="list" className="grid grid-cols-1 md:grid-cols-2 gap-6 list-none p-0 m-0">
          {parts.items.map((item, idx) => (
            <li key={idx} className="rounded-3xl border border-border bg-card p-5 md:p-8 flex flex-col min-w-0">
              <div className="flex items-start gap-4 mb-4">
                <span
                  aria-hidden="true"
                  className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center font-bold text-primary"
                >
                  {idx + 1}
                </span>
                <h3
                  className="text-xl font-bold text-foreground leading-snug break-words"
                  dangerouslySetInnerHTML={{ __html: item.title }}
                />
              </div>
              <div
                className="prose prose-base dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: item.body }}
              />
            </li>
          ))}
        </ol>
      </section>

      {parts.outro.trim() && (
        <div className={PROSE} dangerouslySetInnerHTML={{ __html: parts.outro }} />
      )}
    </div>
  );
};

export default ProjectDetail;
