'use client';

import React from 'react';
import { motion } from 'framer-motion';
import ProfileCard from '@/components/ProfileCard';
import { CheckCircle2, Award, Users, Globe2 } from 'lucide-react';

const AboutPage = () => {
  const milestones = [
    { year: '2010', event: 'Founded in London', description: 'Regal MES Consultancy established with a vision to transform construction operations' },
    { year: '2016', event: 'Global Expansion', description: 'Opened offices in Dubai, Singapore, and New York, serving clients across 25 countries' },
    { year: '2020', event: 'Industry Certifications', description: 'Achieved ISO 9001 and industry-leading MES implementation certifications' },
    { year: '2024', event: 'AI Integration', description: 'Launched advanced AI-powered predictive analytics for digital twin solutions' },
  ];

  const values = [
    {
      icon: CheckCircle2,
      title: 'Precision',
      description: 'We deliver accurate, reliable solutions that engineering teams can trust',
    },
    {
      icon: Users,
      title: 'Partnership',
      description: 'Your success is our success—we work alongside you, not just for you',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We hold ourselves to the highest standards in every project we undertake',
    },
    {
      icon: Globe2,
      title: 'Impact',
      description: 'Our solutions create lasting, measurable improvements for global infrastructure',
    },
  ];

  const team = [
    {
      name: 'Dr. Eleanor Hartfield',
      role: 'Managing Director',
      bio: 'With 20 years in structural engineering and MES implementation, Eleanor leads our strategic vision and client partnerships.',
      image: 'https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      name: 'James Okoro',
      role: 'Head of Digital Solutions',
      bio: 'James specializes in digital twin technology and has led implementations for Fortune 500 construction firms across three continents.',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      name: 'Sarah Lin',
      role: 'Chief Operations Officer',
      bio: 'Sarah brings expertise in process optimization and has streamlined operations for 200+ infrastructure projects globally.',
      image: 'https://images.pexels.com/photos/3756523/pexels-photo-3756523.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ];

  return (
    <div>
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'linear-gradient(135deg, rgba(11, 19, 43, 0.9), rgba(212, 175, 55, 0.3)), url(https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          }}
        />
        <div className="relative z-10 text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-ivory font-playfair mb-6"
          >
            Our Legacy of Precision
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-ivory/90 text-xl max-w-3xl mx-auto"
          >
            For over 15 years, we've been helping architecture and engineering firms transform complex challenges into operational excellence
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-playfair text-royal-navy mb-6">Who We Are</h2>
              <p className="text-muted-rose text-lg leading-relaxed mb-6">
                Regal MES Consultancy was founded on a simple belief: that the complexity of modern construction projects demands intelligent, adaptive systems that bring clarity to chaos.
              </p>
              <p className="text-muted-rose text-lg leading-relaxed mb-6">
                We partner with architecture and civil engineering firms to design and implement Manufacturing Execution Systems that transform how projects are planned, executed, and delivered. Our approach combines deep technical expertise with practical understanding of construction realities.
              </p>
              <p className="text-muted-rose text-lg leading-relaxed">
                From MES strategy to digital twin deployment, we deliver solutions that create measurable improvements in efficiency, quality, and project outcomes.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {values.map((value, index) => (
                <div key={index} className="bg-ivory p-6 rounded-lg border border-royal-gold/20">
                  <value.icon className="text-royal-gold w-10 h-10 mb-4" />
                  <h3 className="font-playfair text-xl font-bold text-royal-navy mb-2">{value.title}</h3>
                  <p className="text-muted-rose text-sm">{value.description}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-ivory">
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-royal-navy mb-4">Our Journey</h2>
            <p className="text-muted-rose text-lg max-w-2xl mx-auto">
              Key milestones that have shaped our growth and capabilities
            </p>
          </motion.div>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-royal-gold/30 hidden md:block" />
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex flex-col md:flex-row gap-8 items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className="flex-1 text-center md:text-right">
                    <div className="bg-white p-6 rounded-lg shadow-lg inline-block">
                      <div className="text-3xl font-bold text-royal-gold mb-2">{milestone.year}</div>
                      <h3 className="font-playfair text-xl font-bold text-royal-navy mb-2">{milestone.event}</h3>
                      <p className="text-muted-rose">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:block w-4 h-4 bg-royal-gold rounded-full border-4 border-ivory z-10" />
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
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
            <h2 className="font-playfair text-royal-navy mb-4">Meet Our Leadership</h2>
            <p className="text-muted-rose text-lg max-w-2xl mx-auto">
              Experienced professionals dedicated to your success
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <ProfileCard key={index} {...member} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
