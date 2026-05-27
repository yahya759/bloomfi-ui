import { motion } from 'motion/react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#FAF6F4]/30 border-t border-[#ECE6E2]/40 py-12 px-6 md:px-8 mt-12" id="site-footer">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6" id="footer-inner">
        {/* Brand & Emblem */}
        <div className="flex items-center gap-2.5" id="footer-logo">
          <div className="w-6 h-6 rounded-full bg-[#1F1C36] flex items-center justify-center">
            <svg className="w-3 h-3 text-[#F3EFE9]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z" />
            </svg>
          </div>
          <span className="font-display font-semibold text-lg text-[#1E193C] tracking-tight">
            BloomFi
          </span>
        </div>

        {/* Footer Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-8 text-xs font-semibold text-[#5E5A80] uppercase tracking-wider" id="footer-links">
          <a href="#terms" className="hover:text-[#1E193C] transition-colors">Terms of Service</a>
          <a href="#privacy" className="hover:text-[#1E193C] transition-colors">Privacy Policy</a>
          <a href="#disclaimer" className="hover:text-[#1E193C] transition-colors">Risk Disclosure</a>
          <a href="#contact" className="hover:text-[#1E193C] transition-colors">Contact Support</a>
        </div>

        {/* Copyright notice */}
        <div className="text-xs text-[#5E5A80]/70 select-none" id="footer-copy">
          &copy; {currentYear} BloomFi. All rights reserved.
        </div>
      </div>

      {/* Subtle bottom disclaimer */}
      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-[#ECE6E2]/20 text-[11px] text-[#5E5A80]/50 text-center leading-relaxed" id="footer-legal">
        Disclaimer: USD Bloom is a decentralized smart contract-based protocol. Generating yield involves smart contract risks, and digital asset markets are volatile. Please transact with extreme care. Not financial advice.
      </div>
    </footer>
  );
}
