import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Download, ExternalLink } from 'lucide-react';

import { profile } from '../data/profile';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import PageTransition from '../components/PageTransition';

const RESUME_URL = '/Ajith_Srikanth_Resume_M.pdf';
const RESUME_FILE = 'Ajith_Srikanth_Resume.pdf';

const linkClass =
  'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

const Resume: React.FC = () => {
  // Phones (Android Chrome, for one) report no built-in PDF viewer; they get
  // the two buttons above instead of an empty frame.
  const canShowPdf = typeof navigator === 'undefined' || navigator.pdfViewerEnabled !== false;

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

  return (
    <PageTransition>
      <Helmet>
        <title>Resume | {profile.name}</title>
        <meta name="description" content="Resume of Ajith Srikanth, industrial engineer who builds AI tools for operations. View it here or download the PDF." />
      </Helmet>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="min-h-screen py-20"
      >
        <div className="container mx-auto px-6">
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Resume
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              View my resume below or download the PDF. Feel free to reach out if you'd like to discuss opportunities.
            </p>
          </motion.div>

          {/* Actions: plain links, so they work without JavaScript and can be
              opened in a new tab or saved from the context menu. */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a
              href={RESUME_URL}
              download={RESUME_FILE}
              className={`${linkClass} bg-primary text-primary-contrast hover:opacity-90`}
            >
              <Download className="w-5 h-5" aria-hidden="true" />
              Download PDF
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClass} border border-border text-foreground hover:border-primary/60`}
            >
              <ExternalLink className="w-5 h-5" aria-hidden="true" />
              Open in new tab
            </a>
          </motion.div>

          {/* PDF viewer. The file is served from this site, so the browser's own
              viewer shows it; phones that cannot show a PDF inline get the
              fallback inside <object> instead of a blank box. */}
          {canShowPdf && (
          <motion.div variants={itemVariants}>
            <Card className="overflow-hidden">
              <object
                data={`${RESUME_URL}#view=FitH`}
                type="application/pdf"
                aria-label="Ajith Srikanth resume (PDF)"
                className="block w-full h-[70vh] md:h-[900px] bg-white"
              >
                <div className="flex flex-col items-center justify-center gap-4 p-10 text-center">
                  <p className="text-foreground font-semibold">
                    This browser can't show the PDF here.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className={`${linkClass} border border-border text-foreground`}>
                      <ExternalLink className="w-5 h-5" aria-hidden="true" />
                      Open the resume
                    </a>
                    <a href={RESUME_URL} download={RESUME_FILE} className={`${linkClass} bg-primary text-primary-contrast`}>
                      <Download className="w-5 h-5" aria-hidden="true" />
                      Download PDF
                    </a>
                  </div>
                </div>
              </object>
            </Card>
          </motion.div>
          )}

          {/* Contact Info */}
          <motion.div variants={itemVariants} className="mt-12 text-center">
            <Card>
              <div className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Interested in Working Together?
                </h2>
                <p className="text-muted-foreground mb-6">
                  I'm always open to discussing new opportunities and collaborations.
                  Feel free to reach out if you'd like to connect.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button href="https://calendly.com/d/cqp7-3p3-jwq/30-minute-meeting" target="_blank" size="lg">
                    Book a call
                  </Button>
                  <Button href={profile.linkedin} target="_blank" variant="outline" size="lg">
                    Connect on LinkedIn
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </PageTransition>
  );
};

export default Resume;
