import React from 'react';
import { Link } from 'react-router-dom';
import { Dices, ShieldAlert, Users, Globe, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { SEO } from '../components/SEO';
import { RelatedPages } from '../components/RelatedPages';
import { sound } from '../utils/audio';

const PARCHEESI_HREFLANG_LINKS = [
  { hreflang: 'en', path: '/parcheesi-2-dice-rules' },
  { hreflang: 'es', path: '/parchis-online-dos-dados' },
  { hreflang: 'x-default', path: '/parcheesi-2-dice-rules' },
];

export const ParcheesiGuidePage: React.FC = () => {
  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      <SEO
        title="2 Dice Parcheesi Rules & Online 5-Player Guide | Ludo Dethroned"
        description="Play 2-dice Parcheesi online with friends in your browser—no download. Learn how Ludo Dethroned expands classic Pachisi & Parcheesi with 5-Way arenas, stack shields, compulsory captures, and live voice rooms."
        canonicalPath="/parcheesi-2-dice-rules"
        alternateLinks={PARCHEESI_HREFLANG_LINKS}
      />

      {/* Hero Header Card */}
      <div className="text-center mb-12 p-6 sm:p-10 rounded-3xl bg-[#02070A]/80 hover:bg-[#05121d]/88 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl relative overflow-hidden transition-all">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0297DE]/14 via-transparent to-[#FC734D]/12 pointer-events-none opacity-85" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#05121d]/85 border border-[#0297DE]/60 text-[#0297DE] text-xs font-mono font-black tracking-widest uppercase">
              <Dices className="w-4 h-4 text-[#FC734D]" />
              <span>USA &amp; GLOBAL PARCHEESI EDITION</span>
            </span>
            <Link
              to="/parchis-online-dos-dados"
              onClick={() => sound.playClick(450)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#05121d]/85 hover:bg-[#0297DE]/20 border border-[#FC734D]/60 text-[#FC734D] text-xs font-mono font-bold transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Leer en Español (Parchís)</span>
            </Link>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-['Chakra_Petch'] text-white uppercase tracking-tight leading-tight">
            2 Dice <span className="text-[#FC734D]">Parcheesi Rules</span> &amp; Online Play With Friends
          </h1>

          <p className="text-slate-200 font-medium text-sm sm:text-lg mt-4 leading-relaxed font-['Outfit'] max-w-3xl mx-auto">
            Born from ancient 16th-century <strong className="text-white">Pachisi</strong> and familiar to fans of classic American <strong className="text-white">Parcheesi</strong> and mobile hits like <strong className="text-white">Parchisi STAR</strong>, <strong className="text-[#FC734D]">Ludo Dethroned 5 Way &amp; 4 Way Two Dice</strong> brings two-dice tactical warfare straight into your browser—no app download required.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/play-4-way"
              onClick={() => sound.playClick(500)}
              className="px-6 py-3.5 rounded-2xl bg-[#0297DE] hover:bg-[#0284c7] text-white font-black font-['Chakra_Petch'] text-sm tracking-wider uppercase shadow-[0_0_20px_rgba(2,151,222,0.48)] transition-all inline-flex items-center gap-2"
            >
              <span>Play 4-Way / 2-Way (2 Dice)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/play-5-way"
              onClick={() => sound.playClick(500)}
              className="px-6 py-3.5 rounded-2xl bg-[#FC734D] hover:bg-[#ff8866] text-[#02070A] font-black font-['Chakra_Petch'] text-sm tracking-wider uppercase shadow-[0_0_20px_rgba(252,115,77,0.45)] transition-all inline-flex items-center gap-2"
            >
              <span>Play 5-Way 5-Player Arena</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Why Parcheesi & Parchisi Players Switch Seamlessly */}
      <section className="mb-12 p-6 sm:p-10 rounded-3xl bg-[#02070A]/80 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#05121d]/85 border border-[#FC734D]/60 text-[#FC734D] text-xs font-mono font-black tracking-widest uppercase mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>FROM PACHISI &amp; CLASSIC PARCHEESI TO LUDO DETHRONED 3D</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black font-['Chakra_Petch'] text-white uppercase mb-6">
          What Parcheesi Players Recognize Immediately (And What Goes Further)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 rounded-2xl bg-[#05121d]/85 border border-[#0297DE]/35 space-y-2">
            <h3 className="text-lg font-black font-['Chakra_Petch'] text-[#0297DE]">
              1. Two Dice, Double-Tap Sprint &amp; 3-Case Guard
            </h3>
            <p className="text-sm text-slate-300 font-['Outfit'] leading-relaxed">
              Every turn rolls two dice. Split them across two active tokens OR double-tap an eligible on-path token (with both dice unspent) for a Combined Sprint. Under our 3-case Full-Roll Home Entry &amp; Win Guard, a single die cannot enter your coloured home path or win while leaving the second die unusable—covering a Lone Runner, a Final 4th Outside Runner (3 already inside), or a Dead Remaining Die.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#05121d]/85 border border-[#FC734D]/35 space-y-2">
            <h3 className="text-lg font-black font-['Chakra_Petch'] text-[#FC734D]">
              2. Equal-or-Outnumber Stack Blockades (2–4 Tokens)
            </h3>
            <p className="text-sm text-slate-300 font-['Outfit'] leading-relaxed">
              Friendly tokens stacked together on an open square form a shield. Unlike passive games where pairs are merely decorative, an opponent can capture your stack ONLY if their tokens reaching that square equal or outnumber yours (<strong className="text-white">myCount &gt;= otherCount</strong>).
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#05121d]/85 border border-[#FC734D]/35 space-y-2">
            <h3 className="text-lg font-black font-['Chakra_Petch'] text-[#FC734D]">
              3. Sequential Compulsory Capture &amp; Penalty
            </h3>
            <p className="text-sm text-slate-300 font-['Outfit'] leading-relaxed">
              In Parcheesi and Parchís, missing a mandatory capture triggers a penalty (&ldquo;soplar&rdquo;). Here, if 2 sequential single-die captures exist, BOTH 2 are required (even if a pair/total option exists), plus mid-turn Die 2 unlocks! Skipping returns candidate tokens to base—with Match 1–3 warnings and 2x Match 4+ Ad Penalty Saves.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#05121d]/85 border border-[#0297DE]/35 space-y-2">
            <h3 className="text-lg font-black font-['Chakra_Petch'] text-[#0297DE]">
              4. 5-Player Battleground + Private Voice Rooms
            </h3>
            <p className="text-sm text-slate-300 font-['Outfit'] leading-relaxed">
              Play classic 4-player (52 outer squares, plus a built-in 2-Way 1v1 duel) OR step up to the <strong className="text-white">5-Way Pentagon Arena</strong> (64 outer squares, 70 total steps) with live WebRTC Voice Chat in 5-Way, 6.5s Voice Notes &amp; Private Whispers in 4-Way, and 20 languages.
            </p>
          </div>
        </div>
      </section>

      {/* Comparison Table: Classic Parcheesi / Mobile vs Ludo Dethroned */}
      <section className="mb-14 p-6 sm:p-10 rounded-3xl bg-[#02070A]/80 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl">
        <h2 className="text-2xl sm:text-3xl font-black font-['Chakra_Petch'] text-white uppercase mb-6 flex items-center gap-3">
          <ShieldAlert className="w-6 h-6 text-[#FC734D]" />
          <span>Classic Parcheesi vs Ludo Dethroned 5 Way &amp; 4 Way</span>
        </h2>

        <div className="overflow-x-auto rounded-2xl border border-[#0297DE]/35 bg-[#05121d]/80">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-[#02070A]/95 border-b border-[#0297DE]/35 font-['Chakra_Petch'] text-white uppercase text-xs sm:text-sm">
                <th className="p-4 font-black">Rule / Feature</th>
                <th className="p-4 font-black text-slate-300">Traditional Parcheesi / Mobile</th>
                <th className="p-4 font-black text-[#FC734D]">Ludo Dethroned (Browser 3D)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0297DE]/20 font-['Outfit']">
              <tr>
                <td className="p-4 font-black text-white">Arena &amp; Player Count</td>
                <td className="p-4 text-slate-300">Usually 2 or 4 players only</td>
                <td className="p-4 font-bold text-[#FC734D]">5-Way (5 players) + 4-Way (4P &amp; 2-Way 1v1)</td>
              </tr>
              <tr>
                <td className="p-4 font-black text-white">Exit Base &amp; Doubles</td>
                <td className="p-4 text-slate-300">Exit on 5; 3rd double penalized</td>
                <td className="p-4 font-bold text-[#FC734D]">Single 6 deploys to safe Start; Unlimited 6+6 bonuses</td>
              </tr>
              <tr>
                <td className="p-4 font-black text-white">Comeback Boost</td>
                <td className="p-4 text-slate-300">None when stranded in base</td>
                <td className="p-4 font-bold text-[#0297DE]">Lucky 7 Surge converts 7 into 6+6 + Extra Turn (0 open &amp; ≥1 base)</td>
              </tr>
              <tr>
                <td className="p-4 font-black text-white">Centre Decision</td>
                <td className="p-4 text-slate-300">Fixed goal only</td>
                <td className="p-4 font-bold text-[#FC734D]">&ldquo;Gul or Pass?&rdquo; choice for Lone Runners on exact total</td>
              </tr>
              <tr>
                <td className="p-4 font-black text-white">Social &amp; Accessibility</td>
                <td className="p-4 text-slate-300">App install required</td>
                <td className="p-4 font-bold text-[#0297DE]">Instant 3D browser play, Voice Chat / Whispers &amp; 20 languages</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono font-bold text-slate-200">
          <div className="p-3.5 rounded-xl bg-[#05121d]/85 border border-[#0297DE]/30 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#0297DE] shrink-0" />
            <span>Zero Download — Play by Invite Link</span>
          </div>
          <div className="p-3.5 rounded-xl bg-[#05121d]/85 border border-[#0297DE]/30 flex items-center gap-2">
            <Users className="w-4 h-4 text-[#FC734D] shrink-0" />
            <span>Up to 5 Players Around One 3D Table</span>
          </div>
          <div className="p-3.5 rounded-xl bg-[#05121d]/85 border border-[#0297DE]/30 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#0297DE] shrink-0" />
            <span>4-Roll Golden Star Wish + Auto-Play Timers</span>
          </div>
        </div>
      </section>

      <RelatedPages currentPath="/parcheesi-2-dice-rules" />
    </div>
  );
};
