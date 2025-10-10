'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MiniForm from './MiniForm';

interface Slide {
  image: string;
  title: string;
  subtitle: string;
  cta?: string;
}

interface HeroCarouselProps {
  slides: Slide[];
  showForm?: boolean;
}

const HeroCarousel: React.FC<HeroCarouselProps> = ({ slides, showForm = true }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-[90vh] min-h-[600px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(to right, rgba(11, 19, 43, 0.85), rgba(11, 19, 43, 0.5)), url(https://images.pexels.com/photos/${
                currentSlide === 0 ? '323705' : currentSlide === 1 ? '259984' : '3862130'
              }/pexels-photo-${
                currentSlide === 0 ? '323705' : currentSlide === 1 ? '259984' : '3862130'
              }.jpeg?auto=compress&cs=tinysrgb&w=1920)`,
            }}
          />

          <div className="relative h-full max-w-container mx-auto px-6 lg:px-8 flex items-center">
            <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <h1 className="text-ivory font-playfair font-bold mb-6 text-balance">
                  {slides[currentSlide].title}
                </h1>
                <p className="text-ivory/90 text-xl mb-8 leading-relaxed">
                  {slides[currentSlide].subtitle}
                </p>
                {slides[currentSlide].cta && (
                  <a
                    href="#services"
                    className="inline-block bg-royal-gold text-royal-navy px-8 py-3 rounded font-bold hover:bg-opacity-90 transition-all hover:scale-105"
                  >
                    {slides[currentSlide].cta}
                  </a>
                )}
              </motion.div>

              {showForm && (
                <motion.div
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="hidden lg:block"
                >
                  <MiniForm variant="hero" />
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-ivory p-3 rounded-full backdrop-blur-sm transition-all z-10"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-ivory p-3 rounded-full backdrop-blur-sm transition-all z-10"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? 'bg-royal-gold w-8' : 'bg-white/40'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {showForm && (
        <div className="lg:hidden absolute bottom-24 left-0 right-0 px-6">
          <MiniForm variant="hero" />
        </div>
      )}
    </div>
  );
};

export default HeroCarousel;
