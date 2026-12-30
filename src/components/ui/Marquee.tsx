import React from 'react';
import { motion } from 'framer-motion';

interface MarqueeProps {
    images: string[];
    speed?: number;
    className?: string;
    onImageClick?: (index: number) => void;
}

const Marquee: React.FC<MarqueeProps> = ({
    images,
    speed = 20,
    className = "",
    onImageClick
}) => {
    return (
        <div className={`relative flex overflow-hidden group ${className}`}>
            {/* Gradient masks for smooth fade effect at edges */}
            <div className="absolute top-0 bottom-0 left-0 w-32 z-10 bg-gradient-to-r from-background to-transparent pointer-events-none" />
            <div className="absolute top-0 bottom-0 right-0 w-32 z-10 bg-gradient-to-l from-background to-transparent pointer-events-none" />

            <div
                className="flex gap-6 py-4 flex-nowrap animate-marquee pause-on-hover"
                style={{
                    width: "fit-content",
                    animationDuration: `${speed}s`
                }}
            >
                {/* We duplicate the images to create the infinite loop effect */
                    [...images, ...images].map((src, index) => {
                        // The second copy only exists for the visual loop: hide it
                        // from screen readers and the tab order.
                        const isDuplicate = index >= images.length;
                        const n = (index % images.length) + 1;
                        return (
                            <button
                                type="button"
                                key={index}
                                className="relative flex-shrink-0 w-80 h-48 rounded-2xl overflow-hidden cursor-pointer border border-border/50 hover:border-primary/50 transition-colors p-0"
                                onClick={() => onImageClick?.(index % images.length)}
                                aria-hidden={isDuplicate || undefined}
                                tabIndex={isDuplicate ? -1 : undefined}
                                aria-label={isDuplicate ? undefined : `Photo ${n} of ${images.length}`}
                            >
                                <img
                                    src={src}
                                    alt={isDuplicate ? '' : `Project photo ${n}`}
                                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                                    loading="lazy"
                                    decoding="async"
                                    width={320}
                                    height={192}
                                />
                            </button>
                        );
                    })}
            </div>
        </div>
    );
};

export default Marquee;
