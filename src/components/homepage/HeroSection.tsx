// src/components/homepage/HeroSection.tsx
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-fade';

const heroImages = [
  '/home.png',
  '/kepsek.png',
  '/images/home-3.png'
];

// Framer Motion variants for animations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

// Create a motion-enabled Link component
const MotionLink = motion(Link);

export default function HeroSection() {
  return (
    <section className="relative h-screen text-white overflow-hidden">
      
      {/* LAYER 1: BACKGROUND SLIDER */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Swiper
          modules={[EffectFade, Autoplay]}
          effect="fade"
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          loop={true}
          className="w-full h-full"
        >
          {heroImages.map((src, index) => (
            <SwiperSlide key={index}>
              <div className="w-full h-full animate-ken-burns">
                <Image
                  src={src}
                  alt={`Hero Section Mutiara Ibu ${index + 1}`}
                  fill
                  objectFit="cover"
                  quality={90}
                  priority={index === 0}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      
      {/* LAYER 2: GRADIENT OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent z-10"></div>
      
      {/* LAYER 3: ANIMATED CONTENT */}
      <motion.div 
        className="relative h-full flex flex-col items-center justify-center z-20 px-4 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 
          className="text-4xl md:text-6xl font-bold leading-tight mb-4 text-shadow"
          variants={itemVariants}
        >
          Selamat Datang di Sekolah Mutiara Ibu
        </motion.h1>
        <motion.p 
          className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto text-shadow-sm"
          variants={itemVariants}
        >
          Membentuk Hati, Pikiran, dan Semangat Generasi Penerus Bangsa.
        </motion.p>
        
        {/* --- BUTTON CONTAINER - FIX APPLIED HERE --- */}
        <motion.div 
          className="flex flex-col sm:flex-row justify-center items-center gap-4 w-full sm:w-auto"
          variants={itemVariants}
        >
          <MotionLink 
            href="/pendaftaran" 
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full transition-colors duration-300 w-full sm:w-auto border-2 border-transparent"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Lihat Program <ArrowRight size={20} />
          </MotionLink>
          
          <MotionLink 
            href="/kontak" 
            className="flex items-center justify-center bg-transparent border-2 border-white hover:bg-white hover:text-black text-white font-bold py-3 px-6 rounded-full transition-colors duration-300 w-full sm:w-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Jadwalkan Kunjungan
          </MotionLink>
        </motion.div>
      </motion.div>
    </section>
  );
}