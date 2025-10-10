'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight } from 'lucide-react';

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  tags: string[];
  image: string;
  index?: number;
}

const BlogCard: React.FC<BlogCardProps> = ({ slug, title, excerpt, author, date, tags, image, index = 0 }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all group"
    >
      <Link href={`/blog/${slug}`}>
        <div className="relative h-56 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
            style={{ backgroundImage: `url(${image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-royal-navy/60 to-transparent" />
        </div>
        <div className="p-6">
          <div className="flex flex-wrap gap-2 mb-3">
            {tags.map((tag) => (
              <span
                key={tag}
                className="bg-royal-gold/10 text-royal-gold px-3 py-1 rounded text-xs font-semibold"
              >
                {tag}
              </span>
            ))}
          </div>
          <h3 className="font-playfair text-xl font-bold text-royal-navy mb-3 group-hover:text-royal-gold transition-colors line-clamp-2">
            {title}
          </h3>
          <p className="text-muted-rose mb-4 line-clamp-3 leading-relaxed">{excerpt}</p>
          <div className="flex items-center justify-between text-sm text-muted-rose/80">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <User size={14} />
                {author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                {date}
              </span>
            </div>
            <span className="text-royal-gold font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
              Read More
              <ArrowRight size={16} />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

export default BlogCard;
