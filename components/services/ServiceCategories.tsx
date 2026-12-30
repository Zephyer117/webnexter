'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { client, servicesQuery, featuredProjectsQuery, getImageUrl } from '@/lib/sanity';
import { PortableText, PortableTextReactComponents } from '@portabletext/react';
import { ArrowRight } from 'lucide-react';


interface Service {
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
  };
  features: Array<{
    title: string;
    description?: string;
  }>;
  order: number;
  isFeatured: boolean;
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

export default function serviceCategory() {
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [servicesData, projectsData] = await Promise.all([
          client.fetch(servicesQuery),
          client.fetch(featuredProjectsQuery),
        ]);
        setServices(servicesData || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

return (
  <section className="relative py-24 md:py-28 bg-background overflow-hidden">
  <div className="absolute top-1/3 right-0 w-[30rem] h-[30rem] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
    <div className="text-center mb-16">
      <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-primary mb-3 animate-fade-in-down">
        Build Your Business.
      </span>
      <h2 className="text-4xl md:text-5xl font-extrabold text-text-primary tracking-tight animate-fade-in-down" style={{ animationDelay: '0.1s' }}>
        Our Services
      </h2>
      <div className="mt-6 flex justify-center animate-fade-in-down" style={{ animationDelay: '0.2s' }}>
        <div className="h-1 w-20 rounded-full bg-gradient-to-r from-primary to-accent" />
      </div>
      <p className="text-lg text-text-secondary text-center mt-8 max-w-3xl mx-auto animate-fade-in-down" style={{ animationDelay: '0.3s' }}>
        We offer a range of services to help bring your digital vision to life
      </p>
    </div>
    {isLoading ? (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 stagger-children">
        {services.map((service, index) => (
          <Link
            key={service._id}
            href={`/services/${service.slug.current}`}
            className="group relative flex h-full flex-col rounded-3xl overflow-hidden border border-white/15 bg-white/[0.1] backdrop-blur-lg shadow-[0_24px_60px_-24px_rgba(2,6,23,0.9),inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-[0_30px_70px_-20px_rgba(59,130,246,0.45),inset_0_1px_0_rgba(255,255,255,0.16)]"
          >
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
            <div className="relative h-56 bg-secondary-dark/60 overflow-hidden">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/10 to-transparent z-10" />
              {service.mainImage ? (
                <img
                  src={getImageUrl(service.mainImage) || undefined}
                  alt={service.mainImage.alt || service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-text-light">
                  Service Image
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/20 to-transparent" />

              {/* Index badge */}
              <span className="absolute top-4 left-4 rounded-full border border-white/15 bg-black/30 backdrop-blur-md px-3.5 py-1.5 text-xs font-bold tracking-widest text-white/90">
                {String(index + 1).padStart(2, '0')}
              </span>

              {/* Hover CTA on image */}
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-primary/90 backdrop-blur-md px-4 py-1.5 text-sm font-semibold text-white translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                Explore
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold mb-3 text-text-primary group-hover:text-primary transition-colors duration-300">{service.title}</h3>
              <div className="text-text-secondary mb-6">
                <PortableText
                  value={(service.description || []).slice(0, 2)}
                  components={portableTextComponents}
                />
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-white/10">
                <span className="inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all duration-300">
                  Learn More
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                {service.features && service.features.length > 0 && (
                  <span className="text-xs font-medium text-text-light">
                    {service.features.length}+ features
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    )}
  </div>
</section>

)

}