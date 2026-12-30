'use client';

import Link from 'next/link';
import React from 'react';

interface PortfolioHeroProps {
  title?: string;
  subtitle?: string;
  description?: string;
}

const technologies = [
  { name: 'React', icon: '/React.png' },
  { name: 'Next.js', icon: '/NextJs.png' },
  { name: 'Tailwind CSS', icon: '/TailwincCss.png' },
  { name: 'Node.js', icon: '/NodeJs.png' },
  { name: 'Vercel', icon: '/vercel.png' },
  { name: 'Framer', icon: '/framer.png' },
]

const PortfolioHero: React.FC<PortfolioHeroProps> = ({
  title = "Our Work Speaks for Itself",
  subtitle = "Featured Work",
  description = "Welcome to our Portfolio — a showcase of our passion, creativity, and expertise. Here, you'll find a collection of projects that highlight our commitment to delivering outstanding results across web development, branding, digital marketing, and design.",
}) => {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[50rem] h-[24rem] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-primary mb-4 animate-fade-in-down">
          {subtitle}
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-text-primary tracking-tight leading-tight animate-fade-in-down" style={{ animationDelay: '0.1s' }}>
          {title}
        </h1>
        <div className="mt-6 flex justify-center animate-fade-in-down" style={{ animationDelay: '0.2s' }}>
          <div className="h-1 w-24 rounded-full bg-gradient-to-r from-primary via-accent to-cyan" />
        </div>
        <p className="mt-8 text-lg md:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed animate-fade-in-down" style={{ animationDelay: '0.3s' }}>
          {description}
        </p>
        <div className="mt-10 animate-fade-in-down" style={{ animationDelay: '0.4s' }}>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent text-white font-semibold px-8 py-4 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300"
          >
            View All Services
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Technology strip */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 md:mt-20">
        <p className="text-sm font-semibold tracking-[0.2em] uppercase text-text-light text-center mb-8 animate-fade-in-down" style={{ animationDelay: '0.5s' }}>
          Technology We Use
        </p>
        <div className="flex flex-wrap gap-4 justify-center items-center animate-fade-in-down" style={{ animationDelay: '0.6s' }}>
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="group flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md px-5 py-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-white/[0.08]"
            >
              <img src={tech.icon} alt={tech.name} className="w-6 h-6 object-contain" />
              <span className="text-sm font-medium text-text-secondary group-hover:text-text-primary transition-colors">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioHero;
