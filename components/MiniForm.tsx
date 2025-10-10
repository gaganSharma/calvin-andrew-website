'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Send } from 'lucide-react';

interface MiniFormProps {
  variant?: 'hero' | 'footer';
}

const MiniForm: React.FC<MiniFormProps> = ({ variant = 'hero' }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      toast.success('Thank you! We\'ll be in touch soon.');
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const isHero = variant === 'hero';

  return (
    <motion.form
      onSubmit={handleSubmit}
      className={`${
        isHero
          ? 'glass-effect rounded-lg p-6 max-w-md'
          : 'bg-royal-navy/50 rounded-lg p-4 border border-royal-gold/20'
      }`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      {isHero && (
        <h3 className="text-ivory font-playfair text-xl font-bold mb-4">
          Request a Consultation
        </h3>
      )}
      <div className="space-y-3">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          className={`w-full px-4 py-2 rounded bg-white/10 border border-white/20 text-ivory placeholder-ivory/60 focus:outline-none focus:border-royal-gold transition-colors ${
            !isHero && 'text-sm'
          }`}
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          className={`w-full px-4 py-2 rounded bg-white/10 border border-white/20 text-ivory placeholder-ivory/60 focus:outline-none focus:border-royal-gold transition-colors ${
            !isHero && 'text-sm'
          }`}
        />
        <textarea
          name="message"
          placeholder="Brief message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={isHero ? 3 : 2}
          className={`w-full px-4 py-2 rounded bg-white/10 border border-white/20 text-ivory placeholder-ivory/60 focus:outline-none focus:border-royal-gold transition-colors resize-none ${
            !isHero && 'text-sm'
          }`}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-royal-gold text-royal-navy px-6 py-2.5 rounded font-semibold hover:bg-opacity-90 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
          <Send size={16} />
        </button>
      </div>
    </motion.form>
  );
};

export default MiniForm;
