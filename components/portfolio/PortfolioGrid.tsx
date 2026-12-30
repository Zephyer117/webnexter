'use client';

import React from 'react';
import Link from 'next/link';
import { PortableText, PortableTextReactComponents } from '@portabletext/react';
import VideoPlayer from '@/app/components/VideoPlayer';
import { getImageUrl } from '@/lib/sanity';

interface Project {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  description: any;
  mainImage: {
    asset: {
      _ref: string;
      _type: string;
    };
    alt?: string;
    caption?: string;
  };
  technologies: string[];
  service?: {
    _id: string;
    title: string;
    slug: {
      current: string;
    };
  };
  client?: string;
  video?: {
    asset: {
      _ref: string;
      _type: string;
    };
    title?: string;
    description?: string;
    thumbnail?: {
      asset: {
        _ref: string;
        _type: string;
      };
      alt?: string;
    };
  };
}

interface PortfolioGridProps {
  projects: Project[];
}

const portableTextComponents: Partial<PortableTextReactComponents> = {
  block: {
    normal: ({ children }) => (
      <p className="mb-4 text-text-secondary">{children}</p>
    ),
    h2: ({ children }) => (
      <h2 className="text-2xl font-bold mb-4 text-text-primary">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl font-bold mb-3 text-text-primary">{children}</h3>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc list-inside mb-4 text-text-secondary">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal list-inside mb-4 text-text-secondary">{children}</ol>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-bold">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
  },
};

const PortfolioGrid: React.FC<PortfolioGridProps> = ({ projects }) => {
  if (!projects || projects.length === 0) {
    return (
      <div className="text-center py-12">

        <h2 className="text-2xl font-bold mb-4 text-text-primary">No Projects Found</h2>
        <p className="text-text-secondary mb-8">No projects found. Please check back later.</p>
        <Link
          href="/portfolio"
          className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors font-medium"
        >
          View All Projects
        </Link>
      </div>
    );
  }

  return (
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
      {projects.map((project) => (
        <div key={project._id} className="group relative flex h-full flex-col rounded-3xl overflow-hidden border border-white/15 bg-white/[0.1] backdrop-blur-lg shadow-[0_24px_60px_-24px_rgba(2,6,23,0.9),inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-[0_30px_70px_-20px_rgba(59,130,246,0.45),inset_0_1px_0_rgba(255,255,255,0.16)]">
          <Link href={`/portfolio/${project.slug.current}`} className="flex h-full flex-col">
            <div className="relative aspect-video overflow-hidden bg-secondary-dark/60">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/10 to-transparent z-10" />
              {project.video ? (
                <VideoPlayer video={project.video} />
              ) : (
                <img
                  src={getImageUrl(project.mainImage) || undefined}
                  alt={project.mainImage.alt || project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              {/* Category badge */}
              <span className="absolute top-4 left-4 rounded-full border border-white/15 bg-black/30 backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white/90">
                {project.service?.title || 'Project'}
              </span>
              <span className="absolute bottom-4 right-4 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 inline-flex items-center gap-1.5 rounded-full bg-primary/90 backdrop-blur-md px-4 py-1.5 text-sm font-semibold text-white">
                View Project
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </span>
            </div>
            <div className="p-7 flex-1 flex flex-col">
              <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-primary transition-colors duration-300">{project.title}</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies && project.technologies.slice(0, 3).map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary/10 border border-primary/20 text-primary text-xs font-semibold rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="text-text-secondary text-sm line-clamp-3 flex-1">
                <PortableText value={(project.description || []).slice(0, 2)} components={portableTextComponents} />
              </div>
              {project.client && (
                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-text-light">Client</span>
                  <span className="text-sm font-semibold text-text-primary">{project.client}</span>
                </div>
              )}
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default PortfolioGrid; 