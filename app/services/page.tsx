'use client';

import React from 'react';
import { motion } from 'framer-motion';
import ServiceCard from '@/components/ServiceCard';
import { Target, Cog, TrendingUp, Globe, Wrench, ClipboardCheck } from 'lucide-react';
import Link from 'next/link';

const ServicesPage = () => {
  const services = [
    {
      icon: Target,
      title: 'MES Strategy & Consulting',
      description: 'We design practical MES strategies that reduce downtime, improve traceability, and align digital systems with project schedules. Our consultants work with your team to create roadmaps that deliver quick wins while building toward long-term transformation.',
      deliverables: ['Current state assessment', 'MES roadmap and phasing plan', 'ROI analysis', 'Change management strategy'],
    },
    {
      icon: Cog,
      title: 'System Integration',
      description: 'Seamlessly connect your planning, execution, and quality systems to create a unified view of project operations. We integrate ERP, BIM, IoT sensors, and field data into cohesive workflows that eliminate information silos.',
      deliverables: ['Integration architecture', 'API development', 'Data synchronization', 'Testing & validation'],
    },
    {
      icon: TrendingUp,
      title: 'Process Optimization',
      description: 'Identify bottlenecks and inefficiencies in your workflows, then implement proven solutions that deliver measurable results. Our team uses data analytics and lean methodologies to streamline operations.',
      deliverables: ['Process mapping', 'Bottleneck analysis', 'Workflow redesign', 'Performance metrics'],
    },
    {
      icon: Globe,
      title: 'Digital Twin Implementation',
      description: 'Leverage real-time monitoring and predictive analytics to maintain structural integrity and optimize asset performance. Our digital twin solutions combine IoT sensors, BIM models, and AI to create living representations of your projects.',
      deliverables: ['Sensor network design', 'BIM integration', 'Analytics dashboard', 'Predictive maintenance models'],
    },
    {
      icon: Wrench,
      title: 'Project Management & Commissioning',
      description: 'From pilot projects to enterprise-wide rollouts, we manage implementation end-to-end. Our project managers ensure on-time delivery, budget adherence, and seamless handoff to your operations team.',
      deliverables: ['Project plan', 'Risk management', 'Training programs', 'Go-live support'],
    },
    {
      icon: ClipboardCheck,
      title: 'Quality Assurance & Compliance',
      description: 'Implement automated quality checks and compliance tracking that reduce rework and ensure regulatory adherence. Our QA frameworks integrate with your MES to provide real-time visibility into quality metrics.',
      deliverables: ['QA framework', 'Compliance tracking', 'Audit support', 'Documentation systems'],
    },
  ];

  return (
    <div>
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'linear-gradient(135deg, rgba(11, 19, 43, 0.9), rgba(212, 175, 55, 0.3)), url(https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          }}
        />
        <div className="relative z-10 text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-ivory font-playfair mb-6"
          >
            Comprehensive MES Solutions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-ivory/90 text-xl max-w-3xl mx-auto"
          >
            From strategy to implementation, we deliver end-to-end MES services tailored for construction excellence
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-ivory p-8 rounded-lg border border-royal-gold/20 hover:shadow-xl transition-all"
              >
                <div className="bg-royal-gold/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <service.icon className="text-royal-gold" size={32} />
                </div>
                <h3 className="font-playfair text-2xl font-bold text-royal-navy mb-4">{service.title}</h3>
                <p className="text-muted-rose leading-relaxed mb-6">{service.description}</p>
                <div className="border-t border-royal-gold/20 pt-4">
                  <h4 className="font-semibold text-royal-navy mb-3">Key Deliverables:</h4>
                  <ul className="space-y-2">
                    {service.deliverables.map((item, i) => (
                      <li key={i} className="text-muted-rose text-sm flex items-start gap-2">
                        <span className="text-royal-gold mt-1">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-royal-navy">
        <div className="max-w-container mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-ivory mb-6">Ready to Get Started?</h2>
            <p className="text-ivory/90 text-lg mb-8 max-w-2xl mx-auto">
              Let's discuss how our MES services can transform your operations
            </p>
            <Link
              href="/contact"
              className="inline-block bg-royal-gold text-royal-navy px-10 py-4 rounded-lg font-bold text-lg hover:bg-opacity-90 transition-all hover:scale-105"
            >
              Schedule a Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
