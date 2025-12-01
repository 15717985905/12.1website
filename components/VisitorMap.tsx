
import React, { useEffect, useState } from 'react';
import { Map, Activity, Globe, Wifi } from 'lucide-react';

// --- MOCK DATA SECTION ---
// This simulates the data structure you would receive from a backend.
interface Visitor {
  id: number;
  lat: number;
  lng: number;
  city: string;
  country: string;
}

const MOCK_VISITORS: Visitor[] = [
  { id: 1, lat: 40.7128, lng: -74.0060, city: 'New York', country: 'USA' }, // NY
  { id: 2, lat: 51.5074, lng: -0.1278, city: 'London', country: 'UK' },     // London
  { id: 3, lat: 35.6762, lng: 139.6503, city: 'Tokyo', country: 'Japan' },  // Tokyo
  { id: 4, lat: 22.3193, lng: 114.1694, city: 'Hong Kong', country: 'CN' }, // HK
  { id: 5, lat: -33.8688, lng: 151.2093, city: 'Sydney', country: 'AU' },   // Sydney
  { id: 6, lat: 48.8566, lng: 2.3522, city: 'Paris', country: 'France' },   // Paris
  { id: 7, lat: 37.7749, lng: -122.4194, city: 'San Francisco', country: 'USA' }, // SF
];

const VisitorMap: React.FC = () => {
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [totalCount, setTotalCount] = useState(12450);

  useEffect(() => {
    // --- API INTEGRATION POINT ---
    // TODO: To make this real-time, replace the logic below with a fetch call.
    // Example:
    // fetch('https://your-project.supabase.co/rest/v1/visitors?select=*', {
    //   headers: { apikey: process.env.REACT_APP_SUPABASE_KEY }
    // })
    // .then(res => res.json())
    // .then(data => setVisitors(data));

    // Simulating data loading
    setVisitors(MOCK_VISITORS);

    // Simulating live counter updates
    const interval = setInterval(() => {
      setTotalCount(prev => prev + Math.floor(Math.random() * 2));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Helper to convert Lat/Lng to SVG coordinates (Equirectangular projection)
  // Map dimensions: 800 x 400
  const project = (lat: number, lng: number) => {
    const x = (lng + 180) * (800 / 360);
    const y = ((-1 * lat) + 90) * (400 / 180);
    return { x, y };
  };

  return (
    <div className="w-full mt-16 border-t border-cyan-900/30 pt-16">
      <div className="bg-slate-900/80 backdrop-blur-md border border-cyan-500/20 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.1)]">
        
        {/* Header / Dashboard */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 border-b border-cyan-500/20 bg-slate-950/50">
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <div className="p-2 bg-cyan-950/50 rounded-lg border border-cyan-500/30">
              <Globe className="text-cyan-400 animate-pulse" size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-widest uppercase font-mono">Global Traffic</h3>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
                <span className="text-xs text-cyan-500 font-mono">SYSTEM ONLINE</span>
              </div>
            </div>
          </div>

          <div className="flex gap-8">
            <div className="text-right">
              <div className="text-xs text-slate-500 uppercase tracking-wider font-mono">Total Visitors</div>
              <div className="text-2xl font-bold text-white font-mono">{totalCount.toLocaleString()}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-500 uppercase tracking-wider font-mono">Active Nodes</div>
              <div className="text-2xl font-bold text-cyan-400 font-mono">{visitors.length}</div>
            </div>
          </div>
        </div>

        {/* Map Visualizer */}
        <div className="relative w-full aspect-[2/1] bg-slate-950 overflow-hidden group">
          
          {/* Decorative Grid */}
          <div className="absolute inset-0" 
               style={{ 
                 backgroundImage: 'linear-gradient(rgba(6,182,212,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.1) 1px, transparent 1px)', 
                 backgroundSize: '40px 40px',
                 opacity: 0.2
               }}>
          </div>
          
          {/* Scanning Line Animation */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent h-[10%] w-full animate-[float_4s_linear_infinite] pointer-events-none"></div>

          <svg viewBox="0 0 800 400" className="w-full h-full relative z-10 opacity-60">
            {/* Simplified World Map Silhouette */}
            <path 
              d="M150,70 Q200,50 250,80 T350,120 T450,100 T550,80 T650,100 T750,80 V320 Q700,350 600,330 T450,350 T300,330 T150,350 Z" 
              fill="none" 
              stroke="rgba(6,182,212,0.2)" 
              strokeWidth="2"
              className="hidden" // Hiding the rough path, focusing on dots and grid for Sci-Fi feel
            />
            {/* Abstract Land Masses (Stylized) */}
            <rect x="140" y="80" width="180" height="120" rx="20" fill="rgba(255,255,255,0.03)" />
            <rect x="360" y="60" width="220" height="100" rx="20" fill="rgba(255,255,255,0.03)" />
            <rect x="420" y="180" width="140" height="140" rx="20" fill="rgba(255,255,255,0.03)" />
            <rect x="620" y="200" width="100" height="100" rx="20" fill="rgba(255,255,255,0.03)" />

            {/* Visitor Dots */}
            {visitors.map((v) => {
              const { x, y } = project(v.lat, v.lng);
              return (
                <g key={v.id} className="cursor-pointer hover:opacity-100 transition-opacity">
                  <circle cx={x} cy={y} r="3" fill="#22d3ee" className="animate-pulse" />
                  <circle cx={x} cy={y} r="8" stroke="#22d3ee" strokeWidth="1" fill="none" className="animate-ping opacity-75" style={{ animationDuration: '3s' }} />
                  {/* Tooltip on hover (SVG title) */}
                  <title>{`${v.city}, ${v.country}`}</title>
                </g>
              );
            })}
          </svg>

          {/* Location List Overlay */}
          <div className="absolute bottom-4 left-4 p-4 bg-slate-900/90 border border-cyan-500/30 rounded-xl backdrop-blur-md max-w-[200px]">
            <div className="text-[10px] text-cyan-500 font-mono mb-2 uppercase tracking-wider border-b border-cyan-900/50 pb-1">Top Sources</div>
            <ul className="space-y-1">
              {visitors.slice(0, 3).map((v) => (
                <li key={v.id} className="flex justify-between text-xs text-slate-300 font-mono">
                  <span>{v.city}</span>
                  <span className="text-cyan-600">REQ_OK</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisitorMap;
