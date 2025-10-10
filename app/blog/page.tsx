'use client';

import React from 'react';
import { motion } from 'framer-motion';
import BlogCard from '@/components/BlogCard';

const BlogPage = () => {
  const posts = [
    {
      slug: 'why-mes-matters',
      title: 'Why MES Matters for Modern Construction',
      excerpt: 'Manufacturing Execution Systems are no longer just for factories. Discover how leading construction firms are using MES to transform project delivery, reduce costs, and improve quality outcomes.',
      author: 'Dr. Eleanor Hartfield',
      date: 'Oct 15, 2024',
      tags: ['MES', 'Strategy'],
      image: 'https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      slug: 'digital-twin-monitoring',
      title: 'Digital Twin: A New Era in Structural Monitoring',
      excerpt: 'Learn how digital twin technology combines IoT sensors, BIM models, and AI to create living representations of infrastructure projects, enabling predictive maintenance and real-time decision making.',
      author: 'James Okoro',
      date: 'Oct 8, 2024',
      tags: ['Digital Twin', 'Technology'],
      image: 'https://images.pexels.com/photos/8728382/pexels-photo-8728382.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      slug: 'process-optimization-guide',
      title: '5 Process Bottlenecks Slowing Your Projects',
      excerpt: 'Identify the most common workflow inefficiencies in construction projects and learn practical strategies to eliminate delays, reduce rework, and improve team productivity.',
      author: 'Sarah Lin',
      date: 'Oct 1, 2024',
      tags: ['Operations', 'Best Practices'],
      image: 'https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      slug: 'roi-mes-investment',
      title: 'Calculating ROI on MES Investment',
      excerpt: 'A comprehensive guide to building the business case for MES implementation, including cost-benefit analysis frameworks, expected timelines, and real-world ROI examples from our client projects.',
      author: 'Dr. Eleanor Hartfield',
      date: 'Sep 24, 2024',
      tags: ['ROI', 'Strategy'],
      image: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      slug: 'bim-mes-integration',
      title: 'Integrating BIM and MES for Project Success',
      excerpt: 'Explore how Building Information Modeling and Manufacturing Execution Systems work together to create seamless information flow from design through construction and operations.',
      author: 'James Okoro',
      date: 'Sep 17, 2024',
      tags: ['BIM', 'Integration'],
      image: 'https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      slug: 'change-management-mes',
      title: 'Change Management: The Key to MES Success',
      excerpt: 'Technology implementation fails without people buy-in. Learn proven change management strategies that ensure your team embraces new MES systems and maximizes their value.',
      author: 'Sarah Lin',
      date: 'Sep 10, 2024',
      tags: ['Change Management', 'People'],
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  return (
    <div>
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'linear-gradient(135deg, rgba(11, 19, 43, 0.9), rgba(212, 175, 55, 0.3)), url(https://images.pexels.com/photos/269077/pexels-photo-269077.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          }}
        />
        <div className="relative z-10 text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-ivory font-playfair mb-6"
          >
            Insights & Expertise
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-ivory/90 text-xl max-w-3xl mx-auto"
          >
            Industry perspectives, technical guides, and thought leadership on MES for construction
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <BlogCard key={index} {...post} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
