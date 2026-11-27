/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { TimelineSection } from './components/TimelineSection';
import { AwardsSection } from './components/AwardsSection';
import { FinalsSection } from './components/FinalsSection';
import { DownloadsSection } from './components/DownloadsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('overview');

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      
      {/* Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content Areas */}
      <main className="flex-1">
        {activeTab === 'overview' && (
          <>
            <HeroSection
              onRegisterClick={() => setActiveTab('finals')}
              onDownloadsClick={() => setActiveTab('downloads')}
            />
            <AboutSection />
            <TimelineSection onRegisterClick={() => setActiveTab('finals')} />
            <AwardsSection />
            <FinalsSection />
            <DownloadsSection />
            <FaqSection />
          </>
        )}

        {activeTab === 'timeline' && (
          <div className="py-8">
            <TimelineSection onRegisterClick={() => setActiveTab('finals')} />
          </div>
        )}

        {activeTab === 'awards' && (
          <div className="py-8">
            <AwardsSection />
          </div>
        )}

        {activeTab === 'finals' && (
          <div className="py-8">
            <FinalsSection />
          </div>
        )}

        {activeTab === 'downloads' && (
          <div className="py-8">
            <DownloadsSection />
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="py-8">
            <FaqSection />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

    </div>
  );
}
