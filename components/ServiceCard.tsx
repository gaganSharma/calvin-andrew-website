'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index?: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon: Icon, title, description, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-all border border-gray-100 group"
    >
      <div className="bg-royal-gold/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-royal-gold/20 transition-colors">
        <Icon className="text-royal-gold" size={32} />
      </div>
      <h3 className="font-playfair text-2xl font-bold text-royal-navy mb-4">{title}</h3>
      <p className="text-muted-rose leading-relaxed">{description}</p>
    </motion.div>
  );
};

export default ServiceCard;
