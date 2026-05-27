import { motion } from 'motion/react';

export default function WhatIsBloom() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className="w-full py-16 sm:py-24 px-6 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
      id="what-is-bloom-section"
    >
      {/* Left Columns - Heading and Action */}
      <div className="lg:col-span-6 flex flex-col items-start" id="bloom-heading-col">
        <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#1E193C] tracking-tight leading-tight mb-8">
          What is USD Bloom?
        </h2>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-6 py-3 bg-[#24203B] hover:bg-[#322C52] text-[#F3EFE9] rounded-full font-medium text-sm transition-all shadow-xs cursor-pointer"
          id="explore-now-btn"
        >
          Explore now
        </motion.button>
      </div>

      {/* Right Column - Conceptual Text Description */}
      <div className="lg:col-span-6" id="bloom-description-col">
        <p className="font-display text-2xl sm:text-3xl lg:text-[1.85rem] text-[#5E5A80] font-normal leading-[1.35] tracking-tight">
          USD Bloom is a yield-bearing stablecoin that helps your capital grow while staying pegged to the U.S. dollar.
        </p>
      </div>
    </motion.section>
  );
}
