import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandMarquee } from './components/BrandMarquee';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { ProjectEstimator } from './components/ProjectEstimator';
import { TestimonialSlider } from './components/TestimonialSlider';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { AiProposalModal } from './components/AiProposalModal';
import { VideoReelModal } from './components/VideoReelModal';

export default function App() {
  // Modal states
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isAiProposalOpen, setIsAiProposalOpen] = useState(false);
  const [isVideoReelOpen, setIsVideoReelOpen] = useState(false);

  // Inquiries and estimates state passing
  const [selectedServiceForInquiry, setSelectedServiceForInquiry] = useState<string | undefined>();
  const [selectedProjectForInquiry, setSelectedProjectForInquiry] = useState<string | undefined>();
  const [exportedEstimate, setExportedEstimate] = useState<{
    projectType: string;
    scale: string;
    timeline: string;
    addons: string[];
    estimatedCost: string;
    estimatedDuration: string;
  } | null>(null);

  const handleSelectService = (serviceTitle: string) => {
    setSelectedServiceForInquiry(serviceTitle);
  };

  const handleSelectProject = (projectTitle: string) => {
    setSelectedProjectForInquiry(projectTitle);
  };

  const handleExportEstimate = (estimate: {
    projectType: string;
    scale: string;
    timeline: string;
    addons: string[];
    estimatedCost: string;
    estimatedDuration: string;
  }) => {
    setExportedEstimate(estimate);
  };

  const handleOpenConsultation = () => {
    setIsConsultationOpen(true);
  };

  const handleOpenAiProposal = () => {
    setIsAiProposalOpen(true);
  };

  const handleOpenVideoReel = () => {
    setIsVideoReelOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#030712] text-zinc-100 selection:bg-sky-400 selection:text-zinc-950 font-sans antialiased overflow-x-hidden">
      
      {/* Top Fixed Navigation */}
      <Navbar
        onOpenConsultation={handleOpenConsultation}
        onOpenAiProposal={handleOpenAiProposal}
      />

      {/* Main Content Area */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onOpenConsultation={handleOpenConsultation}
          onOpenAiProposal={handleOpenAiProposal}
          onWatchReel={handleOpenVideoReel}
        />

        {/* 2. Client Brand Marquee */}
        <BrandMarquee />

        {/* 3. Core Capabilities & Services */}
        <Services onSelectService={handleSelectService} />

        {/* 4. Portfolio Showcase & Interactive Case Studies */}
        <Portfolio onSelectProjectForInquiry={handleSelectProject} />

        {/* 5. Operating Process & Methodology */}
        <Process />

        {/* 6. Interactive Scope & Budget Estimator */}
        <ProjectEstimator
          onExportEstimate={handleExportEstimate}
          onOpenAiProposal={handleOpenAiProposal}
        />

        {/* 7. Client Endorsements & Testimonial Slider */}
        <TestimonialSlider />

        {/* 8. Fully-functional Contact & RFP Section */}
        <ContactSection
          initialService={selectedServiceForInquiry}
          initialProjectTitle={selectedProjectForInquiry}
          initialEstimate={exportedEstimate}
          onOpenConsultation={handleOpenConsultation}
          onOpenAiProposal={handleOpenAiProposal}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />

      <AiProposalModal
        isOpen={isAiProposalOpen}
        onClose={() => setIsAiProposalOpen(false)}
        onScheduleCall={handleOpenConsultation}
      />

      <VideoReelModal
        isOpen={isVideoReelOpen}
        onClose={() => setIsVideoReelOpen(false)}
        onExplorePortfolio={() => {
          const p = document.getElementById('portfolio');
          if (p) p.scrollIntoView({ behavior: 'smooth' });
        }}
      />

    </div>
  );
}
