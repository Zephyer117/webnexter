'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { client, servicesQuery, featuredProjectsQuery, getImageUrl } from '@/lib/sanity';
import { PortableText, PortableTextReactComponents } from '@portabletext/react';
import { FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { FaFacebook } from 'react-icons/fa';
import { FaInstagram } from 'react-icons/fa';
import { FaTwitter } from 'react-icons/fa';
import VideoPlayer from './components/VideoPlayer';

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
  service: {
    _id: string;
    title: string;
    slug: {
      current: string;
    };
  };
  technologies: string[];
  featured: boolean;
  client?: string;
  projectUrl?: string;
  completionDate?: string;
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

export default function Home() {
  const [services, setServices] = useState<Service[]>([]);
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);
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
        setFeaturedProjects(projectsData || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100');
          if (entry.target.hasAttribute('data-testimonial-card')) {
            entry.target.classList.add('translate-y-0');
          }
        }
      });
    }, {
      threshold: 0.1
    });

    // Observe testimonial elements
    const testimonialTitle = document.querySelector('[data-testimonial-title]');
    const testimonialCards = document.querySelectorAll('[data-testimonial-card]');
    
    if (testimonialTitle) observer.observe(testimonialTitle);
    testimonialCards.forEach(card => observer.observe(card));

    return () => {
      if (testimonialTitle) observer.unobserve(testimonialTitle);
      testimonialCards.forEach(card => observer.unobserve(card));
    };
  }, []);

  const testimonials = [
    {
      name: 'John Smith',
      position: 'CEO, Tech Solutions',
      content: 'Working with this team was an absolute pleasure. They delivered our project on time and exceeded our expectations in terms of quality and functionality.',
      image: '/testimonial1.jpg',
      rating: 5,
    },
    {
      name: 'Sarah Johnson',
      position: 'Marketing Director',
      content: 'The website they designed for us has significantly improved our online presence and conversion rates. Their attention to detail and user experience focus is impressive.',
      image: '/testimonial2.jpg',
      rating: 5,
    },
    {
      name: 'Michael Brown',
      position: 'Founder, Startup Inc.',
      content: 'They transformed our outdated website into a modern, responsive platform that our customers love. Their expertise and professionalism made the process smooth and efficient.',
      image: '/testimonial3.jpg',
      rating: 5,
    },
  ];

  const stats = [
    { label: 'Years of Experience', value: '5+' },
    { label: 'Projects Completed', value: '50+' },
    { label: 'Happy Clients', value: '30+' },
    { label: 'Awards Won', value: '10+' },
  ];

  const socialmedia = [
    {
      name: 'Facebook',
      icon: <FaFacebook />,
      url: 'https://www.facebook.com/WebNexterofficial1/',
    },
    {
      name: 'Instagram',
      icon: <FaInstagram />,
      url: 'https://www.instagram.com/web_nexter/',
    },
    {
      name: 'Twitter',  
      icon: <FaTwitter />,
      url: 'https://www.twitter.com/webnexter',
    },
    {
      name: 'Whatsapp',
      icon: <FaWhatsapp />,
      url: 'https://wa.me/+8801575817745',
    },
  ];

  const heroinfo = [
    {
      title: 'Creative Thinking',
      image: '/light.png',
      description: 'At Webnexter, we excel in innovative, out-of-the-box solutions. Our creative thinking drives unique, impactful web development and design, ensuring your brand stands out.',
    },
    {
      title: 'Sales Strategy',
      image: '/price.png',
      description: 'Our sales strategy at Webnexter focuses on understanding client needs, delivering tailored solutions, and building long-term relationships. We aim to boost your ROI with targeted, effective strategies.',
    },
    {
      title: 'Problem solving',
      image: '/chat.png',
      description: 'Webnexter excels in problem-solving, tackling challenges with innovative solutions to ensure seamless web development and design experiences. We turn obstacles into opportunities for your brand.',
    },
  ];

  const heroinfoFeatures = [
    {
      title: 'Approval',
      image: '/approval.png',
      description: 'At Webnexter, client satisfaction is our top priority. We ensure every step of our process meets your approval, from initial concepts to final delivery. Your feedback drives our continuous improvement and guarantees a result that exceeds your expectations.',
    },
    {
      title: 'For All Devices',
      image: '/devices.png',
      description: 'WebnexterOfficial ensures your website looks and works perfectly on all devices. Our responsive design guarantees a seamless user experience on desktops, tablets, and smartphones.',
    },
    {
      title: 'Online Business',
      image: '/online-business.png',
      description: 'Webnexter specializes in empowering your online business with cutting-edge web development and design solutions. We help you establish a strong digital presence, driving growth and success in the competitive online marketplace.',
    },
  ];


  return (
    <main className="min-h-screen">
<section className="relative pt-36 pb-32 md:pt-44 md:pb-40 overflow-hidden">
  {/* Gradient Background Layers */}
  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-background z-0" />
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent opacity-40 z-0" />

  {/* Floating Decorative Blobs */}
  <div className="absolute top-1/4 left-1/3 w-[28rem] h-[28rem] bg-primary/20 rounded-full blur-3xl animate-pulse-slow rotate-[40deg] scale-110 z-0" />
  <div className="absolute bottom-1/4 right-1/4 w-[26rem] h-[26rem] bg-secondary/20 rounded-full blur-3xl animate-pulse-slow -rotate-[50deg] scale-110 z-0" />
  <div className="absolute top-1/2 right-1/3 w-36 h-36 bg-accent/20 rounded-full blur-2xl animate-pulse z-0" />
  <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl animate-float z-0" />
  <div className="absolute bottom-0 left-0 w-24 h-24 bg-secondary/10 rounded-full blur-2xl animate-float-delayed z-0" />

  {/* Container */}
  <div className="container mx-auto px-6 relative z-10">
    <div className="max-w-4xl text-center mx-auto">
      {/* Animated Title */}

      <h1 className="text-5xl md:text-7xl font-extrabold text-text-primary tracking-tight leading-tight flex justify-center flex-wrap gap-1 animate-fade-in-down">
        {"Webnexter".split("").map((letter, index) => (
          <span
            key={index}
            className="inline-block animate-fade-up"
            style={{ animationDelay: `${index * 0.05 + 0.2}s` }}
          >
            {letter}
          </span>
        ))}
      </h1>
      
      <div className='animate-slide-top duration-1000'>
      {/* Subtitle */}
      <p className="text-xl md:text-2xl text-text-secondary mt-6 mb-4">
        Crafting Digital Experiences from sleek logos to interactive platforms.
      </p>

      {/* Description */}
      <p className="text-base md:text-lg text-text-secondary/90 mb-10 max-w-3xl mx-auto leading-relaxed">
        At Webnexter, we specialize in branding, animations, UI/UX, and full-stack web development. Whether you're a startup or an enterprise, we bring ideas to life with creativity, performance, and style.
      </p>

 
      </div>
     {/* CTA + Social */}
     <div className="flex flex-col sm:flex-row sm:items-center justify-center gap-6 animate-slide-left">
        <Link
          href="contact"
          className="inline-block bg-gradient-to-r from-primary to-secondary 
          text-white font-semibold px-8 py-4 rounded-full shadow-lg 
          hover:scale-105 transition-transform duration-300"
        >
          Let's Build Together 🚀
        </Link>

        <div className="flex gap-4 justify-center items-center">
          {socialmedia.map((item, index) => (
            <Link
              key={index}
              href={item.url}
              className="group relative overflow-hidden backdrop-blur-md bg-white/10 border border-white/20 p-3 rounded-xl text-2xl text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:scale-110"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />
              <span className="relative z-10">{item.icon}</span>
            </Link>
          ))}
          </div>
        </div>
    </div>
  </div>



  </section>


      {/* Stats Section */}
      <section className="relative py-20 overflow-hidden">
  {/* Background Gradient */}
  <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-secondary/10" />

  {/* Accent Lines */}
  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent rotate-[2deg]" />
  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-secondary/30 to-transparent -rotate-[2deg]" />

  {/* Floating Glow Elements */}
  <div className="absolute top-1/2 -left-16 w-32 h-32 bg-primary/10 rounded-full blur-2xl animate-float" />
  <div className="absolute bottom-1/2 -right-16 w-32 h-32 bg-secondary/10 rounded-full blur-2xl animate-float-delayed" />
  <div className="absolute top-1/4 right-1/4 w-20 h-20 bg-accent/10 rounded-full blur-xl animate-pulse" />
  <div className="absolute bottom-1/4 left-1/4 w-20 h-20 bg-accent/10 rounded-full blur-xl animate-pulse" />

  {/* Stats Content */}
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-slide-bottom">
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="group text-center p-8 rounded-2xl border border-white/10 
          bg-gradient-to-br from-white/5 via-white/10 to-white/5 
          shadow-md backdrop-blur-sm relative overflow-hidden transition-all duration-300 
          hover:scale-105 hover:shadow-2xl hover:border-primary/20 cursor-pointer"
        >
          {/* Gradient Glow Overlay on Hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 
          opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md rounded-2xl pointer-events-none" />

          {/* Light Glow Shimmer */}
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-10 
          transition-opacity duration-300 rounded-2xl blur-sm pointer-events-none" />

          <div className="relative z-10">
            <div className="text-4xl font-extrabold text-primary group-hover:text-secondary transition-colors duration-300">
              {stat.value}
            </div>
            <div className="text-text-secondary group-hover:text-text-primary transition-colors duration-300">
              {stat.label}
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      

      {/* We love what we do Section */}
      <section className="py-24 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-primary mb-3">What We Do</span>
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary">We love what we do.</h2>
            <div className="mt-5 flex justify-center">
              <div className="h-1 w-20 rounded-full bg-gradient-to-r from-primary to-accent" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
            {heroinfo.map((item, index) => (
              <div
                key={index}
                className="group flex flex-col items-center text-center p-8 rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10"
              >
                <div className="mb-6 p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-white/10 group-hover:scale-110 transition-transform duration-500">
                  <img src={item.image} alt={item.title} className="w-12 h-12 object-contain" />
                </div>
                <h3 className="text-2xl font-bold text-text-primary mb-3">{item.title}</h3>
                <p className="text-text-secondary leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* heroinfoFeatures Section */}
      <section className="py-24 md:py-28 bg-gradient-to-b from-background via-secondary/10 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-accent mb-3">Why Us</span>
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary">
              Why we stand out among the crowd.
            </h2>
            <div className="mt-5 flex justify-center">
              <div className="h-1 w-20 rounded-full bg-gradient-to-r from-accent to-cyan" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
            {heroinfoFeatures.map((item, index) => (
              <div
                key={index}
                className="group flex flex-col items-center text-center p-8 rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/10"
              >
                <div className="mb-6 p-4 rounded-2xl bg-gradient-to-br from-accent/20 to-cyan/20 border border-white/10 group-hover:scale-110 transition-transform duration-500">
                  <img src={item.image} alt={item.title} className="w-12 h-12 object-contain" />
                </div>
                <h3 className="text-2xl font-bold text-text-primary mb-3">{item.title}</h3>
                <p className="text-text-secondary leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className='text-4xl font-bold text-center animate-slide-down mb-2'>
            Build Your Business.            
          </h2>
          <h1 className="text-4xl md:text-7xl font-extrabold text-text-primary 
          tracking-tight leading-tight 
          flex justify-center flex-wrap gap-1 animate-fade-in-down mb-2">
        {"Our  Services".split("").map((letter, index) => (
          <span
            key={index}
            className="inline-block animate-pulse"
            style={{ animationDelay: `${index * 0.05 + 0.2}s` }}
          >
            {letter}
          </span>
        ))}
      </h1>
          <p className="text-xl text-text-secondary text-center 
          mb-12 max-w-3xl mx-auto animate-slide-down">
            We offer a range of services to help bring your digital vision to life
          </p>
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
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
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
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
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
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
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

      {/* Featured Projects Section */}
      <section className="relative py-24 md:py-28 bg-background overflow-hidden">
        <div className="absolute top-1/4 right-0 w-[30rem] h-[30rem] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-14">
            <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-accent mb-3 animate-fade-in-down">Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary animate-fade-in-down" style={{ animationDelay: '0.1s' }}>Creative Solutions.</h2>
            <div className="mt-6 flex justify-center animate-fade-in-down" style={{ animationDelay: '0.2s' }}>
              <div className="h-1 w-20 rounded-full bg-gradient-to-r from-accent to-cyan" />
            </div>
            <p className="text-lg text-text-secondary mt-8 max-w-2xl mx-auto leading-relaxed animate-fade-in-down" style={{ animationDelay: '0.3s' }}>
              Look at our previous work and projects which our team has already accomplished.
            </p>
          </div>
          {isLoading ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
              {featuredProjects.map((project, index) => {
                const isLead = index === 0;
                return (
                <Link
                  key={project._id}
                  href={`/portfolio/${project.slug.current}`}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/15 bg-white/[0.1] backdrop-blur-lg shadow-[0_24px_60px_-24px_rgba(2,6,23,0.9),inset_0_1px_0_rgba(255,255,255,0.15)] transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-[0_30px_70px_-20px_rgba(59,130,246,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] ${isLead ? 'md:col-span-2 md:flex-row' : ''}`}
                >
                  <div className={`relative aspect-video overflow-hidden bg-secondary-dark/60 ${isLead ? 'md:aspect-auto md:min-h-[320px] md:flex-1' : ''}`}>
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
                  <div className={`flex-1 flex flex-col p-7 ${isLead ? 'md:w-[42%] md:p-10' : ''}`}>
                    {isLead && (
                      <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
                        <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                        Featured Project
                      </span>
                    )}
                    <h3 className={`font-bold text-text-primary group-hover:text-primary transition-colors duration-300 ${isLead ? 'text-2xl md:text-3xl mb-3' : 'text-xl mb-2'}`}>{project.title}</h3>
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.slice(0, isLead ? 5 : 3).map((technology, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-primary/10 border border-primary/20 text-primary text-xs font-semibold rounded-full"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className={`text-text-secondary line-clamp-3 flex-1 ${isLead ? 'text-base md:text-lg' : 'text-sm'}`}>
                      <PortableText
                        value={(project.description || []).slice(0, 2)}
                        components={portableTextComponents}
                      />
                    </div>
                    {project.client && (
                      <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                        <span className="text-xs font-medium uppercase tracking-wider text-text-light">Client</span>
                        <span className="text-sm font-semibold text-text-primary">{project.client}</span>
                      </div>
                    )}
                  </div>
                </Link>
                );
              })}
            </div>
          )}
          <div className="text-center mt-16">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent text-white font-semibold px-8 py-4 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300"
            >
              See Our Works
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-24 md:py-32 overflow-hidden" id="testimonials">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/10 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[24rem] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Section Header */}
          <div className="text-center mb-16 md:mb-20">
            <span
              className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-cyan mb-4 opacity-0 transition-opacity duration-1000"
              data-testimonial-title
            >
              Testimonials
            </span>
            <h2
              className="text-4xl md:text-5xl font-bold text-text-primary opacity-0 transition-opacity duration-1000"
              data-testimonial-title
              style={{ transitionDelay: '150ms' }}
            >
              What Our Clients Say
            </h2>
            <div className="mt-6 flex justify-center">
              <div className="h-1 w-24 rounded-full bg-gradient-to-r from-primary via-accent to-cyan" />
            </div>
            <p className="mt-6 text-lg text-text-secondary max-w-2xl mx-auto opacity-0 transition-opacity duration-1000" data-testimonial-title style={{ transitionDelay: '300ms' }}>
              Don't just take our word for it — hear from the businesses we've helped grow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <figure
                key={index}
                className="group relative flex flex-col rounded-3xl border border-white/15 bg-white/[0.1] p-8 md:p-10 shadow-xl transition duration-500 hover:-translate-y-2 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10 opacity-0 translate-y-10"
                data-testimonial-card
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Decorative quote */}
                <svg
                  className="absolute top-6 right-8 w-12 h-12 text-primary/15 group-hover:text-primary/30 transition-colors duration-500"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
                </svg>

                {/* Stars */}
                <div className="flex gap-1 mb-6" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <blockquote className="text-text-secondary leading-relaxed flex-1 text-[15px]">
                  "{testimonial.content}"
                </blockquote>

                <figcaption className="mt-8 pt-6 border-t border-white/10 flex items-center gap-4">
                  <div className="relative">
                    <div className="absolute -inset-0.5 rounded-full bg-gradient-to-br from-primary via-accent to-cyan opacity-60 group-hover:opacity-100 transition-opacity duration-500 blur-[2px]" />
                    <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-background">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-text-primary group-hover:text-primary transition-colors duration-300">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-text-secondary">{testimonial.position}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-secondary/10 via-secondary/80 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6 animate-slide-down">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto animate-slide-down hidden">
            Let's work together to bring your ideas to life. Contact me today to discuss your project.
          </p>
          <p className="text-xl mb-8 max-w-2xl mx-auto animate-slide-down">
          Got a question or want to discuss your project? 
          We'd love to hear from you! Drop us a message to say hi, 
          and our friendly team will get back to you soon.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact"
              className="bg-gradient-to-r from-primary-dark to-primary text-xl text-primary 
              px-8 py-3 rounded-full font-bold
              hover:bg-gradient-to-br hover:from-secondary-dark 
              hover:to-secondary-light transition-colors duration-700"
            >
              Get In Touch
            </Link>
            <Link
              href="/portfolio"
              className="bg-gradient-to-br from-secondary-dark to-secondary text-xl text-primary 
              px-8 py-3 rounded-full font-bold 
              hover:bg-gradient-to-tl hover:from-secondary-light
              hover:to-primary-dark transition-colors duration-700"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>
      <section>
      </section>
    </main>
  );
}
