import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Award,
  Search,
  Calendar,
  BookOpen,
  TrendingUp,
  Users,
  BarChart3,
  Shield,
  ArrowRight,
  ExternalLink,
  Target,
  Cloud,
  Factory,
  Briefcase,
  Languages,
  Layers,
  type LucideIcon,
} from 'lucide-react';
import { certificatesOfKind, COURSE_TOPICS, type Certificate } from '../data/certificates';
import PageTransition from '../components/PageTransition';

type TopicFilter = 'All' | (typeof COURSE_TOPICS)[number];

const TOPIC_ICONS: Record<string, LucideIcon> = {
  'Quality & Lean Six Sigma': BarChart3,
  'Project Management': Target,
  'Operations & Supply Chain': TrendingUp,
  'Leadership & Problem Solving': Users,
  'Manufacturing & Automation': Factory,
  'Data, AI & Cloud': Cloud,
  'Workplace Safety & Compliance': Shield,
  'Programs & Experience': Briefcase,
  Language: Languages,
};

/** How many courses show before "Show all" when no filter is active. */
const COLLAPSED_COUNT = 8;

const certifications = certificatesOfKind('certification');
const courses = certificatesOfKind('course')
  .map((course, index) => ({ course, index }))
  .sort((a, b) =>
    COURSE_TOPICS.indexOf(a.course.topic as (typeof COURSE_TOPICS)[number]) -
      COURSE_TOPICS.indexOf(b.course.topic as (typeof COURSE_TOPICS)[number]) ||
    a.index - b.index)
  .map(({ course }) => course);
const programs = certificatesOfKind('program');
const languageTests = certificatesOfKind('language');

const TopicIcon: React.FC<{ topic: string; className?: string }> = ({ topic, className }) => {
  const Icon = TOPIC_ICONS[topic] || Award;
  return <Icon className={className} aria-hidden="true" />;
};

const ItemMeta: React.FC<{ cert: Certificate }> = ({ cert }) => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
    <span className="font-medium">{cert.provider}</span>
    <span className="flex items-center gap-1">
      <Calendar className="w-4 h-4" aria-hidden="true" />
      {cert.year}
    </span>
    {cert.score && <span>Score {cert.score}</span>}
  </div>
);

const Certifications: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<TopicFilter>('All');
  const [showAllCourses, setShowAllCourses] = useState(false);

  const topicCounts = useMemo(() => {
    const counts = new Map<string, number>();
    courses.forEach((c) => counts.set(c.topic, (counts.get(c.topic) || 0) + 1));
    return counts;
  }, []);

  const filteredCourses = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return courses.filter((course) =>
      (selectedTopic === 'All' || course.topic === selectedTopic) &&
      (!term ||
        course.name.toLowerCase().includes(term) ||
        course.provider.toLowerCase().includes(term) ||
        course.topic.toLowerCase().includes(term)));
  }, [searchTerm, selectedTopic]);

  const isFiltered = selectedTopic !== 'All' || searchTerm.trim() !== '';
  const collapsed = !isFiltered && !showAllCourses && filteredCourses.length > COLLAPSED_COUNT;
  const visibleCourses = collapsed ? filteredCourses.slice(0, COLLAPSED_COUNT) : filteredCourses;

  return (
    <PageTransition>
      <Helmet>
        <title>Certifications | Ajith Srikanth</title>
        <meta name="description" content="Certifications and courses by Ajith Srikanth in Six Sigma, project management, smart manufacturing, operations and supply chain." />
      </Helmet>
      <div className="min-h-screen bg-bg">
        <div className="container mx-auto px-4 py-16">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Certifications
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
              Certifications first, then the online courses, internship certificates and
              language test, each counted in its own group.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 max-w-3xl mx-auto">
              <div className="bg-card border border-border rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">{certifications.length}</div>
                <div className="text-sm text-muted-foreground">Certifications</div>
              </div>
              <div className="bg-card border border-border rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-accent-1 mb-2">{courses.length}</div>
                <div className="text-sm text-muted-foreground">Courses and trainings</div>
              </div>
              <div className="bg-card border border-border rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">{programs.length}</div>
                <div className="text-sm text-muted-foreground">Internship and program certificates</div>
              </div>
            </div>
          </motion.div>

          {/* Certifications */}
          <section aria-labelledby="certifications-heading" className="mb-16">
            <h2 id="certifications-heading" className="text-2xl md:text-3xl font-bold text-foreground mb-6 flex items-center gap-3">
              <Award className="w-6 h-6 text-primary" aria-hidden="true" />
              Certifications
            </h2>
            <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {certifications.map((cert) => (
                <li key={cert.id} className="bg-card border border-border rounded-xl p-6 flex gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <TopicIcon topic={cert.topic} className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{cert.name}</h3>
                    <ItemMeta cert={cert} />
                    <div className="mt-2 text-sm text-muted-foreground">{cert.topic}</div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Courses and trainings */}
          <section aria-labelledby="courses-heading" className="mb-16">
            <div className="mb-6">
              <h2 id="courses-heading" className="text-2xl md:text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
                <BookOpen className="w-6 h-6 text-primary" aria-hidden="true" />
                Courses and Trainings
                <span className="text-lg font-normal text-muted-foreground">({courses.length})</span>
              </h2>
              <p className="text-muted-foreground">
                Short online courses and employer trainings, grouped by topic.
              </p>
            </div>

            <div
              className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6"
              role="group"
              aria-label="Filter courses by topic"
            >
              {(['All', ...COURSE_TOPICS] as TopicFilter[]).map((topic) => {
                const isActive = selectedTopic === topic;
                const count = topic === 'All' ? courses.length : topicCounts.get(topic) || 0;
                return (
                  <button
                    type="button"
                    key={topic}
                    onClick={() => setSelectedTopic(topic)}
                    aria-pressed={isActive}
                    className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-colors ${isActive
                      ? 'bg-primary text-primary-contrast border-primary'
                      : 'bg-card border-border text-foreground hover:bg-muted'
                      }`}
                  >
                    {topic === 'All'
                      ? <Layers className="w-5 h-5 shrink-0" aria-hidden="true" />
                      : <TopicIcon topic={topic} className="w-5 h-5 shrink-0" />}
                    <span className="flex-1 text-sm font-medium leading-snug">
                      {topic === 'All' ? 'All topics' : topic}
                    </span>
                    <span className="text-sm font-semibold">{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative max-w-md mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" aria-hidden="true" />
              <input
                type="search"
                placeholder="Search courses..."
                aria-label="Search courses"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
              />
            </div>

            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-border text-sm text-muted-foreground" aria-live="polite">
                {selectedTopic === 'All' ? 'All topics' : selectedTopic}: {filteredCourses.length}{' '}
                {filteredCourses.length === 1 ? 'course' : 'courses'}
              </div>
              {filteredCourses.length > 0 ? (
                <ul id="course-list" className="divide-y divide-border">
                  {visibleCourses.map((course) => (
                    <li key={course.id} className="px-6 py-4 flex items-start gap-4">
                      <TopicIcon topic={course.topic} className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                      <div className="flex-1">
                        <p className="font-medium text-foreground mb-1">{course.name}</p>
                        <ItemMeta cert={course} />
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center py-12 px-6">
                  <p className="font-semibold text-foreground mb-1">No courses found</p>
                  <p className="text-muted-foreground">Try another search term or topic.</p>
                </div>
              )}
              {!isFiltered && filteredCourses.length > COLLAPSED_COUNT && (
                <div className="px-6 py-4 border-t border-border">
                  <button
                    type="button"
                    onClick={() => setShowAllCourses((v) => !v)}
                    aria-expanded={!collapsed}
                    aria-controls="course-list"
                    className="text-primary font-semibold hover:underline underline-offset-2"
                  >
                    {collapsed ? `Show all ${filteredCourses.length} courses` : 'Show fewer courses'}
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Internship and program certificates, language test */}
          <section aria-labelledby="programs-heading" className="mb-4">
            <h2 id="programs-heading" className="text-2xl md:text-3xl font-bold text-foreground mb-6 flex items-center gap-3">
              <Briefcase className="w-6 h-6 text-primary" aria-hidden="true" />
              Internships, Programs and Language Test
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-semibold text-foreground mb-4">Internship certificates and virtual job simulations</h3>
                <ul className="space-y-4">
                  {programs.map((item) => (
                    <li key={item.id}>
                      <div className="font-medium text-foreground">{item.name}</div>
                      <ItemMeta cert={item} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-semibold text-foreground mb-4">Language test</h3>
                <ul className="space-y-4">
                  {languageTests.map((item) => (
                    <li key={item.id}>
                      <div className="font-medium text-foreground">{item.name}</div>
                      <ItemMeta cert={item} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Professional Development Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-16"
          >
            <div className="bg-gradient-to-r from-primary/10 to-accent-1/10 border border-primary/20 rounded-2xl p-8">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Continuous Learning Philosophy
                </h2>
                <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  My CliftonStrengths profile identifies <strong>Learner</strong> as a core strength -
                  "You have a great desire to learn and want to continuously improve. The process of learning excites you more than the outcome."
                  This philosophy drives my professional development approach.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-8 h-8 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Systematic Learning</h3>
                  <p className="text-sm text-muted-foreground">
                    Structured approach to acquiring new skills across manufacturing, technology, and leadership domains
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-accent-1/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="w-8 h-8 text-accent-1" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Applied Knowledge</h3>
                  <p className="text-sm text-muted-foreground">
                    Immediate application of learning to real-world manufacturing challenges and team leadership
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-accent-2/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8 text-accent-2" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Measurable Impact</h3>
                  <p className="text-sm text-muted-foreground">
                    Converting theoretical knowledge into quantifiable business results and operational improvements
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-16"
          >
            <div className="bg-card border border-border rounded-2xl p-8 max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Where I Have Used This
              </h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                See the projects where I used these methods, or book a short call to
                talk about them.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://calendly.com/d/cqp7-3p3-jwq/30-minute-meeting"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-contrast rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  <Calendar className="w-5 h-5" aria-hidden="true" />
                  Book a call
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span className="sr-only">(opens Calendly in a new tab)</span>
                </a>
                <Link
                  to="/projects"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-card border border-border text-foreground rounded-lg font-medium hover:bg-muted transition-colors"
                >
                  View Applied Projects
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Link>
                <a
                  href="https://www.linkedin.com/newsletters/7130868711963443201/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent-1 text-white dark:text-slate-950 rounded-lg font-medium hover:bg-accent-1/90 transition-colors"
                >
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                  Read My Newsletter
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Certifications;
