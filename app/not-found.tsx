'use client';

import React from 'react';
import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-ivory px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="font-playfair text-9xl font-bold text-royal-gold mb-4">404</h1>
        <h2 className="font-playfair text-3xl font-bold text-royal-navy mb-4">Page Not Found</h2>
        <p className="text-muted-rose text-lg mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-royal-gold text-royal-navy px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all hover:scale-105"
          >
            <Home size={20} />
            Go Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 border-2 border-royal-navy text-royal-navy px-6 py-3 rounded-lg font-semibold hover:bg-royal-navy hover:text-ivory transition-all"
          >
            <ArrowLeft size={20} />
            Go Back
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;
