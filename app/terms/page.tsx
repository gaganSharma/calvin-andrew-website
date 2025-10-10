'use client';

import React from 'react';
import { motion } from 'framer-motion';

const TermsPage = () => {
  return (
    <div>
      <section className="pt-32 pb-12 bg-ivory">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-playfair text-royal-navy mb-6"
          >
            Terms of Service
          </motion.h1>
          <p className="text-muted-rose">Last updated: October 2024</p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 space-y-8 text-muted-rose leading-relaxed">
          <div>
            <h2 className="font-playfair text-2xl font-bold text-royal-navy mb-4">Acceptance of Terms</h2>
            <p>
              By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these terms, please do not use our website.
            </p>
          </div>

          <div>
            <h2 className="font-playfair text-2xl font-bold text-royal-navy mb-4">Use License</h2>
            <p>
              Permission is granted to temporarily access the materials on Regal MES Consultancy's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.
            </p>
          </div>

          <div>
            <h2 className="font-playfair text-2xl font-bold text-royal-navy mb-4">Disclaimer</h2>
            <p>
              The materials on our website are provided on an 'as is' basis. Regal MES Consultancy makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property.
            </p>
          </div>

          <div>
            <h2 className="font-playfair text-2xl font-bold text-royal-navy mb-4">Limitations</h2>
            <p>
              In no event shall Regal MES Consultancy or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our website.
            </p>
          </div>

          <div>
            <h2 className="font-playfair text-2xl font-bold text-royal-navy mb-4">Revisions</h2>
            <p>
              We may revise these terms of service at any time without notice. By using this website you are agreeing to be bound by the then current version of these terms of service.
            </p>
          </div>

          <div>
            <h2 className="font-playfair text-2xl font-bold text-royal-navy mb-4">Contact</h2>
            <p>
              If you have any questions about these Terms, please contact us at hello@regal-mes.example.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsPage;
