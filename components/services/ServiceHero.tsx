import Link from 'next/link';
import React from 'react';

interface ServiceHeroProps {
  title?: string;
  subtitle?: string;
  description?: string;
}

const ServiceHero: React.FC<ServiceHeroProps> = ({
  title = "What We Offer",
  subtitle = "Our Services",
  description = "Ready to receive our service just start a simple project with us and WebNexter will handle the rest for you. Look at our projects which our team has already accomplished."
}) => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[50rem] h-[24rem] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-primary mb-4 animate-fade-in-down">
          {subtitle}
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-text-primary tracking-tight animate-fade-in-down" style={{ animationDelay: '0.1s' }}>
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
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent text-white font-semibold px-8 py-4 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300"
          >
            View All Projects
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServiceHero;
