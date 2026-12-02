import React, { useState } from 'react';
import { Crown, BookOpen, ChevronDown, ChevronUp, Copy, Check, Sparkles, Globe } from 'lucide-react';
import { WORLD_20_LANGUAGES, ESSAY_TRANSLATIONS, LanguageOption } from '../data/essayTranslations';
import { sound } from '../utils/audio';

interface DeveloperDispatchProps {
  selectedLang?: string;
  onSelectLang?: (code: string) => void;
}

export const DeveloperDispatch: React.FC<DeveloperDispatchProps> = ({
  selectedLang,
  onSelectLang,
}) => {
  const [internalLang, setInternalLang] = useState<string>('en');
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeLang = selectedLang ?? internalLang;
  const currentLangObj: LanguageOption =
    WORLD_20_LANGUAGES.find((l) => l.code === activeLang) || WORLD_20_LANGUAGES[0];
  const t = ESSAY_TRANSLATIONS[activeLang] || ESSAY_TRANSLATIONS.en;
  const d = t.dispatch;
  const isRTL = currentLangObj.dir === 'rtl';

  const handleLangChange = (code: string) => {
    sound.playClick(450);
    if (onSelectLang) {
      onSelectLang(code);
    } else {
      setInternalLang(code);
    }
  };

  const toggleOpen = () => {
    sound.playClick(isOpen ? 380 : 520);
    setIsOpen(!isOpen);
  };

  const copyDispatch = () => {
    sound.playClick(600);
    const text = `LUDO DETHRONED 5 WAY & 4 WAY TWO DICE — ${d.badge}
${d.title}
Author: Shahbaz Yawer Khan (Creator & Lead Developer)
Official Site: https://ludodethroned.com

"${d.quote}" — ${d.quoteSub}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      id="developer-dispatch"
      dir={currentLangObj.dir}
      className={`w-full max-w-7xl mx-auto my-10 rounded-3xl border-2 border-[#0297DE]/30 bg-[#02070A]/82 hover:bg-[#05121d]/88 p-6 sm:p-8 shadow-2xl relative overflow-hidden backdrop-blur-md transition-all ${
        isRTL ? 'text-right' : 'text-left'
      }`}
    >
      {/* Midnight Black Dual-Bloom Specular Sheen */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0297DE]/12 via-transparent to-[#FC734D]/10 pointer-events-none opacity-85" />

      {/* Header Banner */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#0297DE]/25">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#05121d]/85 backdrop-blur-sm border border-[#0297DE]/65 text-[#0297DE] font-mono text-xs font-black uppercase tracking-wider">
              <Crown className="w-3.5 h-3.5 text-[#FC734D]" />
              <span>{d.badge}</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#05121d]/85 backdrop-blur-sm border border-[#FC734D]/65 text-[#FC734D] text-[11px] font-black">
              <Globe className="w-3 h-3 text-[#FC734D]" />
              <span>
                {currentLangObj.flag} {currentLangObj.nativeName}
              </span>
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white font-['Chakra_Petch'] tracking-wide">
            {d.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 font-medium font-['Outfit']">
            By <strong className="text-white">Shahbaz Yawer Khan</strong>, Creator &amp; Lead Developer •{' '}
            <span className="text-[#0297DE] font-mono font-bold">https://ludodethroned.com</span>
          </p>
        </div>

        {/* Action Buttons */}
        <div dir="ltr" className="flex items-center gap-3 shrink-0">
          <button
            onClick={copyDispatch}
            className="px-3.5 py-2 rounded-xl bg-[#05121d]/85 hover:bg-[#05121d] backdrop-blur-sm border border-[#0297DE]/35 hover:border-[#0297DE] text-slate-100 text-xs font-mono font-black flex items-center gap-2 transition-all cursor-pointer shadow-xs"
            title="Copy Dispatch Summary"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#FC734D]" /> : <Copy className="w-3.5 h-3.5 text-[#0297DE]" />}
            <span>{copied ? 'COPIED!' : 'SHARE'}</span>
          </button>

          <button
            onClick={toggleOpen}
            className="px-5 py-2.5 rounded-xl bg-[#FC734D] hover:bg-[#ff8866] text-[#02070A] font-black text-xs sm:text-sm font-mono tracking-wider flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(252,115,77,0.45)] cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-[#02070A]" />
            <span>{isOpen ? 'COLLAPSE LETTER' : 'READ LETTER'}</span>
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Quick Summary Teaser when collapsed */}
      {!isOpen && (
        <div className="relative z-10 pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm font-['Outfit'] text-slate-300 font-medium">
          <p className="leading-relaxed">
            <strong className="text-white font-black">{d.quote}</strong> — {d.teaser}
          </p>
          <button
            onClick={toggleOpen}
            className="text-[#0297DE] hover:text-[#FC734D] font-mono font-black shrink-0 flex items-center gap-1 cursor-pointer transition-colors"
          >
            Read Creator&apos;s Letter &rarr;
          </button>
        </div>
      )}

      {/* Expanded Full Article — Human-Style Letter Across All 20 Languages */}
      {isOpen && (
        <div className="relative z-10 mt-6 pt-6 border-t border-[#0297DE]/25 space-y-8 text-slate-200 font-['Outfit'] text-sm sm:text-base leading-relaxed animate-in fade-in duration-300">
          {/* Compact 20-Language Selector inside Dispatch */}
          <div dir="ltr" className="p-3.5 rounded-2xl bg-[#05121d]/85 border border-[#0297DE]/30">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="text-[11px] font-mono font-black uppercase tracking-wider text-[#0297DE] flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" />
                <span>Read Letter in 20 Languages</span>
              </span>
              <span className="text-[11px] font-mono font-bold text-[#FC734D]">
                {currentLangObj.flag} {currentLangObj.nativeName}
              </span>
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {WORLD_20_LANGUAGES.map((lang) => {
                const isSelected = lang.code === activeLang;
                return (
                  <button
                    key={lang.code}
                    onClick={() => handleLangChange(lang.code)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1 border ${
                      isSelected
                        ? 'bg-[#0297DE] text-white border-[#0297DE] shadow-[0_0_10px_rgba(2,151,222,0.45)]'
                        : 'bg-[#02070A]/75 hover:bg-[#05121d] text-slate-300 border-[#0297DE]/25 hover:border-[#0297DE]'
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.nativeName}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Human-Style Letter Body */}
          <div className="space-y-4 font-medium">
            <h3 className="text-lg sm:text-xl font-black text-white font-['Chakra_Petch']">
              {d.greeting}
            </h3>
            <p>{d.body1}</p>
            <p>{d.body2}</p>
            <p>{d.body3}</p>

            {/* Core Manifesto Callout */}
            <div className="my-6 p-5 sm:p-6 rounded-2xl bg-[#05121d]/90 backdrop-blur-md border-2 border-[#FC734D]/75 shadow-lg">
              <p className="text-base sm:text-xl font-black text-[#FC734D] font-['Chakra_Petch'] italic tracking-wide">
                &ldquo;{d.quote}&rdquo;
              </p>
              <p className="text-xs sm:text-sm text-[#0297DE] mt-1.5 font-mono font-bold">
                — {d.quoteSub}
              </p>
            </div>

            <p>{d.body4}</p>
          </div>

          {/* Key Pillars Quick Grid (English reference specs) */}
          <div dir="ltr" className="space-y-4 text-left">
            <h3 className="text-lg sm:text-xl font-black text-white font-['Chakra_Petch'] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#0297DE]" />
              How That Philosophy Plays Out on the Board
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#05121d]/80 hover:bg-[#05121d] backdrop-blur-sm border border-[#0297DE]/30 transition-all">
                <div className="flex items-center gap-2 text-[#0297DE] font-black font-mono text-sm mb-2">
                  <span className="w-6 h-6 rounded-full bg-[#0297DE]/20 flex items-center justify-center text-xs">1</span>
                  5-Way &amp; 4-Way (with 2-Way Option)
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-medium leading-normal">
                  Two full games: <strong className="text-white">5-Way</strong> (Blue, Orange, Green, Red, Yellow on a 64-square ring) and <strong className="text-white">4-Way</strong> (52-square track with a built-in <strong className="text-white">2-Way 1v1 option</strong> inside 4-Way).
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#05121d]/80 hover:bg-[#05121d] backdrop-blur-sm border border-[#0297DE]/30 transition-all">
                <div className="flex items-center gap-2 text-[#FC734D] font-black font-mono text-sm mb-2">
                  <span className="w-6 h-6 rounded-full bg-[#FC734D]/20 flex items-center justify-center text-xs">2</span>
                  Dual Dice &amp; Lone Token Sum
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-medium leading-normal">
                  Every roll gives <strong className="text-white">two dice</strong>. Split them across 2+ tokens, or send 1 Lone Token by their full combined sum—required to enter your coloured home path or reach <strong className="text-white">&quot;Gul or Pass?&quot;</strong>.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#05121d]/80 hover:bg-[#05121d] backdrop-blur-sm border border-[#0297DE]/30 transition-all">
                <div className="flex items-center gap-2 text-[#0297DE] font-black font-mono text-sm mb-2">
                  <span className="w-6 h-6 rounded-full bg-[#0297DE]/20 flex items-center justify-center text-xs">3</span>
                  Compulsory Capture &amp; Stack Shields
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-medium leading-normal">
                  Start &amp; Star squares are safe; 2–4 friendly tokens form a shield (<strong className="text-white">myCount &gt;= otherCount</strong>). Skipping a mandatory capture sends non-capturing option tokens back to base—even onto the home path.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#05121d]/80 hover:bg-[#05121d] backdrop-blur-sm border border-[#0297DE]/30 transition-all">
                <div className="flex items-center gap-2 text-[#FC734D] font-black font-mono text-sm mb-2">
                  <span className="w-6 h-6 rounded-full bg-[#FC734D]/20 flex items-center justify-center text-xs">4</span>
                  Lucky 7 Surge, Golden Star &amp; Auto-Play
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-medium leading-normal">
                  When 0 tokens are on the open track and at least 1 is in base, rolling <strong className="text-white">7</strong> upgrades to <strong className="text-white">6+6 + Extra Turn</strong>. Pair it with your once-per-match <strong className="text-white">Golden Star</strong> Wish and 60s/90s/120s/Off Auto-Play timers.
                </p>
              </div>
            </div>
          </div>

          {/* Signoff */}
          <div className="pt-6 border-t border-[#0297DE]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="font-['Chakra_Petch'] font-black text-white text-base">
                {d.signoff}
              </p>
              <p className="text-sm font-black text-[#FC734D] mt-1.5">
                Shahbaz Yawer Khan
              </p>
              <p className="text-xs font-mono font-bold text-slate-400">
                Creator &amp; Lead Developer, Ludo Dethroned 5 Way &amp; 4 Way Two Dice
              </p>
            </div>

            <div dir="ltr" className="flex flex-col sm:items-end gap-1.5 font-mono text-xs text-slate-400">
              <span className="text-[#0297DE] font-black">https://ludodethroned.com</span>
              <span className="font-bold">Official Game Website</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

