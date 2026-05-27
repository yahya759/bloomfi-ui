/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import WhatIsBloom from './components/WhatIsBloom';
import FeatureCards from './components/FeatureCards';
import Supporters from './components/Supporters';
import UseCases from './components/UseCases';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FDF9F7] text-[#1E193C] font-sans antialiased selection:bg-[#E2DFF7] transition-colors duration-200" id="bloom-app-root">
      {/* Container wrapper for centering content precisely according to mockup */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex flex-col items-center justify-start min-h-screen" id="app-wrapper">
        
        {/* Navigation bar section */}
        <Header />

        {/* Hero banner section */}
        <Hero />

        {/* Section title & main block explanation */}
        <WhatIsBloom />

        {/* Structured 3-column features representation */}
        <FeatureCards />

        {/* Supporters / Investors Row */}
        <Supporters />

        {/* Use Cases section with Business Card */}
        <UseCases />

        {/* Regulatory footer info */}
        <Footer />
        
      </div>
    </div>
  );
}
