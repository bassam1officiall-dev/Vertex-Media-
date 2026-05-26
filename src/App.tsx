import { useState, useEffect } from 'react';
import { ActiveView } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import SEO from './components/SEO';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');

  // Track scroll position to update active navigation tab based on viewport
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'about'];
      const scrollPosition = window.scrollY + 120; // offset

      for (const section of sections) {
        const el = document.getElementById(`${section}-section`);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveView(section as ActiveView);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-surface text-on-surface antialiased">
      {/* Dynamic SEO & OpenGraph Head Tag Manager */}
      <SEO view={activeView} />

      {/* Shared Responsive Minimal Header */}
      <Header 
        activeView={activeView} 
        setActiveView={setActiveView} 
      />

      {/* Main Single Page Scrollable Area */}
      <main className="flex-grow">
        <HomeView setActiveView={setActiveView} />
      </main>

      {/* Shared Adaptive Footer */}
      <Footer setActiveView={setActiveView} />
    </div>
  );
}
