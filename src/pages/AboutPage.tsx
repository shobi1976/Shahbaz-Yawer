import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { UserCheck, Flame, Globe, Crown, ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import { RelatedPages } from '../components/RelatedPages';
import { WORLD_20_LANGUAGES, ESSAY_TRANSLATIONS, LanguageOption } from '../data/essayTranslations';
import { sound } from '../utils/audio';

export const AboutPage: React.FC = () => {
  const [selectedLang, setSelectedLang] = useState<string>('en');

  const currentLangObj: LanguageOption = WORLD_20_LANGUAGES.find(l => l.code === selectedLang) || WORLD_20_LANGUAGES[0];
  const t = ESSAY_TRANSLATIONS[selectedLang] || ESSAY_TRANSLATIONS.en;
  const isRTL = currentLangObj.dir === 'rtl';

  const handleLangChange = (code: string) => {
    sound.playClick(450);
    setSelectedLang(code);
  };

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      <SEO
        title="About Ludo Dethroned 5 Way & 4 Way Two Dice | 3D Ludo-style strategy game"
        description="Learn about Ludo Dethroned 5 Way & 4 Way Two Dice, a 3D Ludo-style strategy game. Discover the 5 Way & 4 Way matrix, two-dice mechanics, creator vision, and anti-leader philosophy."
        canonicalPath="/about"
      />

      {/* Header & Single H1 — Unified Midnight Black Frosted Glass Header Card */}
      <div className="text-center mb-12 p-6 sm:p-10 rounded-3xl bg-[#02070A]/80 hover:bg-[#05121d]/88 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl relative overflow-hidden transition-all">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0297DE]/14 via-transparent to-[#FC734D]/12 pointer-events-none opacity-85" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#05121d]/85 backdrop-blur-sm border border-[#0297DE]/60 text-[#0297DE] text-xs font-mono font-black tracking-widest uppercase mb-4 shadow-xs">
            <UserCheck className="w-4 h-4 text-[#0297DE]" />
            <span>ORIGINS & VISION • OFFICIAL BACKGROUND</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-['Chakra_Petch'] text-white uppercase tracking-tight leading-tight">
            About <span className="text-[#FC734D]">Ludo Dethroned 5 Way & 4 Way Two Dice</span>
          </h1>

          <p className="text-slate-300 font-medium text-sm sm:text-base mt-3 leading-relaxed font-['Outfit'] max-w-3xl mx-auto">
            Played on a 3D board with 3D tokens and animated 3D dice.
          </p>

          <p className="text-slate-300 font-medium text-sm sm:text-base mt-2 leading-relaxed font-['Outfit'] max-w-3xl mx-auto">
            The official background, philosophy, and architectural vision behind the world's first 3D 5 Way &amp; 4 Way board game with two dice.
          </p>
        </div>
      </div>

      {/* Core Overview Card (Midnight Black Frosted Glass) */}
      <div className="mb-14 p-6 sm:p-10 rounded-3xl bg-[#02070A]/80 hover:bg-[#05121d]/88 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl space-y-6 relative overflow-hidden transition-all">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0297DE]/12 via-transparent to-[#FC734D]/10 pointer-events-none opacity-80" />
        <div className="relative z-10 flex items-center gap-3">
          <Crown className="w-6 h-6 text-[#FC734D]" />
          <h2 className="text-xl sm:text-2xl font-black font-['Chakra_Petch'] text-white uppercase tracking-wider">
            Game Overview & Architecture
          </h2>
        </div>

        <p className="relative z-10 text-white text-base sm:text-lg leading-relaxed font-['Outfit'] font-bold">
          Ludo Dethroned 5 Way &amp; 4 Way Two Dice brings together two intense 3D Ludo-style strategy games—5-Way (5 players) and 4-Way (4 players, featuring a built-in 2-Way 1v1 option inside 4-Way)—played with two dice, where the first player to place all four tokens onto their coloured home path (or choose Gul or Pass? at Centre Home) wins immediately.
        </p>

        <p className="relative z-10 text-slate-300 text-sm sm:text-base leading-relaxed font-['Outfit'] font-medium">
          The 5-Way arena hosts five empires (Blue, Orange, Green, Red, and Yellow) across a 64-square outer ring (0–63 open + 5 coloured home squares + 1 Centre Home = 70 total steps), while the 4-Way game supports 4 players (plus the 2-Way option) on a 52-square shared outer ring (0–50 open + 5 coloured home squares + 1 Centre Home = 57 total steps)—powered by 3D tokens with procedural synth voices, animated dual dice, Voice Rooms &amp; Private Whispers, and 20 supported languages.
        </p>

        <div className="relative z-10 p-4 rounded-2xl bg-[#05121d]/85 backdrop-blur-sm border border-[#0297DE]/35 font-mono text-xs sm:text-sm text-slate-200 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div>
            Official domain: <strong className="text-[#0297DE]">https://ludodethroned.com</strong>
          </div>
          <div className="text-[#FC734D] font-bold">
            5-Way • 4-Way (incl. 2-Way Option) • 4 Tokens Each • Two Dice
          </div>
        </div>

        {/* 5 Factions Highlights — High-Contrast Battlefield Glass */}
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
          <div className="p-3 rounded-xl bg-blue-500/20 border-2 border-blue-400/75 text-center backdrop-blur-sm">
            <span className="font-mono text-xs font-black text-blue-200">BLUE WING</span>
          </div>
          <div className="p-3 rounded-xl bg-orange-500/20 border-2 border-orange-400/75 text-center backdrop-blur-sm">
            <span className="font-mono text-xs font-black text-orange-200">ORANGE WING</span>
          </div>
          <div className="p-3 rounded-xl bg-emerald-500/20 border-2 border-emerald-400/75 text-center backdrop-blur-sm">
            <span className="font-mono text-xs font-black text-emerald-200">GREEN WING</span>
          </div>
          <div className="p-3 rounded-xl bg-rose-500/20 border-2 border-rose-400/75 text-center backdrop-blur-sm">
            <span className="font-mono text-xs font-black text-rose-200">RED WING</span>
          </div>
          <div className="col-span-2 sm:col-span-1 p-3 rounded-xl bg-amber-400/20 border-2 border-amber-400/80 text-center backdrop-blur-sm">
            <span className="font-mono text-xs font-black text-amber-200">YELLOW WING</span>
          </div>
        </div>
      </div>

      {/* Multilingual Selector — Midnight Black Frosted Glass */}
      <div className="mb-14 p-4 sm:p-6 rounded-3xl bg-[#02070A]/80 hover:bg-[#05121d]/88 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl transition-all">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-[#05121d]/85 backdrop-blur-sm border border-[#0297DE]/60 text-[#0297DE] shadow-xs">
              <Globe className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-sm sm:text-base font-black font-['Chakra_Petch'] text-white uppercase tracking-wider">
                GLOBAL COMPENDIUM • ALL 20 GAME LANGUAGES
              </h3>
              <p className="text-xs text-slate-400 font-mono font-bold">
                Read the philosophical essay in any of our 20 native languages
              </p>
            </div>
          </div>
          <div className="text-xs font-mono font-bold text-slate-200 px-3 py-1 rounded-full bg-[#05121d]/85 backdrop-blur-sm border border-[#0297DE]/35 shadow-xs">
            CURRENT LOCALE: <strong className="text-[#FC734D]">{currentLangObj.nativeName} ({currentLangObj.name})</strong>
          </div>
        </div>

        {/* 20 Language Buttons Bar */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-2 scrollbar-none">
          {WORLD_20_LANGUAGES.map((lang) => {
            const isSelected = lang.code === selectedLang;
            return (
              <button
                key={lang.code}
                onClick={() => handleLangChange(lang.code)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 border backdrop-blur-sm ${
                  isSelected
                    ? 'bg-[#0297DE] text-white border-[#0297DE] shadow-[0_0_15px_rgba(2,151,222,0.48)] scale-105'
                    : 'bg-[#05121d]/75 hover:bg-[#05121d] text-slate-200 border-[#0297DE]/25 hover:border-[#0297DE]'
                }`}
              >
                <span>{lang.flag}</span>
                <span>{lang.nativeName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Part I Essay — Midnight Black Frosted Glass */}
      <article 
        className={`mb-16 p-6 sm:p-12 rounded-3xl bg-[#02070A]/80 hover:bg-[#05121d]/88 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl relative overflow-hidden transition-all ${isRTL ? 'text-right' : 'text-left'}`}
        dir={currentLangObj.dir}
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0297DE]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FC734D]/12 rounded-full blur-3xl pointer-events-none" />
        
        <header className="mb-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#05121d]/85 backdrop-blur-sm border border-[#FC734D]/65 text-[#FC734D] text-xs font-mono font-black tracking-widest uppercase mb-3 shadow-xs">
            <Flame className="w-3.5 h-3.5 text-[#FC734D]" />
            <span>THE PHILOSOPHICAL ESSAY</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black font-['Chakra_Petch'] text-white uppercase leading-tight">
            {t.part1Title}
          </h2>
          <p className="text-[#0297DE] text-xs sm:text-sm font-mono mt-2 italic font-bold">
            {t.part1Subtitle}
          </p>
        </header>

        <div className="prose max-w-none text-slate-200 text-sm sm:text-base leading-relaxed space-y-5 font-['Outfit'] font-medium relative z-10">
          <p className="p-4 italic bg-[#05121d]/80 backdrop-blur-sm rounded-xl text-white font-bold border border-[#0297DE]/45">
            {t.part1Body1}
          </p>
          <p className="font-bold text-white text-base sm:text-lg">
            {t.part1Body3}
          </p>
          <div className="pt-3 border-t border-[#0297DE]/25 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-slate-300 font-mono font-bold m-0">
              Full four-part manifesto, 12 canonical rules &amp; comparative matrix available in all 20 native languages.
            </p>
            <Link
              to="/global-compendium"
              onClick={() => sound.playClick(500)}
              className="px-5 py-2.5 rounded-xl bg-[#0297DE] hover:bg-[#0284c7] text-white font-['Chakra_Petch'] font-black text-xs sm:text-sm uppercase tracking-wider no-underline inline-flex items-center gap-2 transition-all"
            >
              <span>Read Full Global Compendium</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>

      {/* Related Pages Block */}
      <RelatedPages currentPath="/about" />
    </div>
  );
};
