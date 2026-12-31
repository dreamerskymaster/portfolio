import React from 'react';
import { Layers, type LucideIcon } from 'lucide-react';
import { TiltImage } from '../TiltWrapper';

interface ProjectCoverProps {
  /** Cover image (a project's images[0]); the designed panel is used without one. */
  image?: string;
  /** Icon for the panel, e.g. the project's group. */
  icon?: LucideIcon;
  /** Short label under the icon, e.g. the group name. */
  label?: string;
  className?: string;
}

/**
 * Cover for a project card. With an image: a 16:9 picture. Without one: a
 * compact tinted band with an icon and label in the theme colours, not a
 * picture-sized empty box (give it `flex-1` in a flex column and it stretches
 * to match a taller neighbour). Decorative either way: the card's title sits
 * right below, so the image has empty alt text.
 */
const ProjectCover: React.FC<ProjectCoverProps> = ({ image, icon: Icon = Layers, label, className = '' }) => (
  <div className={`relative overflow-hidden bg-muted ${image ? 'aspect-video' : 'min-h-[7rem]'} ${className}`}>
    {image ? (
      <TiltImage src={image} alt="" className="transition-transform duration-700" />
    ) : (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary/20 via-card to-accent-1/20" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage: 'radial-gradient(color-mix(in srgb, var(--muted-foreground) 35%, transparent) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <span className="relative w-12 h-12 rounded-2xl bg-card/90 border border-border shadow-sm flex items-center justify-center text-primary">
          <Icon className="w-6 h-6" />
        </span>
        {label && (
          <span className="relative text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
        )}
      </div>
    )}
  </div>
);

export default ProjectCover;
