'use client';

import { features } from 'process';
import React from 'react';

interface PortfolioMidSecProps {
  title?: string;
  subtitle?: string;
  description?: string;
}

const PortfolioMidSecFeatures = [
    {
      title: 'Creative Ideas',
      image: '/light.png',
      description: 'At Webnexter, we excel in innovative, out-of-the-box solutions. Our creative thinking drives unique, impactful web development and design, ensuring your brand stands out.',
    },
    {
      title: '100% responsive',
      image: '/devices.png',
      description: 'WebnexterOfficial ensures your website looks and works perfectly on all devices. Our responsive design guarantees a seamless user experience on desktops, tablets, and smartphones.',
    },
    {
      title: 'Online Business',
      image: '/online-business.png',
      description: 'Webnexter specializes in empowering your online business with cutting-edge web development and design solutions. We help you establish a strong digital presence, driving growth and success in the competitive online marketplace.',
    },
  ];

const PortfolioMidSec: React.FC<PortfolioMidSecProps> = ({
  title = "Our vision & values.",
  subtitle = "What we Offer",
}) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    
    <section ref={sectionRef} className="relative py-24 md:py-28 bg-background overflow-hidden">
      <div className="absolute top-1/4 left-0 w-[30rem] h-[30rem] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-14">
          <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-primary mb-3">Vision & Values</span>
          <h2 className={`text-4xl md:text-5xl font-bold text-text-primary transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            {title}
          </h2>
          <div className="mt-6 flex justify-center">
            <div className="h-1 w-20 rounded-full bg-gradient-to-r from-primary to-accent" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PortfolioMidSecFeatures.map((item, index) => (
            <div
              key={index}
              className={`group flex flex-col items-center text-center p-8 rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition-all duration-700 hover:-translate-y-2 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="mb-6 p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-white/10 group-hover:scale-110 transition-transform duration-500">
                <img src={item.image} alt={item.title} className="w-12 h-12 object-contain" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-3">{item.title}</h3>
              <p className="text-text-secondary leading-relaxed text-[15px]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
  );
};

export default PortfolioMidSec; 