import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
  Star,
  Camera,
  Music,
  Utensils,
  Plane,
  Bike,
  Mountain,
  Tv,
  Target,
  Gamepad2,
  Wrench,
  Lightbulb,
  X
} from 'lucide-react';
import { hobbies, Hobby } from '../data/hobbies';
import HobbyGame from '../components/HobbyGame';
import PageTransition from '../components/PageTransition';

const FOCUSABLE = 'a[href], button:not([disabled]), video[controls], input, select, textarea, [tabindex]:not([tabindex="-1"])';

const HOBBY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  travelling: Plane,
  cooking: Utensils,
  'cuisine-exploration': Utensils,
  biking: Bike,
  hiking: Mountain,
  music: Music,
  'tv-movies': Tv,
  automotive: Wrench
};

const HobbyIcon: React.FC<{ id: string; className?: string }> = ({ id, className = 'w-6 h-6' }) => {
  const Icon = HOBBY_ICONS[id] || Gamepad2;
  return <Icon className={className} aria-hidden="true" />;
};

const HobbyCard: React.FC<{ hobby: Hobby; onOpen: (opener: HTMLElement) => void }> = ({ hobby, onOpen }) => (
  <motion.li
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="group relative h-full bg-card rounded-2xl p-6 shadow-lg border border-border flex flex-col transition-all hover:-translate-y-1 hover:shadow-xl hover:border-primary/40 focus-within:border-primary/60"
  >
    <div className="flex items-center gap-3 mb-4">
      <div className={`p-3 rounded-xl bg-gradient-to-r ${hobby.color} text-white shadow-lg shrink-0`}>
        <HobbyIcon id={hobby.id} />
      </div>
      <h2 className="text-xl font-bold text-foreground font-sans leading-snug">{hobby.name}</h2>
    </div>

    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
      {hobby.description}
    </p>

    {hobby.highlights.length > 0 && (
    <ul className="space-y-1.5 mb-5 text-sm text-muted-foreground">
      {hobby.highlights.slice(0, 3).map((h) => (
        <li key={h} className="flex items-start gap-2">
          <Star className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" aria-hidden="true" />
          <span>{h}</span>
        </li>
      ))}
    </ul>
    )}

    {/* Only hobbies with photos or videos open a dialog. */}
    {hobby.media.length > 0 && (
    <div className="mt-auto flex items-center justify-between pt-4 border-t border-border">
      {/* The ::after overlay makes the whole card open the dialog. */}
      <button
        type="button"
        onClick={(e) => onOpen(e.currentTarget)}
        aria-haspopup="dialog"
        aria-label={`${hobby.name}: photos, videos and more`}
        className="text-sm font-semibold text-primary group-hover:underline underline-offset-2 after:absolute after:inset-0 after:rounded-2xl after:content-['']"
      >
        Photos, videos and more
      </button>
      <div className="flex -space-x-2" aria-hidden="true">
        {hobby.media.filter((m) => m.type === 'image').slice(0, 3).map((m) => (
          <div key={m.src} className="w-7 h-7 rounded-full bg-muted border-2 border-card overflow-hidden shadow-sm">
            <img src={m.src} className="w-full h-full object-cover" alt="" loading="lazy" />
          </div>
        ))}
      </div>
    </div>
    )}
  </motion.li>
);

const Hobbies: React.FC = () => {
  const [selectedHobby, setSelectedHobby] = useState<Hobby | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const openHobby = (hobby: Hobby, opener: HTMLElement) => {
    openerRef.current = opener;
    setSelectedHobby(hobby);
  };

  const closeHobby = useCallback(() => {
    setSelectedHobby(null);
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!selectedHobby) return;
    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeHobby();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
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
  }, [selectedHobby, closeHobby]);

  return (
    <PageTransition>
      <Helmet>
        <title>Hobbies | Ajith Srikanth</title>
        <meta name="description" content="Ajith Srikanth's interests outside work: travel, cooking, food, cycling, hiking, music, cinema and working on his car." />
      </Helmet>
      <div
        onContextMenu={(e) => e.preventDefault()}
        className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-purple-900/10 dark:to-slate-900 p-4 pb-32"
      >
        {/* Background Ambience */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-400/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10 pt-16">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-black text-indigo-700 dark:text-indigo-300 mb-6 tracking-tight">
              Personal Quests
            </h1>
            <p className="text-xl text-slate-700 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed font-medium">
              What I do outside work. Open any card for photos and videos.
              There is also a small snake game at the bottom of the page, just for fun.
            </p>
          </motion.div>

          {/* Interests */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-0 sm:px-4 mb-24">
            {hobbies.map((hobby) => (
              <HobbyCard key={hobby.id} hobby={hobby} onOpen={(opener) => openHobby(hobby, opener)} />
            ))}
          </ul>

          {/* Optional game */}
          <section aria-labelledby="hobby-game-heading" className="flex flex-col items-center">
            <h2 id="hobby-game-heading" className="text-2xl md:text-3xl font-bold text-foreground mb-2 text-center">
              Just for Fun: Hobby Snake
            </h2>
            <p className="text-slate-700 dark:text-slate-300 mb-8 text-center">
              Optional. Steer with the arrow keys or WASD, or the on-screen buttons on a phone.
            </p>
            <div className="w-full max-w-4xl px-0 sm:px-4">
              <HobbyGame hobbies={hobbies.map((h) => ({ id: h.id }))} />
            </div>
          </section>
        </div>
      </div>

      {/* Detail dialog: portalled to <body> so position:fixed is relative to
          the screen, not to PageTransition's transformed wrapper. */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {selectedHobby && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-xl z-50 flex items-center justify-center p-2 sm:p-4"
              onClick={closeHobby}
            >
              <motion.div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="hobby-dialog-title"
                initial={{ scale: 0.95, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 30 }}
                className="bg-white dark:bg-slate-900 rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-white/10"
                onClick={(e) => e.stopPropagation()}
                onContextMenu={(e) => e.preventDefault()}
              >
                <div className={`relative bg-gradient-to-r ${selectedHobby.color} px-6 py-8 sm:px-8 sm:py-10`}>
                  {/* Darkens every gradient enough for white title text (at least 4.5:1). */}
                  <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
                  <button
                    ref={closeButtonRef}
                    type="button"
                    aria-label="Close"
                    onClick={closeHobby}
                    className="absolute top-4 right-4 z-10 p-2 bg-black/30 hover:bg-black/50 rounded-full text-white"
                  >
                    <X className="w-6 h-6" aria-hidden="true" />
                  </button>
                  <div className="relative flex items-center gap-4 sm:gap-6 pr-12">
                    <div className="p-4 sm:p-5 bg-white dark:bg-slate-800 text-slate-800 dark:text-white rounded-2xl shadow-2xl shrink-0">
                      <HobbyIcon id={selectedHobby.id} className="w-7 h-7" />
                    </div>
                    <h2
                      id="hobby-dialog-title"
                      className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.45)] break-words"
                    >
                      {selectedHobby.name}
                    </h2>
                  </div>
                </div>

                <div className="p-6 sm:p-10 space-y-10">
                  {(() => {
                    const hasSide = selectedHobby.highlights.length > 0 || Boolean(selectedHobby.funFact);
                    return (
                      <div className={`grid gap-8 md:gap-12 items-start ${hasSide ? 'md:grid-cols-2' : ''}`}>
                        <section>
                          <div className="flex items-center gap-2 mb-4 text-indigo-700 dark:text-indigo-300">
                            <Target className="w-5 h-5" aria-hidden="true" />
                            <h3 className="text-sm font-black uppercase tracking-widest font-sans">About</h3>
                          </div>
                          <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-serif">
                            {selectedHobby.description}
                          </p>
                        </section>

                        {hasSide && (
                          <div className="space-y-6">
                            {selectedHobby.highlights.length > 0 && (
                              <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-3xl border border-slate-200 dark:border-slate-800">
                                <h3 className="font-black text-slate-700 dark:text-slate-300 text-sm uppercase tracking-widest mb-4 font-sans">Highlights</h3>
                                <ul className="space-y-4">
                                  {selectedHobby.highlights.map((h) => (
                                    <li key={h} className="flex gap-4 items-center">
                                      <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
                                        <Star className="w-4 h-4 text-amber-500" aria-hidden="true" />
                                      </div>
                                      <p className="text-sm text-slate-700 dark:text-slate-300 font-medium leading-snug">{h}</p>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {selectedHobby.funFact && (
                              <div className="p-6 rounded-3xl bg-indigo-500/5 border border-indigo-500/20">
                                <h3 className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-black text-sm uppercase tracking-widest mb-2 font-sans">
                                  <Lightbulb className="w-4 h-4" aria-hidden="true" />
                                  Fun fact
                                </h3>
                                <p className="text-indigo-800 dark:text-indigo-200 italic">"{selectedHobby.funFact}"</p>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {selectedHobby.media.length > 0 && (
                    <section>
                      <div className="flex items-center gap-2 mb-4 text-indigo-700 dark:text-indigo-300">
                        <Camera className="w-5 h-5" aria-hidden="true" />
                        <h3 className="text-sm font-black uppercase tracking-widest font-sans">Photos and videos</h3>
                      </div>
                      {/* Columns keep each photo at its own shape: no cropping, no empty bars. */}
                      <ul role="list" className="columns-1 sm:columns-2 lg:columns-3 gap-4">
                        {selectedHobby.media.map((m) => (
                          <li
                            key={m.src}
                            className="mb-4 break-inside-avoid rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg"
                          >
                            {m.type === 'image' ? (
                              <img
                                src={m.src}
                                className="block w-full h-auto"
                                alt={m.caption ? `${m.alt}: ${m.caption}` : m.alt}
                                loading="lazy"
                                draggable="false"
                                onError={(e) => {
                                  // Hide a missing file instead of showing a stock photo.
                                  (e.currentTarget.parentElement as HTMLElement).style.display = 'none';
                                }}
                              />
                            ) : (
                              <video
                                src={m.src}
                                controls
                                controlsList="nodownload noremoteplayback"
                                preload="metadata"
                                playsInline
                                aria-label={m.caption ? `${m.alt}: ${m.caption}` : m.alt}
                                className="block w-full h-auto max-h-[75vh] bg-black"
                              >
                                Your browser does not support the video tag.
                              </video>
                            )}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </PageTransition>
  );
};

export default Hobbies;
