import { motion } from 'motion/react';

export default function Supporters() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className="w-full py-8 px-6 md:px-8 max-w-7xl mx-auto border-t border-[#ECE6E2]/50 mt-4 mb-12"
      id="supporters-section"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" id="supporters-grid">
        {/* Left Side copy */}
        <div className="lg:col-span-4" id="supporters-left-copy">
          <p className="text-sm font-normal text-[#5E5A80] leading-relaxed max-w-[240px]">
            Backed by the best companies and visionary angels.
          </p>
        </div>

        {/* Right Side Partner Logos */}
        <div className="lg:col-span-8 flex flex-wrap items-center justify-between gap-6 md:gap-x-12 md:gap-y-6" id="supporters-logos">
          
          {/* Fundamental Labs */}
          <div className="flex items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity duration-200" id="supporter-fundamental">
            <div className="w-5 h-5 bg-[#1E193C] flex items-center justify-center rounded-[3px] text-[10px] text-white font-mono font-bold">F</div>
            <span className="font-display font-bold text-xs tracking-tight text-[#1E193C]">Fundamental <span className="font-normal text-[#5E5A80]">Labs</span></span>
          </div>

          {/* Kucoin */}
          <div className="flex items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity duration-200" id="supporter-kucoin">
            <svg className="w-[18px] h-[18px] text-[#1E193C]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            <span className="font-sans font-extrabold text-[#1E193C] text-[13px] tracking-widest uppercase">Kucoin</span>
          </div>

          {/* NGC Ventures */}
          <div className="flex items-center gap-1 opacity-60 hover:opacity-100 transition-opacity duration-200" id="supporter-ngc">
            <div className="flex gap-[2px]">
              <div className="w-[3px] h-3.5 bg-[#1E193C] rounded-full"></div>
              <div className="w-[3px] h-3.5 bg-gradient-to-b from-[#1E193C] to-[#5E5A80] rounded-full"></div>
              <div className="w-[3px] h-3.5 bg-[#5E5A80] rounded-full"></div>
            </div>
            <span className="font-display font-extrabold text-[13px] text-[#1E193C] tracking-tight">NGC <span className="font-light text-[#5E5A80] font-sans">Ventures</span></span>
          </div>

          {/* NxGen */}
          <div className="flex items-center gap-1 opacity-60 hover:opacity-100 transition-opacity duration-200" id="supporter-nxgen">
            <span className="font-mono font-bold text-[13px] text-[#1E193C] tracking-tighter">NxGen</span>
          </div>

          {/* Matter Labs */}
          <div className="flex items-center gap-1 opacity-60 hover:opacity-100 transition-opacity duration-200" id="supporter-matter">
            <div className="w-4 h-4 rounded-full border border-dashed border-[#1E193C] flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-[#1E193C]"></div>
            </div>
            <span className="font-display font-semibold text-xs text-[#1E193C]">Matter <span className="font-semibold text-[#5E5A80]">Labs</span></span>
          </div>

          {/* Dextools */}
          <div className="flex items-center gap-1 opacity-60 hover:opacity-100 transition-opacity duration-200" id="supporter-dextools">
            <svg className="w-4 h-4 text-[#1E193C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="9" />
              <rect x="14" y="3" width="7" height="5" />
              <rect x="14" y="12" width="7" height="9" />
              <rect x="3" y="16" width="7" height="5" />
            </svg>
            <span className="font-sans font-extrabold text-xs tracking-wider text-[#1E193C]">DEXTOOLS</span>
          </div>

          {/* Ngrave */}
          <div className="flex items-center gap-1 opacity-60 hover:opacity-100 transition-opacity duration-200" id="supporter-ngrave">
            <svg className="w-3.5 h-4 text-[#1E193C]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 9v11l10 2 10-2V9L12 2zm0 3.8l6.5 4.5v7.4L12 19l-6.5-3.3v-7.4L12 5.8z" />
            </svg>
            <span className="font-display font-medium text-xs tracking-widest uppercase text-[#1E193C]">Ngrave</span>
          </div>

        </div>
      </div>
    </motion.section>
  );
}
