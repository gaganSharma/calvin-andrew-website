'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  sector: string;
  description: string;
  image: string;
  index?: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, sector, description, image, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all group cursor-pointer"
    >
      <div className="relative h-64 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
          style={{
            backgroundImage: `url(${image})`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-royal-navy/80 to-transparent" />
        <div className="absolute top-4 right-4 bg-royal-gold text-royal-navy px-3 py-1 rounded text-sm font-semibold">
          {sector}
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-playfair text-xl font-bold text-royal-navy mb-3 group-hover:text-royal-gold transition-colors">
          {title}
        </h3>
        <p className="text-muted-rose mb-4 leading-relaxed">{description}</p>
        <button className="text-royal-gold font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
          View Project
          <ExternalLink size={16} />
        </button>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
