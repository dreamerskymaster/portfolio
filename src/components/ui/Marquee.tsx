import React, { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';

interface MarqueeProps {
    images: string[];
    /** Alt text per image. Defaults to "Photo n of N". */
    alts?: string[];
    /** Accessible name for the whole strip. */
    label?: string;
    /** Seconds for one full loop. */
    speed?: number;
    className?: string;
    onImageClick?: (index: number, trigger: HTMLElement) => void;
}

const EDGE_FADE = 'linear-gradient(to right, transparent, #000 48px, #000 calc(100% - 48px), transparent)';

/**
 * Auto-scrolling photo strip.
 *
 * Content that keeps moving for more than five seconds needs a way to stop it
 * (WCAG 2.2.2), so the strip has a Pause button, and it also stops while the
 * pointer is over it or keyboard focus is inside it. When the visitor asks for
 * reduced motion it does not move at all and becomes a row scrolled by hand,
 * so every photo stays reachable.
 */
const Marquee: React.FC<MarqueeProps> = ({
    images,
    alts,
    label = 'Photos',
    speed = 20,
    className = '',
    onImageClick,
}) => {
    const reduceMotion = useReducedMotion();
    const [paused, setPaused] = useState(false);
    const [focusInside, setFocusInside] = useState(false);

    if (images.length === 0) return null;

    const altFor = (i: number) => alts?.[i] || `Photo ${i + 1} of ${images.length}`;

    const tile = (src: string, i: number, duplicate: boolean, spacing: string) => (
        <button
            type="button"
            key={`${duplicate ? 'copy' : 'main'}-${i}`}
            className={`relative flex-shrink-0 w-64 h-40 sm:w-80 sm:h-48 rounded-2xl overflow-hidden cursor-pointer border border-border hover:border-primary/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors p-0 ${spacing}`}
            onClick={(e) => onImageClick?.(i, e.currentTarget)}
            aria-hidden={duplicate || undefined}
            tabIndex={duplicate ? -1 : undefined}
            aria-label={duplicate ? undefined : `Open ${altFor(i)}`}
        >
            <img
                src={src}
                alt={duplicate ? '' : altFor(i)}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                loading="lazy"
                decoding="async"
                width={320}
                height={192}
            />
        </button>
    );

    if (reduceMotion) {
        return (
            <div
                role="group"
                aria-label={label}
                className={`flex gap-6 overflow-x-auto snap-x pb-4 ${className}`}
            >
                {images.map((src, i) => tile(src, i, false, 'snap-start'))}
            </div>
        );
    }

    const stopped = paused || focusInside;

    return (
        <div role="group" aria-label={label} className={`relative ${className}`}>
            <div className="flex justify-end mb-2">
                <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:border-primary/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors"
                >
                    {paused ? <Play className="w-4 h-4" aria-hidden="true" /> : <Pause className="w-4 h-4" aria-hidden="true" />}
                    {paused ? 'Play photos' : 'Pause photos'}
                </button>
            </div>

            {/* Edge fades are a mask on the strip itself, so they blend into
                whatever is behind it (card or page, light or dark). */}
            <div
                className="relative flex overflow-hidden"
                style={{ WebkitMaskImage: EDGE_FADE, maskImage: EDGE_FADE }}
                onFocus={() => setFocusInside(true)}
                onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocusInside(false);
                }}
            >

                {/* Two copies make the loop seamless. Spacing is a right margin on
                    every tile (not flex gap) so that -50% lands exactly on the
                    start of the second copy. The second copy is hidden from screen
                    readers and the tab order. */}
                <div
                    className="flex py-4 flex-nowrap animate-marquee pause-on-hover"
                    style={{
                        width: 'fit-content',
                        animationDuration: `${speed}s`,
                        animationPlayState: stopped ? 'paused' : undefined,
                    }}
                >
                    {images.map((src, i) => tile(src, i, false, 'mr-6'))}
                    {images.map((src, i) => tile(src, i, true, 'mr-6'))}
                </div>
            </div>
        </div>
    );
};

export default Marquee;
