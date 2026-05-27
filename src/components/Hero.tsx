import { motion } from 'motion/react';
import bloomHero from '../assets/images/bloom_hero_1779891386837.png';

export default function Hero() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
      className="w-full bg-gradient-to-b from-[#ECEBFC]/40 via-[#F3F1FD]/90 to-[#E8E6FC]/50 rounded-[2.5rem] border border-[#ECE6E2]/30 px-4 pt-16 sm:px-12 flex flex-col items-center justify-between overflow-hidden relative max-w-7xl mx-auto shadow-xs"
      id="hero-section"
    >
      {/* Centered Top Emblem */}
      <motion.div 
        initial={{ rotate: -15, scale: 0.9 }}
        animate={{ rotate: 0, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="w-9 h-9 rounded-full bg-transparent flex items-center justify-center border border-[#1E193C]/10 mb-5"
        id="hero-emblem"
      >
        <svg className="w-4 h-4 text-[#1E193C]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z" />
        </svg>
      </motion.div>

      {/* Main Copy Elements */}
      <div className="text-center max-w-3xl mx-auto mb-8 relative z-10" id="hero-copy-container">
        <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-medium text-[#1E193C] tracking-tight leading-[1.1] mb-5">
          Where Money Grows
        </h1>
        <p className="font-sans text-base sm:text-lg text-[#5E5A80] max-w-2xl mx-auto leading-relaxed mb-8">
          A programmable, utility-driven stable token designed for native value accrual and seamless integration into DeFi.
        </p>

        {/* CTA "Try it now" Button */}
        <motion.button
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.97 }}
          className="px-8 py-3.5 bg-black hover:bg-[#1E193C] text-white rounded-full font-medium text-sm transition-all duration-200 shadow-md cursor-pointer"
          id="try-now-btn"
        >
          Try it now
        </motion.button>
      </div>

      {/* Hero Field representation illustration */}
      <div className="w-full mt-8 md:mt-12 overflow-hidden rounded-b-[2rem]" id="hero-image-wrapper">
        <motion.img 
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
          src={bloomHero} 
          alt="BloomFi Lavender Floral Coin Field" 
          className="w-full h-auto object-cover max-h-[500px] hover:scale-[1.01] transition-transform duration-700 pointer-events-none select-none"
          referrerPolicy="no-referrer"
          id="hero-illustration"
        />
      </div>
    </motion.section>
  );
}
