'use client';

import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import Link from 'next/link';

export default function Contact() {
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Initialize EmailJS with your public key
    emailjs.init('3NxuO7x8kLP41_5Mc');
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError(false);

    try {
      await emailjs.send(
        'service_u06q99s',      // Your EmailJS service ID
        'template_y3a8yes',     // Your EmailJS template ID
        formData,               // Form data that matches your template variables
        '3NxuO7x8kLP41_5Mc'    // Your EmailJS public key
      );
      setSuccess(true);
      setFormData({ from_name: '', from_email: '', message: '' });
    } catch (err) {
      setError(true);
      console.error('EmailJS error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen pt-32 pb-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-primary mb-4">Contact</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-text-primary tracking-tight mb-4">Get in Touch</h1>
          <div className="mb-8 flex justify-center">
            <div className="h-1 w-24 rounded-full bg-gradient-to-r from-primary via-accent to-cyan" />
          </div>
          <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Have a question or want to work together? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-8 md:p-10 shadow-xl">
              <h2 className="text-2xl font-bold text-text-primary mb-8">Contact Information</h2>

              <div className="space-y-7">
                <div className="flex items-start gap-5">
                  <div className="shrink-0 p-3.5 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-white/10">
                    <FaEnvelope className="text-primary text-xl" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-text-primary">Email</h3>
                    <a href="mailto:webnexter2024@gmail.com" className="text-text-secondary hover:text-primary transition-colors">webnexter2024@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="shrink-0 p-3.5 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-white/10">
                    <FaPhone className="text-primary text-xl" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-text-primary">Phone</h3>
                    <a href="tel:+8801575817745" className="text-text-secondary hover:text-primary transition-colors">+8801575817745</a>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="shrink-0 p-3.5 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-white/10">
                    <FaMapMarkerAlt className="text-primary text-xl" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-text-primary">Location</h3>
                    <p className="text-text-secondary">Khulna, Bangladesh</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-8 md:p-10 shadow-xl">
              <h2 className="text-2xl font-bold text-text-primary mb-6">Follow Us</h2>
              <div className="flex gap-4">
                <Link
                  href="https://www.facebook.com/WebNexterofficial1/"
                  aria-label="Facebook"
                  className="p-3.5 rounded-2xl border border-white/10 bg-white/[0.04] text-text-secondary hover:text-white hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 text-xl"
                >
                  <FaFacebook />
                </Link>
                <Link
                  href="https://www.instagram.com/web_nexter/"
                  aria-label="Instagram"
                  className="p-3.5 rounded-2xl border border-white/10 bg-white/[0.04] text-text-secondary hover:text-white hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 text-xl"
                >
                  <FaInstagram />
                </Link>
                <Link
                  href="https://wa.me/+8801575817745"
                  aria-label="WhatsApp"
                  className="p-3.5 rounded-2xl border border-white/10 bg-white/[0.04] text-text-secondary hover:text-white hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 text-xl"
                >
                  <FaWhatsapp />
                </Link>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-8 md:p-10 shadow-xl self-start">
            <h2 className="text-2xl font-bold text-text-primary mb-8">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="from_name"
                  value={formData.from_name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-white/15 focus:border-primary focus:ring-2 focus:ring-primary/20 bg-white/5 text-text-primary placeholder:text-text-secondary/50 transition-all duration-200"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="from_email"
                  value={formData.from_email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-white/15 focus:border-primary focus:ring-2 focus:ring-primary/20 bg-white/5 text-text-primary placeholder:text-text-secondary/50 transition-all duration-200"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-text-primary mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-white/15 focus:border-primary focus:ring-2 focus:ring-primary/20 bg-white/5 text-text-primary placeholder:text-text-secondary/50 transition-all duration-200"
                  placeholder="How can we help you?"
                />
              </div>

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-white py-3 px-6 rounded-lg hover:bg-primary-dark transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <FaEnvelope className="text-lg" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                {success && (
                  <div className="mt-4 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <p className="text-green-500 text-center">Message sent successfully! We'll get back to you soon.</p>
                  </div>
                )}
                {error && (
                  <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                    <p className="text-red-500 text-center">Something went wrong. Please try again.</p>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
