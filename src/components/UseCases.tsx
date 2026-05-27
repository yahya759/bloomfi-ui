import { motion } from 'motion/react';
import bloomBusiness from '../assets/images/bloom_business_1779891995195.png';

export default function UseCases() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="w-full py-12 px-6 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14"
      id="use-cases-section"
    >
      {/* Left Column: Descriptive text */}
      <div className="lg:col-span-5 flex flex-col items-start justify-start pt-4" id="use-cases-left">
        <span className="text-xs font-semibold text-[#5E5A80] uppercase tracking-wider mb-2" id="use-cases-tag">
          USD bloom in Action
        </span>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-5.5xl font-medium text-[#1E193C] tracking-tight mb-6" id="use-cases-title">
          Use cases
        </h2>
        <p className="font-sans text-[#5E5A80] text-base leading-relaxed max-w-[360px]" id="use-cases-subtitle">
          USD bloom offers a variety of use cases for developers, businesses and treasuries seeking secure and profitable stablecoin integrations
        </p>
      </div>

      {/* Right Column: Interactive business card */}
      <div className="lg:col-span-7" id="use-cases-right">
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="w-full bg-gradient-to-b from-[#FAF8FC] to-[#F1EEFA] border border-[#ECE6E2]/50 rounded-[2.5rem] p-8 sm:p-12 pb-0 flex flex-col justify-between overflow-hidden relative shadow-xs min-h-[550px]"
          id="business-card"
        >
          {/* Card Copy */}
          <div className="max-w-xl mb-6 relative z-15" id="business-card-content">
            <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E193C] tracking-tight mb-4" id="business-title">
              Business
            </h3>
            <p className="font-sans text-sm sm:text-base text-[#5E5A80]/90 leading-relaxed mb-6 max-w-lg" id="business-description">
              Boost user engagement by offering USD bloom, a secure fiat-backed stablecoin with high yields, allowing your customers to earn effortlessly on your platform.
            </p>

            {/* Learn More link */}
            <a 
              href="#learn-more" 
              className="inline-flex items-center gap-2 group text-sm font-semibold text-[#1E193C] hover:text-[#24203B] transition-colors" 
              id="business-learn-more"
            >
              <span>Learn more</span>
              <span className="transform group-hover:translate-x-1.5 transition-transform duration-300">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </span>
            </a>
          </div>

          {/* Temple Graphic nested in the purple flowers */}
          <div className="w-full mt-auto relative z-10 flex justify-center items-end" id="business-illustration-container">
            <img 
              src={bloomBusiness} 
              alt="Greek temple marble bank surrounded by lavender blossoms" 
              className="w-full h-auto object-cover max-h-[340px] select-none pointer-events-none transform hover:scale-[1.02] transition-transform duration-500 rounded-b-xl"
              referrerPolicy="no-referrer"
              id="business-illustration"
            />
          </div>

          {/* Underlay ambient lighting decorative circle in the background */}
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[340px] h-[340px] bg-[#E8E6FC]/40 blur-3.5xl rounded-full pointer-events-none -z-10" />
        </motion.div>
      </div>

    </motion.section>
  );
}
