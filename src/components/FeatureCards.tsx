import { motion } from 'motion/react';
import bloomCapital from '../assets/images/bloom_capital_1779891404444.png';

export default function FeatureCards() {
  return (
    <section className="w-full pb-20 px-6 md:px-8 max-w-7xl mx-auto" id="bloom-features-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="features-grid">
        
        {/* Card 1: Capital that grows (Gradient, Extra Wide) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-6 bg-[#E1DFF9] bg-gradient-to-br from-[#ECEBFD] to-[#D5D2F6] rounded-3xl p-8 sm:p-10 flex flex-col justify-between overflow-hidden relative min-h-[420px] shadow-xs group"
          id="feature-card-capital"
        >
          {/* Top text title */}
          <div className="relative z-10" id="capital-header">
            <h3 className="font-display text-2.5xl sm:text-3xl font-semibold text-[#1E193C] tracking-tight">
              Capital that grows
            </h3>
          </div>

          {/* Bottom text description */}
          <div className="relative z-10 mt-auto max-w-[280px] sm:max-w-xs md:max-w-sm" id="capital-footer">
            <p className="text-[#5E5A80] text-sm sm:text-base font-medium leading-relaxed">
              Earn passive income as your stablecoins are deployed into high-performing DeFi protocols.
            </p>
          </div>

          {/* Absolute asset coneflower/coin on right corner */}
          <div className="absolute bottom-0 right-0 w-[50%] sm:w-[45%] md:w-[40%] h-[75%] max-h-[300px] flex items-end justify-end select-none pointer-events-none" id="capital-illustration">
            <img
              src={bloomCapital}
              alt="Capital Growth Rose Coneflower Asset"
              className="object-contain object-bottom w-full h-full max-h-full rounded-br-2xl transform group-hover:scale-[1.03] transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        {/* Card 2: Always liquid, always stable (Dark, Compact width) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-3 bg-[#24203B] rounded-3xl p-8 sm:p-10 flex flex-col justify-between min-h-[420px] shadow-xs hover:bg-[#201D35] transition-all"
          id="feature-card-liquid"
        >
          {/* Top Headline */}
          <div id="liquid-header">
            <h3 className="font-display text-2.5xl sm:text-3xl font-semibold text-white leading-[1.25] tracking-tight">
              Always liquid,<br />always stable
            </h3>
          </div>

          {/* Bottom text descriptor */}
          <div id="liquid-footer">
            <p className="text-[#AEABB8] text-sm sm:text-[15px] leading-relaxed">
              Stay fully dollar-pegged with instant access to your funds—no lockups or delays.
            </p>
          </div>
        </motion.div>

        {/* Card 3: 100% hands-free (Dark, Compact width) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="lg:col-span-3 bg-[#24203B] rounded-3xl p-8 sm:p-10 flex flex-col justify-between min-h-[420px] shadow-xs hover:bg-[#201D35] transition-all"
          id="feature-card-handsfree"
        >
          {/* Top Headline */}
          <div id="handsfree-header">
            <h3 className="font-display text-2.5xl sm:text-3xl font-semibold text-white leading-[1.25] tracking-tight">
              100%<br />hands-free
            </h3>
          </div>

          {/* Bottom text descriptor */}
          <div id="handsfree-footer">
            <p className="text-[#AEABB8] text-sm sm:text-[15px] leading-relaxed">
              No need to manage strategies manually. USD Bloom works in the background for you.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
