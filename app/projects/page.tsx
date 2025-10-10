'use client';

import React from 'react';
import { motion } from 'framer-motion';
import ProjectCard from '@/components/ProjectCard';

const ProjectsPage = () => {
  const projects = [
    {
      title: 'The Monarch Residences',
      sector: 'Luxury Residential',
      description: 'Implemented comprehensive MES solution for 50-story luxury tower in Dubai. Reduced construction delays by 35%, improved quality control, and enabled real-time progress tracking across 12 contractor teams.',
      image: 'https://images.pexels.com/photos/3935311/pexels-photo-3935311.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Crown Bridge Retrofit',
      sector: 'Infrastructure',
      description: 'Deployed digital twin technology for historic bridge structural monitoring in London. Enabled predictive maintenance, extended service life by 20 years, and created real-time safety monitoring system.',
      image: 'https://images.pexels.com/photos/258109/pexels-photo-258109.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Avalon Commercial District',
      sector: 'Mixed-Use',
      description: 'Coordinated MES integration across 12-building mixed-use development in Singapore. Standardized processes, created replicable framework, and achieved 40% reduction in project coordination time.',
      image: 'https://images.pexels.com/photos/302769/pexels-photo-302769.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Nexus Data Center Campus',
      sector: 'Commercial',
      description: 'Implemented real-time quality control system for mission-critical data center construction in Frankfurt. Zero defects in MEP installation, 100% documentation compliance, on-time delivery.',
      image: 'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Pacific Highway Expansion',
      sector: 'Transportation',
      description: 'Deployed integrated MES for 80km highway expansion project in Australia. Coordinated 25 subcontractors, tracked 1M+ material deliveries, maintained safety compliance across distributed sites.',
      image: 'https://images.pexels.com/photos/2255937/pexels-photo-2255937.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Heritage Hospital Complex',
      sector: 'Healthcare',
      description: 'Implemented phased MES rollout for 500-bed hospital in Toronto. Ensured regulatory compliance, coordinated specialized medical equipment installation, delivered ahead of schedule.',
      image: 'https://images.pexels.com/photos/668300/pexels-photo-668300.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  return (
    <div>
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'linear-gradient(135deg, rgba(11, 19, 43, 0.9), rgba(212, 175, 55, 0.3)), url(https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          }}
        />
        <div className="relative z-10 text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-ivory font-playfair mb-6"
          >
            Project Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-ivory/90 text-xl max-w-3xl mx-auto"
          >
            Delivering measurable results across diverse sectors and geographies
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-royal-navy mb-4">Featured Projects</h2>
            <p className="text-muted-rose text-lg max-w-2xl mx-auto">
              Explore how we've helped leading firms transform their operations
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;
