'use client';

import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPage = () => {
  return (
    <div>
      <section className="pt-32 pb-12 bg-ivory">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-playfair text-royal-navy mb-6"
          >
            Privacy Policy
          </motion.h1>
          <p className="text-muted-rose">Last updated: October 2024</p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 space-y-8 text-muted-rose leading-relaxed">
          <div>
            <h2 className="font-playfair text-2xl font-bold text-royal-navy mb-4">Introduction</h2>
            <p>
              Regal MES Consultancy ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
            </p>
          </div>

          <div>
            <h2 className="font-playfair text-2xl font-bold text-royal-navy mb-4">Information We Collect</h2>
            <p className="mb-4">We collect information that you provide directly to us, including:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Name, email address, and contact information</li>
              <li>Company information and professional details</li>
              <li>Communications with us, including inquiry forms</li>
              <li>Technical data about your device and browsing activity</li>
            </ul>
          </div>

          <div>
            <h2 className="font-playfair text-2xl font-bold text-royal-navy mb-4">How We Use Your Information</h2>
            <p className="mb-4">We use the information we collect to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Respond to your inquiries and provide customer support</li>
              <li>Send you marketing communications (with your consent)</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
            </ul>
          </div>

          <div>
            <h2 className="font-playfair text-2xl font-bold text-royal-navy mb-4">Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
            </p>
          </div>

          <div>
            <h2 className="font-playfair text-2xl font-bold text-royal-navy mb-4">Your Rights</h2>
            <p>
              You have the right to access, correct, or delete your personal information. To exercise these rights, please contact us at hello@regal-mes.example.
            </p>
          </div>

          <div>
            <h2 className="font-playfair text-2xl font-bold text-royal-navy mb-4">Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at hello@regal-mes.example.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPage;
