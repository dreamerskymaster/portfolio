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
 * 16:9 cover for a project card. With an image it shows the image; without
 * one it shows a tinted panel with an icon and label, in the theme colours,
 * so a card never opens on an empty dark box. Decorative either way: the
 * card's title sits right below, so the image has empty alt text.
 */
const ProjectCover: React.FC<ProjectCoverProps> = ({ image, icon: Icon = Layers, label, className = '' }) => (
  <div className={`relative aspect-video overflow-hidden bg-muted ${className}`}>
    {image ? (
      <TiltImage src={image} alt="" className="transition-transform duration-700" />
    ) : (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-primary/15 via-card to-accent-1/15" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage: 'radial-gradient(color-mix(in srgb, var(--muted-foreground) 35%, transparent) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <span className="relative w-14 h-14 rounded-2xl bg-card/90 border border-border shadow-sm flex items-center justify-center text-primary">
          <Icon className="w-7 h-7" />
        </span>
        {label && (
          <span className="relative text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
        )}
      </div>
    )}
  </div>
);

export default ProjectCover;
