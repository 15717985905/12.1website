import React, { useState, useEffect } from 'react';
import { Page } from '../types';

interface NavigationProps {
  currentPage: Page;
  setPage: (page: Page) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, setPage }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: Page.ABOUT, label: 'About' },
    { id: Page.RESEARCH, label: 'Research' },
    { id: Page.STORY, label: 'Story' },
    { id: Page.DOWNLOADS, label: 'Downloads' },
    { id: Page.CONTACT, label: 'Contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-black/90 backdrop-blur-xl py-3 border-cyan-500/30 shadow-lg shadow-cyan-900/10' 
          : 'bg-black/40 backdrop-blur-sm py-5 border-white/20'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex justify-between items-center">
        {/* Logo / Name - Left Aligned */}
        <button 
          onClick={() => setPage(Page.HOME)}
          className="text-xl md:text-2xl font-bold tracking-tight text-white hover:text-cyan-400 transition-colors"
        >
          Yiming Qin
        </button>

        {/* Navigation Items - Right Aligned */}
        <nav>
          <ul className="flex items-center gap-6 md:gap-10">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setPage(item.id)}
                  className={`text-sm font-medium transition-all duration-300 relative group px-1 ${
                    currentPage === item.id 
                      ? 'text-cyan-400' 
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span className={`absolute -bottom-1 left-0 h-0.5 bg-cyan-400 transition-all duration-300 ${
                    currentPage === item.id ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navigation;