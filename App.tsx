
import React, { useState, useEffect, useRef } from 'react';
import { 
  Github, Mail, MapPin, Globe, Download, 
  ExternalLink, Send, FileText, ChevronRight, GraduationCap, ArrowRight, BookOpen, Clock, Zap, MousePointer2, Briefcase
} from 'lucide-react';
import MolecularBackground from './components/Background';
import VideoBackground from './components/VideoBackground';
import Navigation from './components/Navigation';
import ChatWidget from './components/ChatWidget';
// VisitorMap import removed for Vanilla JS implementation
import { Page } from './types';
import { 
  USER_INFO, EDUCATION, SKILLS, NEWS, RESEARCH_INTERESTS, 
  FEATURED_RESEARCH, PUBLICATIONS, 
  STORY_HERO, STORY_TIMELINE, STORY_TRACES,
  DOWNLOADS, RESEARCH_QUOTE, RESEARCH_DESCRIPTION
} from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Parallax state for Home
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const homeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsLoaded(true);
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (currentPage !== Page.HOME) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    // Normalize coordinates -1 to 1
    const x = (clientX / innerWidth) * 2 - 1;
    const y = (clientY / innerHeight) * 2 - 1;
    setMousePos({ x, y });
  };

  const RenderWithHighlights = ({ text }: { text: string }) => {
    // List of specific phrases to highlight with the "Quote Card" style
    const highlights = [
      "I treat every encounter as a path of cultivation.",
      "I strive not to conquer nature, but to follow its flow.",
      "mountains are mountains. mountains are not mountains. mountains are mountains again",
      "I refuse to accept that the future of food must be a compromise between starvation and destruction."
    ];

    // Check if the current text block matches any of the highlight phrases (fuzzy match or direct include)
    const isHighlight = highlights.some(h => text.includes(h) || text.includes(h.split('\n')[0]));

    if (isHighlight) {
      return (
        <div className="relative my-12 p-8 md:p-10 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl overflow-hidden group">
          {/* Glowing Background Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/30 via-purple-900/30 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-1000 animate-pulse-slow"></div>
          
          {/* Decorative Quotes */}
          <div className="absolute top-2 left-4 text-8xl font-serif text-cyan-500/20 leading-none select-none">“</div>
          <div className="absolute bottom-[-20px] right-4 text-8xl font-serif text-purple-500/20 leading-none select-none">”</div>
          
          {/* The Quote Text */}
          <p className="relative z-10 text-2xl md:text-3xl font-serif italic text-center text-white leading-relaxed tracking-wide drop-shadow-md whitespace-pre-line">
            {text.replace(/"/g, '')}
          </p>
          
          {/* Center Accent */}
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-6 rounded-full opacity-80"></div>
        </div>
      );
    }

    return <p className="mb-8 text-lg text-slate-300 leading-relaxed font-light font-sans">{text}</p>;
  };

  // Reusable QuoteCard component for consistent styling across sections
  const QuoteCard = ({ text, className = "" }: { text: string, className?: string }) => (
    <div className={`relative p-10 md:p-14 rounded-3xl overflow-hidden bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl group ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/30 via-purple-900/30 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-1000"></div>
      <div className="absolute -top-10 -left-10 text-9xl font-serif text-white/5 select-none z-0">“</div>
      <p className="relative z-10 text-xl md:text-3xl font-serif italic text-white leading-relaxed tracking-wide text-center whitespace-pre-line">
        {text}
      </p>
      <div className="absolute -bottom-10 -right-10 text-9xl font-serif text-white/5 select-none z-0">”</div>
      <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-8 rounded-full opacity-80 relative z-10"></div>
    </div>
  );

  const renderHome = () => (
    <div 
      className="h-screen flex flex-col justify-center items-center text-center px-4 relative overflow-hidden perspective-1000"
      onMouseMove={handleMouseMove}
      ref={homeRef}
    >
      {/* Dynamic Overlay Gradient responding to mouse */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40 mix-blend-overlay transition-transform duration-100 ease-out"
        style={{
          background: `radial-gradient(circle at ${50 + mousePos.x * 20}% ${50 + mousePos.y * 20}%, rgba(6,182,212,0.15), transparent 50%)`
        }}
      ></div>

      <div 
        className={`transition-all duration-1000 transform ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} relative z-30`}
        style={{
          transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -15}px) rotateX(${mousePos.y * 5}deg) rotateY(${mousePos.x * -5}deg)`
        }}
      >
        <div className="relative inline-block mb-6 md:mb-10 group">
          <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-purple-600/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-full"></div>
          {/* Enhanced Boldness: font-black only, removed stroke/shadow per user request */}
          <h1 
            className="text-6xl md:text-9xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-slate-200 animate-text-shimmer bg-[length:200%_auto]"
          >
            YIMING QIN
          </h1>
        </div>

        <div className="max-w-4xl mx-auto p-4 md:p-8 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-white/5 to-purple-500/0 blur-3xl rounded-full opacity-50 animate-pulse-slow"></div>
          <p className="text-xl md:text-3xl font-extralight tracking-wide text-white leading-relaxed relative z-10 drop-shadow-lg transition-all duration-300"
             style={{ transform: `translate(${mousePos.x * 10}px, ${mousePos.y * 10}px)` }}
          >
            Through the illusion of the <span className="text-purple-300 font-normal italic relative inline-block after:content-[''] after:absolute after:w-full after:h-px after:bg-purple-300/50 after:bottom-0 after:left-0 after:scale-x-0 group-hover:after:scale-x-100 transition-all">transient</span>, <br className="hidden md:block" />
            we cultivate the <span className="text-cyan-300 font-normal italic relative inline-block">real</span>
          </p>
        </div>

        <div className="mt-12 opacity-0 animate-[fadeInUp_1s_ease-out_1s_forwards]">
          <button 
            onClick={() => setCurrentPage(Page.ABOUT)}
            className="group relative px-8 py-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-full overflow-hidden hover:bg-white/10 transition-all duration-300 hover:scale-105"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
            <span className="relative text-xs md:text-sm font-mono tracking-[0.2em] text-white flex items-center gap-3">
              EXPLORE PORTFOLIO <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
            </span>
          </button>
        </div>
      </div>

      <div className="absolute bottom-12 animate-float text-slate-400 z-30 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
        <MousePointer2 size={16} className="animate-bounce" />
        <span className="text-[10px] tracking-[0.4em] uppercase font-mono">Scroll or Interact</span>
      </div>
    </div>
  );

  const renderAbout = () => (
    <div className="min-h-screen pt-36 pb-20 px-6 md:px-12 max-w-7xl mx-auto animate-fade-in-up">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Left Column: Floating Profile Card */}
        <div className="lg:col-span-4">
          <div className="sticky top-32">
            <div className="bg-zinc-900/60 backdrop-blur-xl border border-white/5 rounded-3xl p-8 shadow-2xl overflow-hidden relative group">
              {/* Decorative gradient blob */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-cyan-500/20 blur-3xl rounded-full group-hover:bg-cyan-500/30 transition-all duration-700"></div>
              
              <div className="relative z-10 text-center">
                <div className="w-48 h-48 mx-auto mb-8 rounded-full overflow-hidden border-4 border-white/5 shadow-xl">
                  {/* Photo stays original color always */}
                  <img src={USER_INFO.avatar} alt="Yiming Qin" className="w-full h-full object-cover" />
                </div>
                
                {/* Profile Typography: Strong & Clear */}
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">{USER_INFO.name}</h3>
                <p className="text-cyan-400 text-xs md:text-sm font-medium uppercase tracking-widest mb-8">{USER_INFO.title}</p>
                
                <div className="space-y-4 text-slate-300 text-sm font-light">
                  <div className="flex items-center gap-4 p-3 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                    <MapPin size={18} className="text-cyan-500 shrink-0" /> 
                    <span>{USER_INFO.location}</span>
                  </div>
                  <div className="flex items-center gap-4 p-3 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors overflow-hidden">
                    <Mail size={18} className="text-cyan-500 shrink-0" /> 
                    <span className="truncate">{USER_INFO.email}</span>
                  </div>
                   {/* Social Links Row */}
                  <div className="flex items-center justify-center gap-4 mt-2">
                    <a href={USER_INFO.github} target="_blank" rel="noreferrer" className="flex-1 flex justify-center items-center p-3 bg-white/5 rounded-xl border border-white/5 hover:border-cyan-500/30 hover:bg-white/10 transition-all group" aria-label="GitHub">
                      <Github size={20} className="text-slate-400 group-hover:text-white transition-colors" />
                    </a>
                    <a href={USER_INFO.orcid} target="_blank" rel="noreferrer" className="flex-1 flex justify-center items-center p-3 bg-white/5 rounded-xl border border-white/5 hover:border-[#A6CE39]/30 hover:bg-white/10 transition-all group" aria-label="ORCID" title="ORCID">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-slate-400 group-hover:text-[#A6CE39] transition-colors" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 0C5.372 0 0 5.372 0 12C0 18.628 5.372 24 12 24C18.628 24 24 18.628 24 12C24 5.372 18.628 0 12 0ZM7.369 17.625H5.166V6.375H7.369V17.625ZM6.267 5.432C5.503 5.432 4.881 4.81 4.881 4.047C4.881 3.284 5.503 2.662 6.267 2.662C7.03 2.662 7.652 3.284 7.652 4.047C7.652 4.81 7.03 5.432 6.267 5.432ZM19.167 11.832C19.167 15.044 16.578 17.625 13.344 17.625H9.6V6.375H13.344C16.578 6.375 19.167 8.956 19.167 11.832ZM16.964 11.832C16.964 10.038 15.659 8.351 13.562 8.351H11.803V15.649H13.562C15.659 15.649 16.964 13.962 16.964 11.832Z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>

             {/* Education Mini Card - Typography Refined */}
             <div className="mt-8 bg-zinc-900/40 backdrop-blur-md border border-white/5 rounded-3xl p-6">
               <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 mb-4 flex items-center gap-2">
                 <GraduationCap size={14} /> Education
               </h4>
               {EDUCATION.map((edu, i) => (
                 <div key={i}>
                   <div className="text-white font-black text-lg leading-tight mb-1 tracking-tight">{edu.school}</div>
                   <div className="text-slate-400 text-sm font-semibold mb-3">{edu.degree}</div>
                   <div className="inline-block px-2 py-1 bg-cyan-500/10 text-cyan-400 text-[10px] md:text-xs font-mono rounded mb-4">{edu.period}</div>
                 </div>
               ))}
             </div>
          </div>
        </div>

        {/* Right Column: Narrative Content */}
        <div className="lg:col-span-8 space-y-16">
          {/* Biography */}
          <section className="bg-zinc-900/20 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/5">
            <h2 className="text-4xl md:text-5xl font-bold mb-10 text-white tracking-tighter flex items-center gap-4">
              <span className="w-2 h-10 bg-gradient-to-b from-cyan-500 to-purple-500 rounded-full"></span>
              Biography
            </h2>
            <div className="prose prose-invert max-w-none">
              <div className="text-slate-300 leading-relaxed font-light whitespace-pre-line text-lg font-sans">
                {USER_INFO.bio.split('\n\n').map((paragraph, idx) => (
                  <RenderWithHighlights key={idx} text={paragraph} />
                ))}
              </div>
            </div>
          </section>

          {/* Professional Experience - Replaces Technical Skills */}
          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-white tracking-tight flex items-center gap-3">
              <Briefcase className="text-cyan-500" size={28} />
              Professional Experience
            </h2>
            <div className="space-y-4">
              {/* Item 1 */}
              <div className="group relative bg-zinc-900/40 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:bg-zinc-900/60 hover:border-cyan-500/30 transition-all duration-300 flex flex-col md:flex-row gap-5">
                 {/* Logo Box */}
                 <div className="shrink-0 w-14 h-14 bg-white p-2 rounded-lg flex items-center justify-center shadow-lg">
                    <img src="https://raw.githubusercontent.com/15717985905/Yimingqin/main/huanan-logo.svg.png" alt="SCUT" className="w-full h-full object-contain" />
                 </div>
                 
                 <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-1">
                       <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">Research Assistant</h3>
                       <span className="text-xs font-mono text-cyan-500/80 bg-cyan-950/30 px-2 py-1 rounded border border-cyan-500/20 mt-2 md:mt-0 w-fit">2025.05 — 2025.08</span>
                    </div>
                    <div className="text-sm text-slate-400 mb-3 font-medium">South China University of Technology</div>
                    <div className="flex flex-wrap gap-2">
                       <span className="text-[10px] uppercase tracking-wider font-mono text-slate-400 bg-white/5 px-2 py-1 rounded border border-white/5">Protein Purification</span>
                       <span className="text-[10px] uppercase tracking-wider font-mono text-slate-400 bg-white/5 px-2 py-1 rounded border border-white/5">Molecular Cloning</span>
                    </div>
                 </div>
              </div>

              {/* Item 2 */}
              <div className="group relative bg-zinc-900/40 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:bg-zinc-900/60 hover:border-cyan-500/30 transition-all duration-300 flex flex-col md:flex-row gap-5">
                 <div className="shrink-0 w-14 h-14 bg-white p-2 rounded-lg flex items-center justify-center shadow-lg">
                    <img src="https://raw.githubusercontent.com/15717985905/Yimingqin/main/SZBL-logo.svg" alt="SZBL" className="w-full h-full object-contain" />
                 </div>
                 <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-1">
                       <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">Summer Intern</h3>
                       <span className="text-xs font-mono text-cyan-500/80 bg-cyan-950/30 px-2 py-1 rounded border border-cyan-500/20 mt-2 md:mt-0 w-fit">2024.07 — 2024.09</span>
                    </div>
                    <div className="text-sm text-slate-400 mb-3 font-medium">Shenzhen Bay Laboratory</div>
                    <div className="flex flex-wrap gap-2">
                       <span className="text-[10px] uppercase tracking-wider font-mono text-slate-400 bg-white/5 px-2 py-1 rounded border border-white/5">Synthetic Biology</span>
                       <span className="text-[10px] uppercase tracking-wider font-mono text-slate-400 bg-white/5 px-2 py-1 rounded border border-white/5">CRISPR</span>
                    </div>
                 </div>
              </div>

              {/* Item 3 */}
              <div className="group relative bg-zinc-900/40 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:bg-zinc-900/60 hover:border-cyan-500/30 transition-all duration-300 flex flex-col md:flex-row gap-5">
                 <div className="shrink-0 w-14 h-14 bg-white p-2 rounded-lg flex items-center justify-center shadow-lg">
                    <img src="https://raw.githubusercontent.com/15717985905/Yimingqin/main/must-logo.png" alt="MUST" className="w-full h-full object-contain" />
                 </div>
                 <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-1">
                       <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">Research & Teaching Assistant</h3>
                       <span className="text-xs font-mono text-cyan-500/80 bg-cyan-950/30 px-2 py-1 rounded border border-cyan-500/20 mt-2 md:mt-0 w-fit">2023.09 — 2023.12</span>
                    </div>
                    <div className="text-sm text-slate-400 mb-3 font-medium">Macao University of Science and Technology</div>
                    <div className="flex flex-wrap gap-2">
                       <span className="text-[10px] uppercase tracking-wider font-mono text-slate-400 bg-white/5 px-2 py-1 rounded border border-white/5">Data Analysis</span>
                       <span className="text-[10px] uppercase tracking-wider font-mono text-slate-400 bg-white/5 px-2 py-1 rounded border border-white/5">SPSS</span>
                    </div>
                 </div>
              </div>
            </div>
          </section>

          {/* Timeline / News */}
          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-10 text-white tracking-tight flex items-center gap-3">
              <Clock className="text-purple-500" size={28} />
              Recent Highlights
            </h2>
            <div className="relative border-l border-white/10 ml-3 space-y-10 pb-4">
              {NEWS.map((item, i) => (
                <div key={i} className="relative pl-8 group">
                  <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-zinc-800 border border-slate-600 rounded-full group-hover:bg-cyan-500 group-hover:border-cyan-500 transition-colors"></div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                    <span className="text-xs font-mono text-cyan-500/80 whitespace-nowrap min-w-[80px] tracking-wider">{item.date}</span>
                    <p className="text-lg text-slate-300 group-hover:text-white transition-colors leading-relaxed font-light font-sans">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
      
      {/* VANILLA JS MAP PLACEHOLDER */}
      <div id="visitor-map-placeholder" className="w-full mt-24 border-t border-cyan-900/30 pt-16 min-h-[500px]"></div>
    </div>
  );

  const renderResearch = () => (
    <div className="min-h-screen pt-36 pb-20 px-4 md:px-12 max-w-7xl mx-auto animate-fade-in-up">
      {/* 1. Vision & Philosophy Section */}
      <div className="mb-32 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-cyan-500 to-transparent opacity-50"></div>
        
        <div className="text-center max-w-4xl mx-auto pt-16 mb-20">
          <QuoteCard text={RESEARCH_QUOTE} className="mb-16" />
        </div>
        
        {/* Research Interest - Left Aligned */}
        <div className="mb-20">
          <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tighter mb-12 border-b border-white/10 pb-6 text-left">
            Research Interest
          </h3>
          <div className="flex flex-wrap justify-start gap-3 mb-10">
            {RESEARCH_INTERESTS.map((interest, i) => (
              <div key={i} className="px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-cyan-400 text-xs font-mono uppercase tracking-[0.15em] hover:bg-cyan-950/30 transition-colors cursor-default">
                {interest}
              </div>
            ))}
          </div>

          <div className="max-w-6xl w-full">
             <p className="text-lg text-slate-300 font-light leading-relaxed whitespace-pre-line text-left font-sans">
               {RESEARCH_DESCRIPTION}
             </p>
          </div>
        </div>
      </div>

      {/* 2. Publications (Visual Cards) */}
      <div className="mb-32">
        <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tighter mb-12 border-b border-white/10 pb-6">
          Publications
        </h3>
        
        <div className="space-y-12">
          {FEATURED_RESEARCH.map((project) => (
            <div key={project.id} className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden flex flex-col md:flex-row hover:shadow-2xl hover:border-cyan-500/30 transition-all duration-300 group">
              
              {/* Left Column (30%) */}
              <div className="w-full md:w-[30%] relative h-56 md:h-auto overflow-hidden bg-black">
                <div className="absolute top-0 left-0 bg-blue-600 text-white px-4 py-1.5 font-bold z-10 text-xs font-mono shadow-md rounded-br-lg">
                  {project.year}
                </div>
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/60 via-transparent to-transparent"></div>
              </div>

              {/* Right Column (70%) */}
              <div className="p-6 md:p-10 flex-1 flex flex-col justify-center bg-white/5 md:bg-transparent">
                <h4 className="text-xl md:text-2xl font-bold text-blue-400 underline decoration-blue-500/40 underline-offset-4 hover:text-blue-300 hover:decoration-blue-400 transition-all mb-4 leading-snug cursor-pointer">
                  {project.title}
                </h4>
                
                <p className="text-slate-300 text-sm mb-4 leading-relaxed font-medium">
                  {project.authors}
                </p>
                
                <p className="text-xs font-mono text-slate-400 mb-6 pb-4 border-b border-white/5 flex items-center flex-wrap gap-2">
                  <span className="text-cyan-500/80 italic underline">{project.journal}</span>
                  {project.citations > 0 && (
                     <>
                       <span className="text-slate-700">|</span>
                       <span>CITATIONS: {project.citations}</span>
                     </>
                  )}
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-sm text-slate-400 font-light">
                  {project.bullets.map((bullet, idx) => (
                    <li key={idx} className="leading-relaxed pl-1 marker:text-cyan-500">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Full List (Standardized Citation Style) */}
      <div className="max-w-5xl mx-auto">
         <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 flex items-center gap-3 tracking-tight">
           <BookOpen className="text-cyan-500" size={28} />
           Full List of Publications
         </h3>
         
         <div className="bg-zinc-900/50 p-8 md:p-10 rounded-2xl border border-white/5 shadow-lg">
           <ol className="list-decimal list-outside ml-6 space-y-6 text-slate-300">
             {PUBLICATIONS.map((pub) => (
               <li key={pub.id} className="pl-2 leading-7 text-sm font-sans font-light">
                 <span className="font-semibold text-slate-200">{pub.authors}</span> ({pub.year}).{' '}
                 <span className="text-white">{pub.title}</span>.{' '}
                 <span className="italic text-cyan-400/90 font-serif">{pub.journal}</span>.
                 {pub.doi && (
                   <>
                     {' '}
                     <a 
                       href={`https://doi.org/${pub.doi}`} 
                       target="_blank" 
                       rel="noreferrer"
                       className="text-cyan-600 hover:text-cyan-400 underline decoration-dotted underline-offset-4 transition-colors ml-1 font-mono text-[0.95em]"
                     >
                       doi:{pub.doi}
                     </a>
                   </>
                 )}
               </li>
             ))}
           </ol>
         </div>
      </div>
    </div>
  );

  const renderStory = () => {
    // Helper to get colors based on theme
    const getThemeColors = (theme: string) => {
      switch(theme) {
        case 'bitter': 
          return {
            text: 'text-amber-500', 
            border: 'border-amber-500', 
            glow: 'shadow-[0_0_20px_rgba(245,158,11,0.4)]',
            bgGlow: 'from-amber-900/20'
          };
        case 'spicy': 
          return {
            text: 'text-rose-500', 
            border: 'border-rose-500', 
            glow: 'shadow-[0_0_20px_rgba(244,63,94,0.4)]',
            bgGlow: 'from-rose-900/20'
          };
        case 'sweet': 
          return {
            text: 'text-orange-100', 
            border: 'border-orange-100', 
            glow: 'shadow-[0_0_20px_rgba(255,237,213,0.4)]',
            bgGlow: 'from-orange-100/10'
          };
        default: 
          return {
            text: 'text-cyan-400', 
            border: 'border-cyan-500', 
            glow: 'shadow-[0_0_20px_rgba(6,182,212,0.4)]',
            bgGlow: 'from-cyan-900/20'
          };
      }
    };

    return (
      <div className="min-h-screen pt-36 pb-20 px-6 md:px-12 max-w-7xl mx-auto animate-fade-in-up">
        {/* 1. Hero: The Inner Monologue */}
        <div className="text-center mb-40 max-w-4xl mx-auto">
          {/* Removed The Code section here */}

          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-10 tracking-tight leading-tight">
            {STORY_HERO.headline}
          </h1>
          
          {STORY_HERO.subtitle && (
            <div className="mb-16 max-w-3xl mx-auto relative p-10 md:p-14 rounded-3xl overflow-hidden bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl group">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/30 via-purple-900/30 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-1000"></div>
              <div className="absolute -top-10 -left-10 text-9xl font-serif text-white/5 select-none z-0">“</div>
              <p className="relative z-10 text-lg md:text-2xl font-mono text-cyan-300 leading-relaxed tracking-wide text-center whitespace-pre-line">
                {STORY_HERO.subtitle}
              </p>
              <div className="absolute -bottom-10 -right-10 text-9xl font-serif text-white/5 select-none z-0">”</div>
              <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-8 rounded-full opacity-80 relative z-10"></div>
            </div>
          )}

          <div className="relative inline-block px-8">
            <p className="text-lg text-slate-300 font-sans leading-relaxed font-light">
              {STORY_HERO.body}
            </p>
          </div>
        </div>

        {/* 2. Timeline: The Flavors of Growth */}
        <div className="relative max-w-5xl mx-auto mb-40">
           <h2 className="text-3xl font-serif text-white mb-24 text-center border-b border-white/10 pb-6 tracking-wide">The Flavors of Growth</h2>
           
           {/* Central Spine */}
           <div className="absolute left-4 md:left-1/2 top-24 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>

           <div className="space-y-32">
             {STORY_TIMELINE.map((node, i) => {
               const colors = getThemeColors(node.theme);
               const isLeft = i % 2 === 0;
               
               return (
                 <div key={node.id} className={`relative flex flex-col md:flex-row gap-8 md:gap-24 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                   
                   {/* Node Dot on Center Line */}
                   <div className={`absolute left-4 md:left-1/2 -translate-x-1/2 w-6 h-6 bg-black border-2 ${colors.border} rounded-full z-10 ${colors.glow} mt-0 md:mt-8`}></div>

                   {/* Empty Space for alignment */}
                   <div className="hidden md:block md:w-1/2"></div>

                   {/* Content Card */}
                   <div className="pl-12 md:pl-0 md:w-1/2">
                     <div className={`relative bg-zinc-900/40 backdrop-blur-md border border-white/5 p-8 md:p-10 rounded-xl overflow-hidden group hover:border-white/20 transition-all duration-700`}>
                        {/* Ambient Glow Background */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${colors.bgGlow} via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
                        
                        <div className={`text-sm font-sans uppercase tracking-[0.2em] mb-4 ${colors.text} font-bold flex items-center gap-3`}>
                          <span className={`w-8 h-px ${colors.border.replace('border', 'bg')}`}></span>
                          {node.tag}
                        </div>
                        <p className="text-slate-300 font-sans leading-relaxed text-lg font-light relative z-10">
                          {node.text}
                        </p>
                     </div>
                   </div>
                 </div>
               );
             })}
           </div>
        </div>

        {/* 3. Grid: Traces of Existence */}
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-serif text-white mb-16 border-b border-white/10 pb-6 tracking-wide">Traces of Existence</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {STORY_TRACES.map((trace) => (
               <div key={trace.id} className="group flex flex-col gap-6">
                  <div className={`aspect-[4/5] w-full ${trace.placeholderColor} rounded-sm overflow-hidden relative border border-white/5 hover:border-white/20 transition-colors shadow-2xl`}>
                    {/* Placeholder content since we don't have images yet */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-40 transition-opacity duration-500">
                      <span className="text-8xl font-serif text-white mix-blend-overlay italic">{trace.title[0]}</span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
                  </div>
                  <div className="text-center px-4">
                    <h3 className="text-xl font-serif text-white mb-3 italic">{trace.title}</h3>
                    <div className="w-8 h-px bg-white/20 mx-auto mb-3"></div>
                    <p className="text-slate-400 font-sans text-sm leading-relaxed font-light tracking-wide">{trace.caption}</p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    );
  };

  const renderDownloads = () => (
    <div className="min-h-screen pt-36 pb-20 px-6 md:px-12 max-w-5xl mx-auto animate-fade-in-up">
      <div className="flex items-end justify-between mb-16 border-b border-white/10 pb-6">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tighter mb-2">Data & Assets</h2>
          <p className="text-slate-400 text-lg font-light">Access public research materials and documents.</p>
        </div>
        <div className="hidden md:block text-right">
           <div className="text-xs font-mono text-cyan-500 tracking-wider">SECURE CONNECTION ESTABLISHED</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DOWNLOADS.map((item) => (
          <div key={item.id} className="group bg-zinc-900/40 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-zinc-900/80 hover:border-cyan-500/40 transition-all duration-300 flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-zinc-800 rounded-lg text-slate-300 group-hover:text-cyan-400 group-hover:bg-cyan-950/30 transition-colors">
                <FileText size={24} strokeWidth={1.5} />
              </div>
              <span className="text-[10px] font-mono text-slate-500 border border-slate-800 px-2 py-1 rounded uppercase tracking-wide">{item.type}</span>
            </div>
            
            <div className="flex-1">
              <h4 className="text-lg font-bold text-white mb-2 truncate group-hover:text-cyan-200 transition-colors" title={item.name}>{item.name}</h4>
              <p className="text-slate-400 text-xs leading-relaxed mb-4 line-clamp-3">{item.description}</p>
            </div>

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
              <span className="text-xs text-slate-500 font-mono">{item.size}</span>
              <button className="flex items-center gap-2 text-xs font-bold text-white bg-white/10 hover:bg-cyan-600 px-3 py-1.5 rounded-lg transition-all tracking-wide">
                DOWNLOAD <Download size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContact = () => (
    <div className="min-h-screen pt-36 pb-20 px-6 md:px-12 max-w-6xl mx-auto animate-fade-in-up">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        <div className="space-y-12">
           <div>
             <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-8">Let's <span className="text-cyan-400">Collaborate</span></h2>
             <p className="text-slate-300 text-xl font-light leading-relaxed">
               Open to discussing protein design challenges, synthetic biology innovations, or the future of sustainable food systems.
             </p>
           </div>
           
           <div className="space-y-6">
              <a href={`mailto:${USER_INFO.email}`} className="flex items-center gap-6 p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-cyan-500/30 transition-all group">
                <div className="p-4 bg-zinc-900 rounded-full text-cyan-400 group-hover:scale-110 transition-transform">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-[0.2em] mb-1 font-mono">Email</div>
                  <div className="text-xl text-white font-medium">{USER_INFO.email}</div>
                </div>
              </a>
              
              <div className="flex items-center gap-6 p-6 bg-white/5 border border-white/10 rounded-2xl">
                <div className="p-4 bg-zinc-900 rounded-full text-purple-400">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-[0.2em] mb-1 font-mono">Lab Location</div>
                  <div className="text-lg text-white">Faculty of Medicine, Macau UST</div>
                </div>
              </div>
           </div>
        </div>

        <div className="bg-zinc-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
          <h3 className="text-3xl font-bold mb-8 text-white tracking-tight">Send a Message</h3>
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="group">
              <input type="text" className="w-full bg-transparent border-b border-slate-700 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-600 font-light text-lg" placeholder="Your Name" />
            </div>
            <div className="group">
              <input type="email" className="w-full bg-transparent border-b border-slate-700 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-600 font-light text-lg" placeholder="Your Email" />
            </div>
            <div className="group">
              <textarea rows={4} className="w-full bg-transparent border-b border-slate-700 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-600 font-light text-lg resize-none" placeholder="Tell me about your project..."></textarea>
            </div>
            
            <div className="pt-4">
              <button className="group w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-cyan-400 hover:text-white transition-all flex items-center justify-center gap-2 text-lg">
                Send Message
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-black text-white min-h-screen relative font-sans selection:bg-cyan-500/30">
      {/* Background Logic: Video on Home, Molecular Canvas elsewhere */}
      {currentPage === Page.HOME ? <VideoBackground /> : <MolecularBackground />}
      
      <Navigation currentPage={currentPage} setPage={setCurrentPage} />
      
      <main className="transition-all duration-500">
        {currentPage === Page.HOME && renderHome()}
        {currentPage === Page.ABOUT && renderAbout()}
        {currentPage === Page.RESEARCH && renderResearch()}
        {currentPage === Page.STORY && renderStory()}
        {currentPage === Page.DOWNLOADS && renderDownloads()}
        {currentPage === Page.CONTACT && renderContact()}
      </main>

      <ChatWidget />
    </div>
  );
};

export default App;

