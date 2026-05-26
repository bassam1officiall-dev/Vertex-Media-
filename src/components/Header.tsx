import { ActiveView } from '../types';
import { Diamond } from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
}

export default function Header({ activeView, setActiveView }: HeaderProps) {
  const navItems = [
    { id: 'home', label: 'الرئيسية' },
    { id: 'about', label: 'من نحن' },
    { id: 'services', label: 'خدماتنا' }
  ];

  const handleNavClick = (id: string) => {
    setActiveView(id as ActiveView);
    const element = document.getElementById(`${id}-section`);
    if (element) {
      // Smooth scroll to section with an offset for the sticky header
      const headerOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-50 w-full border-b border-outline-variant/30 bg-surface/90 backdrop-blur-md shadow-sm transition-all duration-300"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-12 flex-row-reverse">
        {/* Logo Section */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="flex cursor-pointer items-center gap-2 flex-row-reverse"
        >
          <div className="w-10 h-10 bg-secondary-container/20 rounded-lg flex items-center justify-center border border-secondary-container/30">
            <Diamond className="w-5 h-5 text-tertiary animate-pulse" />
          </div>
          <div className="text-right">
            <span className="font-sans text-lg md:text-xl font-bold tracking-tight text-white font-sans">فيرتكس ميديا</span>
            <span className="block text-[9px] text-on-surface-variant font-mono tracking-widest uppercase leading-none">Vertex Media</span>
          </div>
        </div>

        {/* Desktop Navigation Links - Normal flex in RTL positions them correctly from right to left */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-sm">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 text-sm font-semibold transition-all hover:text-white cursor-pointer ${
                  isActive ? 'text-tertiary font-bold' : 'text-on-surface-variant'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeHeaderTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-tertiary"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Dummy div to balance the flex items on desktop since other controls are removed */}
        <div className="w-10 h-10 hidden md:block"></div>

        {/* Mobile Navigation controls */}
        <div className="md:hidden flex items-center gap-3">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  isActive 
                    ? 'text-tertiary bg-surface-bright/45 border border-outline-variant/30' 
                    : 'text-on-surface-variant hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </motion.header>
  );
}
