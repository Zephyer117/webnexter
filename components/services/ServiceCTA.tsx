import React from 'react';
import Link from 'next/link';

interface ServiceCTAProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
}

const ServiceCTA: React.FC<ServiceCTAProps> = ({
  title = "Let's Talk",
  description = "Got a question or want to discuss your project? We'd love to hear from you! Drop us a message to say hi, and our friendly team will get back to you soon.",
  buttonText = "Start your project",
  buttonLink = "/contact"
}) => {
  return (
    <section className="relative py-24 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-transparent" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6 animate-fade-in-down">{title}</h2>
        <div className="mb-8 flex justify-center animate-fade-in-down" style={{ animationDelay: '0.1s' }}>
          <div className="h-1 w-20 rounded-full bg-gradient-to-r from-primary to-accent" />
        </div>
        <p className="text-lg md:text-xl text-text-secondary mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-down" style={{ animationDelay: '0.2s' }}>
          {description}
        </p>
        <Link
          href={buttonLink}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent text-white font-semibold px-8 py-4 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300 animate-fade-in-down"
          style={{ animationDelay: '0.3s' }}
        >
          {buttonText}
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </Link>
      </div>
    </section>
  );
};

export default ServiceCTA;
