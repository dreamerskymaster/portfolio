import React, { Suspense, lazy, useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion, type Variants } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Download,
  Calendar,
  ChevronDown,
  Heart,
} from 'lucide-react';

import { profile } from '../data/profile';
import { sortProjectsForDisplay } from '../data/featured';
import Button from '../components/ui/Button';
import StatusChip from '../components/ui/StatusChip';

import FeaturedArticle from '../components/FeaturedArticle';
import WritingsSection from '../components/WritingsSection';
import PageTransition from '../components/PageTransition';
import Chip from '../components/ui/Chip';
import ImpactDashboard from '../components/ImpactDashboard';
import { TiltWrapper, TiltImage } from '../components/TiltWrapper';
import ParallaxHeading from '../components/ParallaxHeading';
import { supportsWebGL } from '../utils/webgl';

// three.js (~126 KB gzip) is only ever fetched through this import.
const Globe3D = lazy(() => import('../components/Globe3D'));

const GLOBE_QUERIES = ['(min-width: 1024px)', '(pointer: coarse)', '(prefers-reduced-motion: reduce)'];

/**
 * True where the hero has room for the 3D globe beside its copy: a desktop-
 * width screen with a fine pointer, and no request for reduced motion.
 * Phones, tablets and reduced-motion visitors get the plain hero.
 */
const readGlobeArea = (): boolean => {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  const [wide, coarse, reduced] = GLOBE_QUERIES.map(q => window.matchMedia(q).matches);
  return wide && !coarse && !reduced;
};

const useGlobeArea = (): boolean => {
  const [enabled, setEnabled] = useState(readGlobeArea);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const lists = GLOBE_QUERIES.map(q => window.matchMedia(q));
    const update = () => setEnabled(readGlobeArea());
    lists.forEach(mq => (mq.addEventListener ? mq.addEventListener('change', update) : mq.addListener(update)));
    return () => lists.forEach(mq => (mq.removeEventListener ? mq.removeEventListener('change', update) : mq.removeListener(update)));
  }, []);

  return enabled;
};

/**
 * Loads the globe once the browser is idle after first paint, and only if
 * WebGL works (the probe also runs on idle). Without WebGL the column stays
 * empty and the page is unaffected.
 */
const HeroGlobe: React.FC = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const load = () => { if (supportsWebGL()) setReady(true); };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(load, { timeout: 2500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(load, 1200);
    return () => window.clearTimeout(id);
  }, []);

  if (!ready) return null;
  return (
    <Suspense fallback={null}>
      <Globe3D />
    </Suspense>
  );
};

const Home: React.FC = () => {
  const [showNamaskaramModal, setShowNamaskaramModal] = useState(false);
  const globeArea = useGlobeArea();
  const selectedWork = sortProjectsForDisplay(profile.projects).slice(0, 4);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <PageTransition>
      <Helmet>
        <title>Ajith Srikanth | Industrial Engineer Building AI Tools for Operations</title>
        <meta name="description" content="Industrial engineer who builds AI tools for operations. Inventory Forecast Analyst at Van Dyk Recycling Solutions; previously manufacturing engineering at Hero MotoCorp; M.S. in Advanced and Intelligent Manufacturing, Northeastern University." />
        <meta property="og:title" content="Ajith Srikanth | Industrial Engineer Building AI Tools for Operations" />
        <meta property="og:description" content="Industrial engineer who builds AI tools for operations: inventory planning, manufacturing engineering and production AI and data tools." />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="min-h-screen">

        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20 pb-10 w-full max-w-full">

          {/* Subtle Background Elements - Specialized for Light Mode depth */}
          <div className="absolute inset-0 z-0 opacity-10 dark:opacity-10 pointer-events-none overflow-hidden">
            <div className="absolute top-[20%] left-[10%] w-96 h-96 bg-primary/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
            <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-accent-1/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
            <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:32px_32px] opacity-20 dark:opacity-5"></div>
          </div>

          {/* 3D globe: its own column on the right of the hero, behind nothing
              and under no text. It scrolls away with the hero. */}
          {globeArea && (
            <div className="absolute inset-y-0 right-0 w-[42%] z-0 pointer-events-none" aria-hidden="true">
              <HeroGlobe />
            </div>
          )}

          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col items-start w-full mx-auto"
            >
              {/* With the globe beside it, the copy keeps to the left 55%. */}
              <div className={globeArea ? 'max-w-[55%]' : 'max-w-4xl'}>
                {/* Status Badge */}
                <motion.div variants={itemVariants} className="mb-6">
                  <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full border border-primary/20">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    Currently: Inventory Forecast Analyst at VAN DYK Recycling Solutions | OPT through Jul 2027, STEM OPT eligible
                  </span>
                </motion.div>

                {/* Main Statement */}
                <motion.h1
                  variants={itemVariants}
                  className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground mb-8 leading-[1.1] font-serif"
                >
                  <motion.button
                    type="button"
                    className="cursor-pointer hover:text-primary transition-colors inline-block group text-left font-[inherit] leading-[inherit] tracking-[inherit]"
                    onClick={() => setShowNamaskaramModal(true)}
                    whileHover={{ scale: 1.02 }}
                    aria-haspopup="dialog"
                  >
                    <Heart aria-hidden="true" className="w-10 h-10 md:w-16 md:h-16 text-primary fill-primary/20 inline-block mr-4 align-middle transition-transform group-hover:scale-110" />
                    Namaskaram
                  </motion.button>,{' '}
                  {/* Keeps "I'm Ajith." together when the heading wraps. */}
                  <span className="whitespace-nowrap">I'm Ajith.</span>
                </motion.h1>

                {/* Tagline */}
                <motion.p
                  variants={itemVariants}
                  className="text-xl md:text-3xl text-muted-foreground mb-10 font-light leading-relaxed max-w-4xl"
                >
                  I'm an industrial engineer who builds AI tools for operations: inventory planning, manufacturing engineering, and the data and agent tools behind them.
                </motion.p>

                {/* CTAs */}
                <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
                  <Button to="/projects" size="lg" className="text-lg px-8 py-6 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                    View My Work
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                  <motion.a
                    href="/Ajith_Srikanth_Resume_M.pdf"
                    download
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-border text-foreground rounded-2xl font-medium hover:bg-muted/50 hover:border-foreground/20 transition-all duration-300 text-lg"
                  >
                    <Download className="w-5 h-5" />
                    Resume
                  </motion.a>
                  <motion.a
                    href="https://calendly.com/d/cqp7-3p3-jwq/30-minute-meeting"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-border text-foreground hover:bg-muted/50 hover:border-foreground/20 rounded-2xl font-medium transition-all duration-300 text-lg"
                  >
                    <Calendar className="w-5 h-5" />
                    Book a Call
                  </motion.a>
                </motion.div>
              </div>

            </motion.div>
          </div>

          {/* Scroll Hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="hidden md:block absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <motion.button
              onClick={() => scrollToSection('impact-dashboard')}
              animate={useReducedMotion() ? {} : { y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-muted-foreground hover:text-foreground p-2"
              aria-label="Scroll to featured work"
            >
              <ChevronDown className="w-6 h-6" />
            </motion.button>
          </motion.div>
        </section>

        {/* Impact Dashboard Bridge - Moved out of the tightly centered hero for more breathing room */}
        <section id="impact-dashboard" className="relative z-10 w-full pb-24 px-6 container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full pt-12 border-t border-border/50"
          >
            <ImpactDashboard />
          </motion.div>
        </section>

        {/* Featured Work Preview (Minimal) */}
        <section id="featured-work" className="py-24 bg-card/30">
          <div className="container mx-auto px-6">
            <div className="flex justify-between items-end mb-12">
              <ParallaxHeading distance={30}>
                <div>
                  <h2 className="text-3xl font-bold mb-2">Selected Work</h2>
                  <p className="text-muted-foreground">Recent work, from the shop floor to the data stack.</p>
                </div>
              </ParallaxHeading>
              <Button to="/projects" variant="outline">View All</Button>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {selectedWork.map((project) => (
                <TiltWrapper key={project.id} className="rounded-3xl">
                  <Link
                    to={`/projects/${project.id}`}
                    className="group block bg-card border border-border rounded-3xl h-full overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                  >
                    {/* Image only when the project has one; otherwise a compact text card. */}
                    {project.images && project.images.length > 0 && (
                      <div className="aspect-video overflow-hidden relative">
                        <TiltImage src={project.images[0]} alt={project.title} />
                        <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent"></div>
                      </div>
                    )}
                    <div className={`p-8 ${project.images && project.images.length > 0 ? 'pt-4' : ''}`}>
                      <div className="flex justify-between items-start mb-4 gap-3">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-mono text-primary bg-primary/10 px-3 py-1 rounded-full">{project.category}</span>
                          {project.status && <StatusChip status={project.status} />}
                        </div>
                        <ArrowRight aria-hidden="true" className="w-5 h-5 shrink-0 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                      </div>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                      <p className="text-muted-foreground mb-6 line-clamp-2 text-sm">{project.summary}</p>

                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 3).map(tech => (
                          <Chip key={tech} variant="muted" size="sm">
                            {tech}
                          </Chip>
                        ))}
                      </div>
                    </div>
                  </Link>
                </TiltWrapper>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Article */}
        <FeaturedArticle />

        {/* Writings Preview */}
        <WritingsSection />

        {/* Namaskaram Modal - Kept as requested */}
        <AnimatePresence>
          {showNamaskaramModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
              onClick={() => setShowNamaskaramModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-card border border-border rounded-3xl p-8 max-w-lg w-full shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-center">
                  <Heart className="w-16 h-16 text-primary mx-auto mb-4 fill-primary/20" />
                  <h2 className="text-3xl font-bold mb-2">Respectful Connection</h2>
                  <p className="text-xl text-primary font-medium mb-6">"Recognizing the spark within"</p>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    It's more than just 'hello' - it's a recognition of the spark within each of us.
                    A respectful way to acknowledge the sacredness in every person we meet.
                  </p>
                  <Button onClick={() => setShowNamaskaramModal(false)} className="w-full">
                    Beautiful, thanks!
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
};

export default Home;