import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Home, BookOpen, ShieldAlert, Play } from 'lucide-react';
import { SEO } from '../components/SEO';
import { sound } from '../utils/audio';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto relative z-10 text-center">
      <SEO
        title="Page Not Found (404) | Ludo Dethroned 5 Way & 4 Way Two Dice"
        description="The requested page could not be found. Return to the Ludo Dethroned homepage, rules, or 5-Way and 4-Way arenas."
        noindex
      />

      <div className="p-8 sm:p-12 rounded-3xl bg-[#02070A]/85 border-2 border-[#FC734D]/45 backdrop-blur-md shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FC734D]/12 via-transparent to-[#0297DE]/14 pointer-events-none" />
        <div className="relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#05121d]/90 border border-[#FC734D]/60 text-[#FC734D] text-xs font-mono font-black tracking-widest uppercase">
            <AlertTriangle className="w-4 h-4" />
            <span>ERROR 404 • SQUARE NOT FOUND</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-['Chakra_Petch'] text-white uppercase tracking-tight">
            Page <span className="text-[#FC734D]">Not Found</span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base font-['Outfit'] font-medium max-w-xl mx-auto leading-relaxed">
            This route does not exist on the Ludo Dethroned board. Choose a verified destination below to continue exploring rules or launching a match.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              onClick={() => sound.playClick(450)}
              className="px-5 py-3 rounded-2xl bg-[#0297DE] hover:bg-[#0284c7] text-white font-['Chakra_Petch'] font-black text-sm uppercase tracking-wider inline-flex items-center gap-2 transition-all"
            >
              <Home className="w-4 h-4" />
              <span>Return Home</span>
            </Link>

            <Link
              to="/play-5-way"
              onClick={() => sound.playClick(500)}
              className="px-5 py-3 rounded-2xl bg-[#FC734D] hover:bg-[#ff8866] text-[#02070A] font-['Chakra_Petch'] font-black text-sm uppercase tracking-wider inline-flex items-center gap-2 transition-all"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Play 5 Way</span>
            </Link>

            <Link
              to="/how-to-play"
              onClick={() => sound.playClick(450)}
              className="px-5 py-3 rounded-2xl bg-[#05121d]/85 hover:bg-[#05121d] border border-[#0297DE]/40 text-slate-100 font-['Chakra_Petch'] font-black text-sm uppercase tracking-wider inline-flex items-center gap-2 transition-all"
            >
              <BookOpen className="w-4 h-4 text-[#0297DE]" />
              <span>How to Play</span>
            </Link>

            <Link
              to="/rules"
              onClick={() => sound.playClick(450)}
              className="px-5 py-3 rounded-2xl bg-[#05121d]/85 hover:bg-[#05121d] border border-[#0297DE]/40 text-slate-100 font-['Chakra_Petch'] font-black text-sm uppercase tracking-wider inline-flex items-center gap-2 transition-all"
            >
              <ShieldAlert className="w-4 h-4 text-[#FC734D]" />
              <span>12 Rules</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
