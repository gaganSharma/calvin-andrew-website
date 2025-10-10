'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

interface TestimonialProps {
  quote: string;
  author: string;
  position: string;
  company: string;
  index?: number;
}

const Testimonial: React.FC<TestimonialProps> = ({ quote, author, position, company, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      className="bg-white p-8 rounded-lg shadow-lg relative"
    >
      <Quote className="text-royal-gold/20 absolute top-6 left-6" size={48} />
      <div className="relative z-10">
        <p className="text-muted-rose italic mb-6 leading-relaxed text-lg">"{quote}"</p>
        <div className="border-t border-gray-200 pt-4">
          <p className="font-bold text-royal-navy">{author}</p>
          <p className="text-sm text-muted-rose">{position}, {company}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Testimonial;
