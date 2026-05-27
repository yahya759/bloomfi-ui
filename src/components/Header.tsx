import { motion } from 'motion/react';
import { NavItem } from '../types';

const NAV_ITEMS: NavItem[] = [
  { label: 'USD bloom', href: '#usd-bloom' },
  { label: 'Business', href: '#business' },
  { label: 'Treasury', href: '#treasury' },
  { label: 'Developers', href: '#developers' },
  { label: 'Join us', href: '#join' },
];

export default function Header() {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full flex items-center justify-between py-4 px-6 md:px-8 bg-[#FAF6F4]/40 backdrop-blur-md rounded-2xl border border-[#ECE6E2]/50 shadow-xs mb-8 max-w-7xl mx-auto"
      id="main-header"
    >
      {/* Brand Logo & Name */}
      <a href="#" className="flex items-center gap-3 group" id="logo-link">
        <div className="w-8 h-8 rounded-full bg-[#1F1C36] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform duration-200">
          <svg className="w-4 h-4 text-[#F3EFE9]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z" />
          </svg>
        </div>
        <span className="font-display font-semibold text-xl text-[#1E193C] tracking-tight group-hover:text-black transition-colors">
          BloomFi
        </span>
      </a>

      {/* Nav Link Items */}
      <nav className="hidden md:flex items-center gap-8" id="primary-navigation">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="text-sm font-medium text-[#5E5A80] hover:text-[#1E193C] transition-colors relative group py-2"
          >
            {item.label}
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#1E193C] transition-all group-hover:w-full" />
          </a>
        ))}
      </nav>

      {/* Action Button */}
      <div className="flex items-center" id="action-wrapper">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-6 py-2.5 rounded-full bg-[#201D38] hover:bg-[#1E193C] text-[#F9FAFC] font-medium text-sm transition-all shadow-xs shrink-0 cursor-pointer"
          id="launch-beta-btn"
        >
          Launch BETA
        </motion.button>
      </div>
    </motion.header>
  );
}
