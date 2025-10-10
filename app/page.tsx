'use client';

import React from 'react';
import { motion } from 'framer-motion';
import HeroCarousel from '@/components/HeroCarousel';
import ServiceCard from '@/components/ServiceCard';
import ProjectCard from '@/components/ProjectCard';
import Testimonial from '@/components/Testimonial';
import { Target, Cog, TrendingUp, Globe, ArrowRight, Award } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const HomePage = () => {
  const heroSlides = [
    {
      image: 'hero-1',
      title: 'Experience Precision. Build with Confidence.',
      subtitle: 'Regal MES Consultancy helps engineering teams modernize processes, streamline operations, and deliver world-class civil projects.',
      cta: 'Explore Our Services',
    },
    {
      image: 'hero-2',
      title: 'Engineering Excellence for Modern Infrastructure',
      subtitle: 'From concept to commissioning, we bring clarity and control to complex construction projects through intelligent MES solutions.',
      cta: 'View Our Work',
    },
    {
      image: 'hero-3',
      title: 'Global Expertise. Local Impact.',
      subtitle: 'Trusted by leading architecture and engineering firms across 25 countries to deliver transformative MES strategies.',
      cta: 'Learn More',
    },
  ];

  const services = [
    {
      icon: Target,
      title: 'MES Strategy & Roadmap',
      description: 'We design practical MES strategies that reduce downtime, improve traceability, and align digital systems with project schedules.',
    },
    {
      icon: Cog,
      title: 'System Integration',
      description: 'Seamlessly connect your planning, execution, and quality systems to create a unified view of project operations.',
    },
    {
      icon: TrendingUp,
      title: 'Process Optimization',
      description: 'Identify bottlenecks and inefficiencies in your workflows, then implement proven solutions that deliver measurable results.',
    },
    {
      icon: Globe,
      title: 'Digital Twin for Construction',
      description: 'Leverage real-time monitoring and predictive analytics to maintain structural integrity and optimize asset performance.',
    },
  ];

  const projects = [
    {
      title: 'The Monarch Residences',
      sector: 'Luxury Residential',
      description: 'Implemented comprehensive MES solution for 50-story luxury tower, reducing construction delays by 35% and improving quality control.',
      image: 'https://images.pexels.com/photos/3935311/pexels-photo-3935311.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Crown Bridge Retrofit',
      sector: 'Infrastructure',
      description: 'Deployed digital twin technology for historic bridge monitoring, enabling predictive maintenance and extending service life by 20 years.',
      image: 'https://images.pexels.com/photos/258109/pexels-photo-258109.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Avalon Commercial District',
      sector: 'Mixed-Use',
      description: 'Coordinated MES integration across 12 buildings, standardizing processes and creating a replicable framework for future developments.',
      image: 'https://images.pexels.com/photos/302769/pexels-photo-302769.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  const testimonials = [
    {
      quote: 'Regal MES Consultancy turned our pilot program into a company-wide standard. Their guidance was practical, timely, and effective.',
      author: 'Aisha Patel',
      position: 'Head of Operations',
      company: 'Arcadia Builders',
    },
    {
      quote: 'The digital twin solution they implemented has fundamentally changed how we approach structural monitoring and maintenance planning.',
      author: 'Marcus Chen',
      position: 'Chief Engineer',
      company: 'Horizon Infrastructure',
    },
    {
      quote: 'Working with Regal MES felt like having an expert partner at every stage. Their team understands both technology and construction reality.',
      author: 'Sofia Rodriguez',
      position: 'Project Director',
      company: 'Vanguard Development',
    },
  ];

  return (
    <div>
      <HeroCarousel slides={heroSlides} />

      <section className="py-20 bg-white">
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-royal-navy mb-6">
              Where Precision Meets Progress
            </h2>
            <p className="text-muted-rose text-lg max-w-3xl mx-auto leading-relaxed">
              Regal MES Consultancy partners with architecture and civil engineering firms to transform operations through intelligent Manufacturing Execution Systems. We bring clarity, control, and confidence to complex projects.
            </p>
            <div className="flex flex-wrap justify-center gap-12 mt-12">
              <div className="text-center">
                <div className="text-5xl font-bold text-royal-gold mb-2">500+</div>
                <div className="text-muted-rose">Projects Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-royal-gold mb-2">15</div>
                <div className="text-muted-rose">Years of Excellence</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-royal-gold mb-2">25</div>
                <div className="text-muted-rose">Countries Served</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="services" className="py-20 bg-ivory">
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-royal-navy mb-4">Our Services</h2>
            <p className="text-muted-rose text-lg max-w-2xl mx-auto">
              Comprehensive MES solutions tailored for modern construction and engineering challenges
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-between items-end mb-12"
          >
            <div>
              <h2 className="font-playfair text-royal-navy mb-4">Featured Projects</h2>
              <p className="text-muted-rose text-lg max-w-2xl">
                Discover how we've helped leading firms achieve operational excellence
              </p>
            </div>
            <Link
              href="/projects"
              className="hidden md:flex items-center gap-2 text-royal-gold font-semibold hover:gap-3 transition-all"
            >
              View All Projects
              <ArrowRight size={20} />
            </Link>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-royal-navy">
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-ivory mb-4">What Our Clients Say</h2>
            <p className="text-ivory/80 text-lg max-w-2xl mx-auto">
              Trusted by industry leaders across the globe
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Testimonial key={index} {...testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-ivory">
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-royal-navy to-royal-navy/90 rounded-2xl p-12 lg:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10">
              <Image
                src="/assets/crest.svg"
                alt=""
                width={400}
                height={400}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              />
            </div>
            <div className="relative z-10">
              <Award className="w-16 h-16 text-royal-gold mx-auto mb-6" />
              <h2 className="font-playfair text-ivory mb-6">
                Ready to Transform Your Operations?
              </h2>
              <p className="text-ivory/90 text-lg mb-8 max-w-2xl mx-auto">
                Let's discuss how our MES expertise can help your organization achieve measurable improvements in efficiency, quality, and project delivery.
              </p>
              <Link
                href="/contact"
                className="inline-block bg-royal-gold text-royal-navy px-10 py-4 rounded-lg font-bold text-lg hover:bg-opacity-90 transition-all hover:scale-105"
              >
                Request a Consultation
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
