'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Linkedin, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import MiniForm from './MiniForm';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-royal-navy text-ivory pt-16 pb-8">
      <div className="max-w-container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <Link href="/" className="flex items-center gap-3 mb-6">
              <Image
                src="/assets/crest.svg"
                alt="Regal MES Consultancy"
                width={50}
                height={50}
              />
              <span className="text-royal-gold font-playfair text-xl font-bold">
                Regal MES
              </span>
            </Link>
            <p className="text-ivory/80 text-sm leading-relaxed">
              Delivering precision and excellence in MES consulting for architecture and civil engineering projects worldwide.
            </p>
          </div>

          <div>
            <h3 className="text-royal-gold font-playfair text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-ivory/80 hover:text-royal-gold transition-colors text-sm">About Us</Link></li>
              <li><Link href="/services" className="text-ivory/80 hover:text-royal-gold transition-colors text-sm">Services</Link></li>
              <li><Link href="/projects" className="text-ivory/80 hover:text-royal-gold transition-colors text-sm">Projects</Link></li>
              <li><Link href="/blog" className="text-ivory/80 hover:text-royal-gold transition-colors text-sm">Insights</Link></li>
              <li><Link href="/contact" className="text-ivory/80 hover:text-royal-gold transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-royal-gold font-playfair text-lg font-bold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-ivory/80 text-sm">
                <MapPin size={16} className="mt-1 flex-shrink-0 text-royal-gold" />
                <span>12 Regent Street<br />London, UK</span>
              </li>
              <li className="flex items-center gap-2 text-ivory/80 text-sm">
                <Phone size={16} className="flex-shrink-0 text-royal-gold" />
                <span>+44 20 7946 0123</span>
              </li>
              <li className="flex items-center gap-2 text-ivory/80 text-sm">
                <Mail size={16} className="flex-shrink-0 text-royal-gold" />
                <span>hello@regal-mes.example</span>
              </li>
            </ul>
            <div className="flex gap-3 mt-6">
              <a href="#" className="text-royal-gold hover:text-ivory transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-royal-gold hover:text-ivory transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-royal-gold hover:text-ivory transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-royal-gold font-playfair text-lg font-bold mb-4">Stay Connected</h3>
            <p className="text-ivory/80 text-sm mb-4">Get in touch for a consultation</p>
            <MiniForm variant="footer" />
          </div>
        </div>

        <div className="border-t border-royal-gold/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-ivory/60">
            <p>&copy; {currentYear} Regal MES Consultancy. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-royal-gold transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-royal-gold transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
