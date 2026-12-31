import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
  Mail,
  MapPin,
  ExternalLink,
  Clock,
  Quote,
  Briefcase,
  ShieldCheck,
  Phone,
  LinkedinIcon
} from 'lucide-react';
import ContactForm from '../components/ContactForm';
import { testimonials } from '../data/testimonials';
import PageTransition from '../components/PageTransition';

const Contact: React.FC = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const active = testimonials[activeTestimonial];

  return (
    <PageTransition>
      <Helmet>
        <title>Contact | Ajith Srikanth</title>
        <meta name="description" content="Contact Ajith Srikanth about manufacturing, operations analytics and applied-AI roles." />
      </Helmet>
      <div className="min-h-screen bg-bg">
        <div className="container mx-auto px-4 py-16">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-serif">
              Get in Touch
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have a question about manufacturing, operations analytics or applied AI?
              Send a message with the form on this page and I'll get back to you.
            </p>
          </motion.div>

          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Methods & LinkedIn Badge */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                {/* LinkedIn Professional Badge */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <LinkedinIcon className="w-5 h-5 text-blue-600" aria-hidden="true" />
                    Professional Profile
                  </h2>
                  <div
                    className="badge-base LI-profile-badge"
                    data-locale="en_US"
                    data-size="large"
                    data-theme="light"
                    data-type="HORIZONTAL"
                    data-vanity="as31"
                    data-version="v1"
                  >
                    <a
                      className="badge-base__link LI-simple-link"
                      href="https://www.linkedin.com/in/as31?trk=profile-badge"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View LinkedIn Profile
                    </a>
                  </div>
                  <script src="https://platform.linkedin.com/badges/js/profile.js" async defer type="text/javascript"></script>
                </div>

                {/* Contact Information */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h2 className="font-semibold text-foreground mb-4">Contact Information</h2>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <div className="font-medium text-foreground">Email</div>
                        <div className="text-muted-foreground">Use the contact form on this page</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <div className="font-medium text-foreground">Call</div>
                        <a
                          href="https://calendly.com/d/cqp7-3p3-jwq/30-minute-meeting"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-primary underline-offset-2 hover:underline"
                        >
                          Book a 30-minute call
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          <span className="sr-only">(opens Calendly in a new tab)</span>
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <div className="font-medium text-foreground">Location</div>
                        <div className="text-muted-foreground">Norwalk, CT | Open to Relocation</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Briefcase className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <div className="font-medium text-foreground">Availability</div>
                        <div className="text-muted-foreground">
                          Working full-time as an Inventory Forecast Analyst at Van Dyk Recycling Solutions.
                          Open to conversations about manufacturing, operations analytics and applied-AI roles.
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <ShieldCheck className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <div className="font-medium text-foreground">Work Authorization</div>
                        <div className="text-muted-foreground">OPT through Jul 2027, STEM OPT eligible.</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <div className="font-medium text-foreground">Response Time</div>
                        <div className="text-muted-foreground">Within 24 hours</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Newsletter */}
                <div className="bg-gradient-to-r from-accent-1/10 to-primary/10 border border-accent-1/20 rounded-xl p-6">
                  <h2 className="font-semibold text-foreground mb-2">Newsletter</h2>
                  <p className="text-sm text-muted-foreground mb-4">
                    I write about manufacturing and AI in a newsletter on LinkedIn.
                  </p>
                  <a
                    href="https://www.linkedin.com/newsletters/7130868711963443201/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-accent-1 text-white dark:text-slate-950 rounded-lg text-sm font-medium hover:bg-accent-1/90 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    Subscribe on LinkedIn
                  </a>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="lg:col-span-2"
              >
                <div className="bg-card border border-border rounded-xl p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6">
                    Start a Conversation
                  </h2>
                  <ContactForm />
                </div>
              </motion.div>
            </div>

            {/* LinkedIn Recommendations Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-16"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  What Colleagues Say
                </h2>
                <p className="text-muted-foreground">
                  LinkedIn recommendations from managers and colleagues at Hero MotoCorp
                </p>
              </div>

              {/* Testimonials: one entry per person */}
              <div className="bg-card border border-border rounded-xl p-6 md:p-8">
                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Testimonial Navigation */}
                  <div className="lg:w-1/3">
                    <div className="space-y-3" role="group" aria-label="Choose a recommendation">
                      {testimonials.map((testimonial, index) => {
                        const isActive = activeTestimonial === index;
                        return (
                          <button
                            type="button"
                            key={testimonial.id}
                            onClick={() => setActiveTestimonial(index)}
                            aria-pressed={isActive}
                            aria-controls="active-testimonial"
                            className={`w-full text-left p-4 rounded-lg border transition-colors ${isActive
                              ? 'bg-primary/10 border-primary/30'
                              : 'bg-muted/50 border-transparent hover:bg-muted'
                              }`}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                aria-hidden="true"
                                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold shrink-0 ${isActive
                                  ? 'bg-primary text-primary-contrast'
                                  : 'bg-card text-foreground border border-border'
                                  }`}
                              >
                                {testimonial.avatar}
                              </div>
                              <div>
                                <div className="font-medium text-foreground">{testimonial.name}</div>
                                <div className="text-sm text-muted-foreground">{testimonial.title}</div>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Active Testimonial */}
                  <div className="lg:w-2/3" id="active-testimonial" aria-live="polite">
                    <motion.div
                      key={activeTestimonial}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                      className="bg-gradient-to-r from-primary/5 to-accent-1/5 border border-primary/10 rounded-xl p-6"
                    >
                      <Quote className="w-8 h-8 text-primary mb-4" aria-hidden="true" />
                      <div className="space-y-4 mb-6">
                        {active.quotes.map((quote) => (
                          <blockquote key={quote} className="text-foreground leading-relaxed">
                            "{quote}"
                          </blockquote>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <div className="font-semibold text-foreground">{active.name}</div>
                          <div className="text-sm text-muted-foreground">{active.title}</div>
                          <div className="text-sm text-primary">{active.company}</div>
                        </div>
                        <a
                          href="https://www.linkedin.com/in/as31/details/recommendations/?detailScreenTabIndex=0"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-3 py-2 bg-blue-700 text-white rounded-lg text-sm hover:bg-blue-800 transition-colors"
                        >
                          <LinkedinIcon className="w-4 h-4" aria-hidden="true" />
                          All recommendations on LinkedIn
                        </a>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Contact;