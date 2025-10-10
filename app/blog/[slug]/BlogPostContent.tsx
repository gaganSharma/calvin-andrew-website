'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import BlogCard from '@/components/BlogCard';

const BlogPostContent = () => {
  const relatedPosts = [
    {
      slug: 'process-optimization-guide',
      title: '5 Process Bottlenecks Slowing Your Projects',
      excerpt: 'Identify the most common workflow inefficiencies in construction projects and learn practical strategies to eliminate delays.',
      author: 'Sarah Lin',
      date: 'Oct 1, 2024',
      tags: ['Operations', 'Best Practices'],
      image: 'https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      slug: 'roi-mes-investment',
      title: 'Calculating ROI on MES Investment',
      excerpt: 'A comprehensive guide to building the business case for MES implementation.',
      author: 'Dr. Eleanor Hartfield',
      date: 'Sep 24, 2024',
      tags: ['ROI', 'Strategy'],
      image: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  return (
    <div>
      <section className="pt-32 pb-12 bg-ivory">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-royal-gold font-semibold mb-8 hover:gap-3 transition-all"
          >
            <ArrowLeft size={20} />
            Back to Insights
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="bg-royal-gold/10 text-royal-gold px-4 py-1 rounded text-sm font-semibold">
                MES
              </span>
              <span className="bg-royal-gold/10 text-royal-gold px-4 py-1 rounded text-sm font-semibold">
                Strategy
              </span>
            </div>
            <h1 className="font-playfair text-royal-navy mb-6">
              Why MES Matters for Modern Construction
            </h1>
            <div className="flex items-center gap-6 text-muted-rose mb-8">
              <span className="flex items-center gap-2">
                <User size={18} />
                Dr. Eleanor Hartfield
              </span>
              <span className="flex items-center gap-2">
                <Calendar size={18} />
                October 15, 2024
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="prose prose-lg max-w-none"
          >
            <div
              className="w-full h-96 bg-cover bg-center rounded-lg mb-8"
              style={{
                backgroundImage: 'url(https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg?auto=compress&cs=tinysrgb&w=1200)',
              }}
            />

            <p className="text-xl text-muted-rose leading-relaxed mb-6">
              Manufacturing Execution Systems are no longer just for factories. Leading construction firms worldwide are discovering how MES transforms project delivery, reduces costs, and improves quality outcomes.
            </p>

            <h2 className="font-playfair text-royal-navy text-3xl font-bold mb-4 mt-12">
              The Construction Challenge
            </h2>
            <p className="text-muted-rose leading-relaxed mb-6">
              Modern construction projects face unprecedented complexity. Multiple contractors, distributed sites, tight schedules, stringent quality requirements, and constant design changes create an environment where traditional project management approaches struggle to keep pace.
            </p>
            <p className="text-muted-rose leading-relaxed mb-6">
              Information silos between planning, execution, and quality systems lead to delays, rework, and cost overruns. Project teams spend more time coordinating and firefighting than actually building.
            </p>

            <h2 className="font-playfair text-royal-navy text-3xl font-bold mb-4 mt-12">
              What MES Brings to Construction
            </h2>
            <p className="text-muted-rose leading-relaxed mb-6">
              Manufacturing Execution Systems bridge the gap between project planning (ERP/BIM) and field execution. They provide real-time visibility into what's actually happening on site, enabling data-driven decisions and proactive issue resolution.
            </p>

            <div className="bg-ivory p-6 rounded-lg my-8 border-l-4 border-royal-gold">
              <p className="text-muted-rose italic">
                "Our MES implementation reduced coordination time by 40% and virtually eliminated schedule surprises. We now have one source of truth that everyone trusts."
                <span className="block mt-2 font-semibold not-italic">— Project Director, Global Construction Firm</span>
              </p>
            </div>

            <h2 className="font-playfair text-royal-navy text-3xl font-bold mb-4 mt-12">
              Key Benefits for Construction Teams
            </h2>
            <ul className="space-y-3 mb-6 text-muted-rose">
              <li className="flex items-start gap-3">
                <span className="text-royal-gold font-bold mt-1">•</span>
                <span><strong>Real-time visibility:</strong> Know exactly what's happening across all sites, all the time</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-royal-gold font-bold mt-1">•</span>
                <span><strong>Quality assurance:</strong> Catch defects early with automated checks and documentation</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-royal-gold font-bold mt-1">•</span>
                <span><strong>Resource optimization:</strong> Deploy labor and materials efficiently based on actual progress</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-royal-gold font-bold mt-1">•</span>
                <span><strong>Compliance tracking:</strong> Maintain regulatory adherence with automated audit trails</span>
              </li>
            </ul>

            <h2 className="font-playfair text-royal-navy text-3xl font-bold mb-4 mt-12">
              Getting Started
            </h2>
            <p className="text-muted-rose leading-relaxed mb-6">
              Successful MES implementation starts with clear objectives and realistic scope. Focus on solving specific pain points rather than trying to digitize everything at once. Pilot projects build confidence and demonstrate value before broader rollout.
            </p>
            <p className="text-muted-rose leading-relaxed mb-6">
              Partner with consultants who understand both MES technology and construction reality. The right implementation approach makes the difference between transformation and just another IT project.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-ivory">
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <h2 className="font-playfair text-royal-navy text-3xl font-bold mb-8">Related Insights</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {relatedPosts.map((post, index) => (
              <BlogCard key={index} {...post} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPostContent;
