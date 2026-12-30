import React from 'react';

interface Feature {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

interface ServiceFeaturesProps {
  features?: Feature[];
  title?: string;
  subtitle?: string;
}

const defaultFeatures: Feature[] = [
  {
    title: "Creative Ideas",
    description: "At Webnexter, we excel in innovative, out-of-the-box solutions. Our creative thinking drives unique, impactful web development and design.",
  },
  {
    title: "100% Responsive",
    description: "We ensure your website looks and works perfectly on all devices. Our responsive design guarantees a seamless user experience.",
  },
  {
    title: "Online Business",
    description: "We help you establish a strong digital presence, driving growth and success in the competitive online marketplace.",
  },
];

const ServiceFeatures: React.FC<ServiceFeaturesProps> = ({
  features = defaultFeatures,
  title = "Vision & Values",
  subtitle = "What We're Good At"
}) => {
  return (
    <section className="relative py-24 md:py-28 bg-gradient-to-b from-secondary/5 via-secondary/10 to-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-accent mb-3 animate-fade-in-down">
            {subtitle}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary animate-fade-in-down" style={{ animationDelay: '0.1s' }}>
            {title}
          </h2>
          <div className="mt-6 flex justify-center animate-fade-in-down" style={{ animationDelay: '0.2s' }}>
            <div className="h-1 w-20 rounded-full bg-gradient-to-r from-accent to-cyan" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-8 text-center transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10"
            >
              {feature.icon && (
                <div className="text-primary text-4xl mb-5 inline-flex p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-white/10 group-hover:scale-110 transition-transform duration-500">
                  {feature.icon}
                </div>
              )}
              <h3 className="text-xl font-bold text-text-primary mb-3">{feature.title}</h3>
              <p className="text-text-secondary leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceFeatures;
