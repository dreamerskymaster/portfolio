import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
  FileText,
  Calendar,
  Download,
  ExternalLink,
  Eye,
  Target,
  X
} from 'lucide-react';
import { documents, type Document as CareerDocument } from '../data/documents';
import Chip from '../components/ui/Chip';
import PageTransition from '../components/PageTransition';

const FOCUSABLE = 'a[href], button:not([disabled]), iframe, input, select, textarea, [tabindex]:not([tabindex="-1"])';

const fileName = (filePath: string) => filePath.split('/').pop() || filePath;

const CareerArtifacts: React.FC = () => {
  const [selectedDocument, setSelectedDocument] = useState<CareerDocument | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const openDocument = (doc: CareerDocument, opener: HTMLElement) => {
    openerRef.current = opener;
    setSelectedDocument(doc);
  };

  const closeDocument = useCallback(() => {
    setSelectedDocument(null);
    // Return focus to the "View" button that opened the viewer.
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!selectedDocument) return;
    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDocument();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      // Keep keyboard focus inside the dialog.
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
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
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedDocument, closeDocument]);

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut' as const
      }
    }
  };

  return (
    <PageTransition>
      <Helmet>
        <title>Career Artifacts | Ajith Srikanth</title>
        <meta name="description" content="Career Artifacts: an internship report and two industry visit reports written by Ajith Srikanth as an engineering undergraduate." />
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
              Career Artifacts
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Reports from my undergraduate years: an internship report and two industry visit reports.
              Open any of them to read it here, in a new tab, or as a download.
            </p>
          </motion.div>

          {/* Documents Grid */}
          <motion.ul
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {documents.map((doc) => (
              <motion.li
                key={doc.id}
                variants={itemVariants}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow flex flex-col"
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <FileText className="w-6 h-6 text-primary" aria-hidden="true" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-foreground mb-1 font-sans">
                      {doc.title}
                    </h2>
                    {doc.company && (
                      <div className="text-sm text-primary font-medium">
                        {doc.company}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-medium border bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-500/15 dark:text-blue-200 dark:border-blue-400/30">
                    {doc.category}
                  </span>
                </div>

                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {doc.description}
                </p>

                {doc.highlights && doc.highlights.length > 0 && (
                  <div className="mb-4">
                    <h3 className="text-xs font-medium text-foreground mb-2 font-sans">Key highlights</h3>
                    <div className="flex flex-wrap gap-1">
                      {doc.highlights.map((highlight) => (
                        <Chip key={highlight} variant="primary" size="sm" className="mr-1 mb-1">
                          {highlight}
                        </Chip>
                      ))}
                    </div>
                  </div>
                )}

                {doc.skills && doc.skills.length > 0 && (
                  <div className="mb-4">
                    <h3 className="text-xs font-medium text-foreground mb-2 font-sans">Skills</h3>
                    <div className="flex flex-wrap gap-1">
                      {doc.skills.map((skill) => (
                        <Chip key={skill} variant="accent" size="sm" className="mr-1 mb-1">
                          {skill}
                        </Chip>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between mt-auto pt-2">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    <span>{doc.year}</span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => openDocument(doc, e.currentTarget)}
                    aria-haspopup="dialog"
                    aria-label={`View ${doc.title}`}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-contrast rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    View
                  </button>
                </div>
              </motion.li>
            ))}
          </motion.ul>

          {/* Document Viewer: portalled to <body>, because PageTransition's
              will-change transform would otherwise trap position:fixed. */}
          {typeof document !== 'undefined' && createPortal(
          <AnimatePresence>
            {selectedDocument && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4"
                onClick={closeDocument}
              >
                <motion.div
                  ref={dialogRef}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="document-viewer-title"
                  aria-describedby="document-viewer-meta"
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  className="bg-card text-foreground rounded-2xl p-4 sm:p-6 max-w-6xl w-full max-h-[94vh] overflow-y-auto shadow-2xl border border-border"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                        <FileText className="w-6 h-6 text-primary" aria-hidden="true" />
                      </div>
                      <div>
                        <h2 id="document-viewer-title" className="text-xl font-bold text-foreground font-sans">
                          {selectedDocument.title}
                        </h2>
                        <p id="document-viewer-meta" className="text-sm text-muted-foreground">
                          {selectedDocument.category} • {selectedDocument.year}
                          {selectedDocument.company ? ` • ${selectedDocument.company}` : ''}
                        </p>
                      </div>
                    </div>
                    <button
                      ref={closeButtonRef}
                      type="button"
                      onClick={closeDocument}
                      aria-label="Close viewer"
                      className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shrink-0"
                    >
                      <X className="w-6 h-6" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Document */}
                  <div className="h-[60vh] sm:h-[65vh] border border-border rounded-lg overflow-hidden bg-muted">
                    {selectedDocument.filePath.toLowerCase().endsWith('.pdf') ? (
                      // No sandbox: Chromium will not run its PDF viewer in a
                      // sandboxed frame. These are same-origin files.
                      <iframe
                        src={`${selectedDocument.filePath}#view=FitH`}
                        className="w-full h-full"
                        title={selectedDocument.title}
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full p-6 text-center text-muted-foreground">
                        This file cannot be previewed here. Use the links below.
                      </div>
                    )}
                  </div>

                  {/* Always offer the file itself: phone browsers often show
                      nothing for a PDF inside a frame. */}
                  <div className="flex flex-wrap items-center gap-3 mt-4">
                    <a
                      href={selectedDocument.filePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-contrast rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      Open in new tab
                    </a>
                    <a
                      href={selectedDocument.filePath}
                      download={fileName(selectedDocument.filePath)}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-card border border-border text-foreground rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      Download
                    </a>
                  </div>

                  {/* Document Info */}
                  <div className="mt-4 p-4 bg-muted rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <h3 className="font-medium text-foreground font-sans">Description</h3>
                        <p className="text-muted-foreground mt-1">{selectedDocument.description}</p>
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground font-sans">Relevance</h3>
                        <p className="text-muted-foreground mt-1">{selectedDocument.relevance}</p>
                      </div>
                    </div>
                    {selectedDocument.highlights && selectedDocument.highlights.length > 0 && (
                      <div className="mt-4">
                        <h3 className="font-medium text-foreground text-sm font-sans">Key highlights</h3>
                        <ul className="mt-2 space-y-1 text-sm">
                          {selectedDocument.highlights.map((highlight) => (
                            <li key={highlight} className="text-muted-foreground flex items-center">
                              <Target className="w-3 h-3 text-primary mr-2 flex-shrink-0" aria-hidden="true" />
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default CareerArtifacts;
