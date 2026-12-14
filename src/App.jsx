import React, { Suspense, lazy, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MakingOfMe from './components/MakingOfMe';
import ApproachCards from './components/ApproachCards';
import ThinkingDiagram from './components/ThinkingDiagram';
import FeaturedProjects from './components/FeaturedProjects';
import ProjectGallery from './components/ProjectGallery';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import SocialSection from './components/SocialSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

const StoryBook = lazy(() => import('./components/StoryBook'));

export default function App() {
  const [bookOpen, setBookOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#101B29] text-[#F3F0E8]">
      <Navbar />

      <main>
        <Hero onOpenBook={() => setBookOpen(true)} />
        <About onOpenBook={() => setBookOpen(true)} />
        <MakingOfMe />
        <ApproachCards />
        <ThinkingDiagram />
        <FeaturedProjects />
        <ProjectGallery />
        <Skills />
        <Timeline />
        <SocialSection />
        <Contact />
      </main>

      <Footer />

      <Suspense fallback={null}>
        <StoryBook isOpen={bookOpen} onClose={() => setBookOpen(false)} />
      </Suspense>
    </div>
  );
}
