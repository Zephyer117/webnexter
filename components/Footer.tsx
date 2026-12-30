import Link from 'next/link';
import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="text-text-secondary py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        {/* About */}
        <div className="sm:max-w-xl md:max-w-sm">
          <h3 className="text-2xl font-bold text-text-primary mb-4 bg-gradient-to-r from-text-primary to-primary bg-clip-text text-transparent">Webnexter</h3>
          <p className="leading-relaxed text-text-secondary">
            A creative agency delivering stunning digital experiences through design,
            development, and marketing. We turn ideas into impact.
          </p>
        </div>

        {/* Quick Links */}
        <div className="max-w-xl">
          <h3 className="text-lg font-semibold text-text-primary mb-5">Quick Links</h3>
          <ul className="space-y-3">
            <li>
              <Link href="/services" className="hover:text-primary transition-colors duration-200">
                Services
              </Link>
            </li>
            <li>
              <Link href="/portfolio" className="hover:text-primary transition-colors duration-200">
                Portfolio
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-primary transition-colors duration-200">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-primary transition-colors duration-200">
                About Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-text-primary mb-5">Contact</h3>
          <ul className="space-y-3">
            <li>Email: <a href="mailto:webnexter2024@gmail.com" className="hover:text-primary transition-colors">webnexter2024@gmail.com</a></li>
            <li>Phone: <a href="tel:+8801575817745" className="hover:text-primary transition-colors">+8801575817745</a></li>
            <li>Location: Khulna, Bangladesh</li>
          </ul>
        </div>

        {/* Newsletter & Socials */}
        <div>
          <h3 className="text-lg font-semibold text-text-primary mb-5">Stay Connected</h3>
          <p className="text-text-secondary mb-5">
            Follow us on social media to stay up to date.
          </p>
          <div className="flex gap-3">
            <Link
              href="https://www.facebook.com/WebNexterofficial1/"
              aria-label="Facebook"
              className="p-3 rounded-xl border border-white/10 bg-white/[0.04] text-text-secondary hover:text-white hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 text-lg"
            >
              <FaFacebook />
            </Link>
            <Link
              href="https://www.instagram.com/web_nexter/"
              aria-label="Instagram"
              className="p-3 rounded-xl border border-white/10 bg-white/[0.04] text-text-secondary hover:text-white hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 text-lg"
            >
              <FaInstagram />
            </Link>
            <Link
              href="https://wa.me/+8801575817745"
              aria-label="WhatsApp"
              className="p-3 rounded-xl border border-white/10 bg-white/[0.04] text-text-secondary hover:text-white hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 text-lg"
            >
              <FaWhatsapp />
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-text-light">
        <p>&copy; {new Date().getFullYear()} <span className="font-semibold text-text-primary">Webnexter</span>. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
