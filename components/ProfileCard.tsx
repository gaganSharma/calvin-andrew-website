'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin } from 'lucide-react';

interface ProfileCardProps {
  name: string;
  role: string;
  bio: string;
  image: string;
  index?: number;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ name, role, bio, image, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all group"
    >
      <div className="relative h-80 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
          style={{
            backgroundImage: `url(${image})`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-royal-navy via-transparent to-transparent" />
      </div>
      <div className="p-6">
        <h3 className="font-playfair text-2xl font-bold text-royal-navy mb-1">{name}</h3>
        <p className="text-royal-gold font-semibold mb-3">{role}</p>
        <p className="text-muted-rose mb-4 leading-relaxed">{bio}</p>
        <a
          href="#"
          className="inline-flex items-center gap-2 text-royal-gold hover:text-royal-navy transition-colors"
        >
          <Linkedin size={20} />
          <span className="font-semibold">Connect</span>
        </a>
      </div>
    </motion.div>
  );
};

export default ProfileCard;
