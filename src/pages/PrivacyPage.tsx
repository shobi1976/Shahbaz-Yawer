import React from 'react';
import { ShieldCheck, Lock } from 'lucide-react';
import { SEO } from '../components/SEO';
import { RelatedPages } from '../components/RelatedPages';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      <SEO
        title="Privacy Policy | Ludo Dethroned 5 Way & 4 Way Two Dice — 3D Ludo-style strategy game"
        description="Official Privacy Policy for Ludo Dethroned 5 Way & 4 Way Two Dice. Covers browser localStorage keys, cookies, microphone and voice notes, chat, and advertisements."
        canonicalPath="/privacy"
      />

      {/* Header & Single H1 — Unified Midnight Black Frosted Glass Header Card */}
      <div className="text-center mb-12 p-6 sm:p-10 rounded-3xl bg-[#02070A]/80 hover:bg-[#05121d]/88 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl relative overflow-hidden transition-all">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0297DE]/14 via-transparent to-[#FC734D]/12 pointer-events-none opacity-85" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#05121d]/85 backdrop-blur-sm border border-[#0297DE]/60 text-[#0297DE] text-xs font-mono font-black tracking-widest uppercase mb-4 shadow-xs">
            <ShieldCheck className="w-4 h-4 text-[#0297DE]" />
            <span>LEGAL & COMPLIANCE • PRIVACY CHARTER</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-['Chakra_Petch'] text-white uppercase tracking-tight leading-tight">
            Privacy <span className="text-[#FC734D]">Policy</span>
          </h1>

          <p className="text-slate-300 font-medium text-sm sm:text-base mt-3 leading-relaxed font-['Outfit'] max-w-3xl mx-auto">
            Played on a 3D board with 3D tokens and animated 3D dice.
          </p>

          <p className="text-slate-300 font-medium text-sm sm:text-base mt-2 leading-relaxed font-['Outfit'] max-w-3xl mx-auto">
            Transparent data practices covering browser storage, cookies, voice notes, chat, and advertisements.
          </p>
        </div>
      </div>

      {/* Core Privacy Overview Card — Midnight Black Frosted Glass */}
      <div className="mb-16 space-y-6">
        <div className="p-6 sm:p-10 rounded-3xl bg-[#02070A]/80 hover:bg-[#05121d]/88 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl space-y-6 relative overflow-hidden transition-all">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0297DE]/12 via-transparent to-[#FC734D]/10 pointer-events-none opacity-80" />
          <div className="relative z-10 flex items-center justify-between gap-4 border-b border-[#0297DE]/25 pb-4">
            <div className="flex items-center gap-3">
              <Lock className="w-6 h-6 text-[#FC734D]" />
              <h2 className="text-xl font-black font-['Chakra_Petch'] text-white uppercase tracking-wider">
                Privacy Notice
              </h2>
            </div>
            <span className="text-xs font-mono font-bold text-slate-400">
              Updated: December 2026
            </span>
          </div>

          <div className="relative z-10 p-5 rounded-2xl bg-[#05121d]/85 backdrop-blur-sm border border-[#0297DE]/55 text-slate-100 font-mono font-bold text-sm leading-relaxed">
            Ludo Dethroned 5 Way &amp; 4 Way Two Dice does not require account registration on this website. Below is an accurate summary of what browser storage, cookies, audio/chat permissions, and ads apply across this site and the games.
          </div>

          <div className="relative z-10 space-y-4 text-xs sm:text-sm text-slate-300 font-medium font-['Outfit'] leading-relaxed">
            <h3 className="text-base font-black text-white font-['Chakra_Petch'] uppercase mt-6">
              1. Local Storage (`localStorage`) &amp; Session State
            </h3>
            <p>
              This website writes only two keys to your browser&apos;s <span className="font-mono text-white">localStorage</span>:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-200">
              <li>
                <span className="font-mono text-[#FC734D]">tutorial_seen</span>: remembers whether the first-visit How to Play modal has already been displayed.
              </li>
              <li>
                <span className="font-mono text-[#FC734D]">five_key_rules_dismissed</span>: remembers whether you dismissed the &ldquo;Five rules to know before you play&rdquo; card.
              </li>
            </ul>
            <p>
              Audio mute state on this website is held in browser memory for the current page session only—it is not saved to <span className="font-mono text-white">localStorage</span> or cookies and resets when you reload.
            </p>

            <h3 className="text-base font-black text-white font-['Chakra_Petch'] uppercase mt-6">
              2. Cookies &amp; Embedded Video
            </h3>
            <p>
              This website itself does not set first-party login, analytics, or advertising cookies. If you choose to click play on an embedded YouTube guide card, the player loads from YouTube&apos;s privacy-enhanced domain (<span className="font-mono text-white">youtube-nocookie.com</span>), which is subject to Google/YouTube&apos;s privacy terms once played.
            </p>

            <h3 className="text-base font-black text-white font-['Chakra_Petch'] uppercase mt-6">
              3. Microphone, Voice Notes &amp; Private Whispers
            </h3>
            <p>
              This informational website does not record microphone audio. Inside the 5-Way and 4-Way game builds themselves, live WebRTC voice rooms (5-Way) and Adaptive WAV voice notes / Private Voice Whispers (4-Way, up to 6.5s) request your browser&apos;s microphone permission only when you press to speak or record, and relay audio purely for live match participants—not for permanent server archiving.
            </p>

            <h3 className="text-base font-black text-white font-['Chakra_Petch'] uppercase mt-6">
              4. Chat &amp; Table Reactions
            </h3>
            <p>
              In-game lobby and match chat, quick banter, emoji reactions, and Private Whispers (using Hidden or Transparent host visibility with automated profanity masking) operate strictly for active match tables. This website does not host a persistent chat server or store chat history.
            </p>

            <h3 className="text-base font-black text-white font-['Chakra_Petch'] uppercase mt-6">
              5. Advertisements
            </h3>
            <p>
              No advertisements are currently displayed on <span className="font-mono text-white">ludodethroned.com</span>. Optional Rewarded Ads described in the game rules (1x Save Token Shield in Local/VS Bot, 2x Match 4+ Capture Penalty Saves, and 1x Lucky Wish after its 4-roll cooldown) apply inside the game client or only if rewarded ads are integrated later, in which case this notice will be updated with provider details.
            </p>

            <h3 className="text-base font-black text-white font-['Chakra_Petch'] uppercase mt-6">
              6. Terms of Use &amp; Fair Play
            </h3>
            <p className="p-4 italic bg-[#05121d]/85 backdrop-blur-sm border border-[#FC734D]/45 rounded-xl text-white font-bold">
              Ludo Dethroned 5 Way &amp; 4 Way Two Dice is provided for tabletop recreation and fair competitive strategy. The game is governed by the 12 canonical rules confirmed by the game&apos;s creator. Fair play rules apply. No real-money gambling.
            </p>

            <h3 className="text-base font-black text-white font-['Chakra_Petch'] uppercase mt-6">
              7. Inquiries &amp; Contact
            </h3>
            <p>
              If you have any questions about this Privacy Policy or the rules of the game, visit{' '}
              <a href="https://ludodethroned.com" className="text-[#0297DE] font-bold underline hover:text-[#FC734D]">
                https://ludodethroned.com
              </a>{' '}
              or reach out at{' '}
              <a href="mailto:support@ludodethroned.com" className="text-[#0297DE] font-bold underline hover:text-[#FC734D]">
                support@ludodethroned.com
              </a>.
            </p>
          </div>
        </div>
      </div>

      {/* Related Pages Block */}
      <RelatedPages currentPath="/privacy" />
    </div>
  );
};
