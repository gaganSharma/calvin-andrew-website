'use client';

import React from 'react';
import { motion } from 'framer-motion';
import ContactFormFull from '@/components/ContactFormFull';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Image from 'next/image';

const ContactPage = () => {
  return (
    <div>
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'linear-gradient(135deg, rgba(11, 19, 43, 0.9), rgba(212, 175, 55, 0.3)), url(https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          }}
        />
        <div className="relative z-10 text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-ivory font-playfair mb-6"
          >
            Get in Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-ivory/90 text-xl max-w-3xl mx-auto"
          >
            Let's discuss how we can help transform your operations
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2 className="font-playfair text-royal-navy mb-6">Send Us a Message</h2>
              <p className="text-muted-rose text-lg mb-8">
                Fill out the form and our team will get back to you within 24 hours.
              </p>
              <ContactFormFull />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h2 className="font-playfair text-royal-navy mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-royal-gold/10 p-3 rounded-lg">
                      <MapPin className="text-royal-gold" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-royal-navy mb-1">London Headquarters</h3>
                      <p className="text-muted-rose">12 Regent Street<br />London, UK SW1Y 4PE</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-royal-gold/10 p-3 rounded-lg">
                      <Phone className="text-royal-gold" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-royal-navy mb-1">Phone</h3>
                      <p className="text-muted-rose">+44 20 7946 0123</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-royal-gold/10 p-3 rounded-lg">
                      <Mail className="text-royal-gold" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-royal-navy mb-1">Email</h3>
                      <p className="text-muted-rose">hello@regal-mes.example</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-royal-gold/10 p-3 rounded-lg">
                      <Clock className="text-royal-gold" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-royal-navy mb-1">Business Hours</h3>
                      <p className="text-muted-rose">Monday - Friday: 9:00 AM - 6:00 PM GMT<br />Weekend: By appointment</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-ivory p-8 rounded-lg border border-royal-gold/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                  <Image
                    src="/assets/crest.svg"
                    alt=""
                    width={128}
                    height={128}
                  />
                </div>
                <div className="relative z-10">
                  <h3 className="font-playfair text-xl font-bold text-royal-navy mb-4">
                    Global Offices
                  </h3>
                  <div className="space-y-3 text-muted-rose">
                    <p><strong>Dubai:</strong> Business Bay Executive Tower</p>
                    <p><strong>Singapore:</strong> Marina Bay Financial Centre</p>
                    <p><strong>New York:</strong> One World Trade Center</p>
                    <p><strong>Toronto:</strong> Bay Adelaide Centre</p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg overflow-hidden h-64 bg-gray-200">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: 'url(https://images.pexels.com/photos/1252500/pexels-photo-1252500.jpeg?auto=compress&cs=tinysrgb&w=800)',
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
