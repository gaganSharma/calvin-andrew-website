'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Send, CheckCircle } from 'lucide-react';

const ContactFormFull: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    mesAssessment: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSuccess(true);
      toast.success('Thank you! Your message has been sent successfully.');
      setIsSubmitting(false);
      setTimeout(() => {
        setFormData({ name: '', email: '', message: '', mesAssessment: false });
        setIsSuccess(false);
      }, 3000);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    });
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-lg p-12 text-center shadow-xl"
      >
        <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
        <h3 className="text-2xl font-playfair font-bold text-royal-navy mb-2">
          Message Sent Successfully!
        </h3>
        <p className="text-muted-rose">We'll get back to you within 24 hours.</p>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="bg-white rounded-lg p-8 shadow-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-royal-navy mb-2">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-royal-gold focus:border-transparent transition-all"
            placeholder="John Smith"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-royal-navy mb-2">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-royal-gold focus:border-transparent transition-all"
            placeholder="john@company.com"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-royal-navy mb-2">
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={6}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-royal-gold focus:border-transparent transition-all resize-none"
            placeholder="Tell us about your project..."
          />
        </div>

        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            id="mesAssessment"
            name="mesAssessment"
            checked={formData.mesAssessment}
            onChange={handleChange}
            className="mt-1 w-4 h-4 text-royal-gold border-gray-300 rounded focus:ring-royal-gold"
          />
          <label htmlFor="mesAssessment" className="text-sm text-muted-rose">
            I'm interested in a comprehensive MES assessment for my organization
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-royal-gold text-royal-navy px-8 py-4 rounded-lg font-bold text-lg hover:bg-opacity-90 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg"
        >
          {isSubmitting ? 'Sending Message...' : 'Send Message'}
          <Send size={20} />
        </button>
      </div>
    </motion.form>
  );
};

export default ContactFormFull;
