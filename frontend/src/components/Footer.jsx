import React from 'react';
import { Link } from 'react-router-dom';
import { Film, Heart, ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-24 border-t border-slate-800/80 bg-[#07090f] text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow">
                <Film className="w-5 h-5 text-white" />
              </div>
              <span className="font-extrabold text-xl tracking-wider font-sans text-white">
                THAMIZH CINE<span className="text-brand-500">PULSE</span>
              </span>
            </Link>
            <p className="text-slate-400 text-xs sm:text-sm max-w-md leading-relaxed">
              A modern, full-stack cinematic movie application powered by Real-Time TMDB data, Node.js, Express, React, and Tailwind CSS.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-slate-100 text-sm mb-3 uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2 text-xs font-medium">
              <li><Link to="/category/trending" className="hover:text-brand-400 transition-colors">Trending Movies</Link></li>
              <li><Link to="/category/popular" className="hover:text-brand-400 transition-colors">Popular Movies</Link></li>
              <li><Link to="/category/top-rated" className="hover:text-brand-400 transition-colors">Top Rated Movies</Link></li>
              <li><Link to="/category/upcoming" className="hover:text-brand-400 transition-colors">Upcoming Releases</Link></li>
              <li><Link to="/watchlist" className="hover:text-brand-400 transition-colors">My Watchlist</Link></li>
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="font-bold text-slate-100 text-sm mb-3 uppercase tracking-wider">Powered By</h4>
            <ul className="space-y-2 text-xs font-medium">
              <li className="flex items-center gap-1.5 text-slate-400">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span>React.js + Vite</span>
              </li>
              <li className="flex items-center gap-1.5 text-slate-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Node.js + Express.js</span>
              </li>
              <li className="flex items-center gap-1.5 text-slate-400">
                <span className="w-2 h-2 rounded-full bg-cyan-500" />
                <span>Tailwind CSS</span>
              </li>
              <li className="flex items-center gap-1.5 text-slate-400">
                <a href="https://www.themoviedb.org/" target="_blank" rel="noreferrer" className="hover:text-white flex items-center gap-1">
                  <span>TMDB Real-time API</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Thamizh CinePulse Movie Hub. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 fill-brand-600 text-brand-600 inline" />
            <span>for Cinema Lovers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
