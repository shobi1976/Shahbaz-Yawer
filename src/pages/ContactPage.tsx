import React, { useState } from 'react';
import { Mail, Globe, Send, MessageSquare } from 'lucide-react';
import { SEO } from '../components/SEO';
import { RelatedPages } from '../components/RelatedPages';
import { sound } from '../utils/audio';

export const ContactPage: React.FC = () => {
  const [emailOpened, setEmailOpened] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Rules Clarification (The 12 Rules)',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playClick(520);
    const mailSubject = `[Ludo Dethroned] ${formData.subject} — ${formData.name || 'Player'}`;
    const mailBody = [
      `Name: ${formData.name}`,
      `Reply Email: ${formData.email}`,
      `Topic: ${formData.subject}`,
      '',
      formData.message
    ].join('\n');
    const mailtoUrl = `mailto:support@ludodethroned.com?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
    setEmailOpened(true);
    window.location.href = mailtoUrl;
  };

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      <SEO
        title="Contact | Ludo Dethroned 5 Way & 4 Way Two Dice — 3D Ludo-style strategy game"
        description="Contact the creator and community team of Ludo Dethroned 5 Way & 4 Way Two Dice, a 3D Ludo-style strategy game. Questions, tournament proposals, rule clarifications, and feedback welcome."
        canonicalPath="/contact"
      />

      {/* Header & Single H1 — Unified Midnight Black Frosted Glass Header Card */}
      <div className="text-center mb-12 p-6 sm:p-10 rounded-3xl bg-[#02070A]/80 hover:bg-[#05121d]/88 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl relative overflow-hidden transition-all">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0297DE]/14 via-transparent to-[#FC734D]/12 pointer-events-none opacity-85" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#05121d]/85 backdrop-blur-sm border border-[#0297DE]/60 text-[#0297DE] text-xs font-mono font-black tracking-widest uppercase mb-4 shadow-xs">
            <Mail className="w-4 h-4 text-[#0297DE]" />
            <span>OFFICIAL CHANNELS • CREATOR LIAISON</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-['Chakra_Petch'] text-white uppercase tracking-tight leading-tight">
            Contact <span className="text-[#FC734D]">Ludo Dethroned 5 Way & 4 Way Two Dice</span>
          </h1>

          <p className="text-slate-300 font-medium text-sm sm:text-base mt-3 leading-relaxed font-['Outfit'] max-w-3xl mx-auto">
            Played on a 3D board with 3D tokens and animated 3D dice.
          </p>

          <p className="text-slate-300 font-medium text-sm sm:text-base mt-2 leading-relaxed font-['Outfit'] max-w-3xl mx-auto">
            Get in touch with the creator and development team for rules clarifications, competitive feedback, and platform inquiries.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        {/* Left Column: Official Details — Midnight Black Frosted Glass */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#02070A]/80 hover:bg-[#05121d]/88 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl relative overflow-hidden transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0297DE]/12 via-transparent to-[#FC734D]/10 pointer-events-none opacity-80" />
            <div className="relative z-10">
              <h2 className="text-xl font-black font-['Chakra_Petch'] text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-[#0297DE]" />
                <span>Official Channels</span>
              </h2>

              <p className="text-slate-300 font-medium text-sm sm:text-base leading-relaxed mb-6 font-['Outfit']">
                For inquiries, rules questions, and feedback regarding Ludo Dethroned 5 Way & 4 Way Two Dice, please visit the official website.
              </p>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-[#05121d]/85 backdrop-blur-sm border border-[#0297DE]/35">
                  <div className="text-xs font-mono font-black text-slate-400 uppercase tracking-wider mb-1">Official Website</div>
                  <a 
                    href="https://ludodethroned.com" 
                    className="text-[#0297DE] hover:text-[#FC734D] font-mono text-sm font-black flex items-center gap-2 transition-colors"
                  >
                    <Globe className="w-4 h-4 text-[#FC734D]" />
                    <span>https://ludodethroned.com</span>
                  </a>
                </div>

                <div className="p-4 rounded-2xl bg-[#05121d]/85 backdrop-blur-sm border border-[#0297DE]/35">
                  <div className="text-xs font-mono font-black text-slate-400 uppercase tracking-wider mb-1">Email Support</div>
                  <a 
                    href="mailto:support@ludodethroned.com" 
                    className="text-[#0297DE] hover:text-[#FC734D] font-mono text-sm font-black flex items-center gap-2 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#FC734D]" />
                    <span>support@ludodethroned.com</span>
                  </a>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-[#0297DE]/25">
                <div className="text-xs font-mono font-bold text-slate-400 mb-2">Creator & Lead Developer</div>
                <div className="font-['Chakra_Petch'] font-black text-white text-base">Shahbaz Yawer Khan</div>
                <div className="text-xs font-mono font-black text-[#FC734D] mt-1">Creator of Ludo Dethroned 5 Way & 4 Way Two Dice</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Feedback / Inquiry Form — Midnight Black Frosted Glass */}
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#02070A]/80 hover:bg-[#05121d]/88 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl relative overflow-hidden transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0297DE]/12 via-transparent to-[#FC734D]/10 pointer-events-none opacity-80" />
            <div className="relative z-10">
              <h2 className="text-xl font-black font-['Chakra_Petch'] text-white uppercase tracking-wider mb-2">
                Email the Team
              </h2>
              <p className="text-xs text-slate-400 font-mono font-bold mb-6">
                Fill out the message below to open your email app addressed to{' '}
                <a href="mailto:support@ludodethroned.com" className="text-[#0297DE] underline hover:text-[#FC734D]">
                  support@ludodethroned.com
                </a>.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-black text-slate-200 uppercase tracking-wider mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Commander Alpha"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#05121d]/85 backdrop-blur-sm border border-[#0297DE]/35 text-slate-100 font-bold text-sm focus:outline-none focus:border-[#0297DE] font-mono transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-black text-slate-200 uppercase tracking-wider mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="commander@domain.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#05121d]/85 backdrop-blur-sm border border-[#0297DE]/35 text-slate-100 font-bold text-sm focus:outline-none focus:border-[#0297DE] font-mono transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-black text-slate-200 uppercase tracking-wider mb-1.5">
                    Subject
                  </label>
                  <select
                    value={formData.subject}
                    onChange={e => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#05121d]/85 backdrop-blur-sm border border-[#0297DE]/35 text-slate-100 font-bold text-sm focus:outline-none focus:border-[#0297DE] font-mono transition-colors"
                  >
                    <option>Rules Clarification (The 12 Rules)</option>
                    <option>Missed Capture Penalty Inquiry</option>
                    <option>Tournament Room & Matchmaking</option>
                    <option>General Feedback / Suggestion</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono font-black text-slate-200 uppercase tracking-wider mb-1.5">
                    Your Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Enter your rule inquiry or gameplay feedback..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#05121d]/85 backdrop-blur-sm border border-[#0297DE]/35 text-slate-100 font-medium text-sm focus:outline-none focus:border-[#0297DE] font-['Outfit'] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl bg-[#FC734D] hover:bg-[#ff8866] text-[#02070A] font-black font-['Chakra_Petch'] text-sm tracking-wider uppercase shadow-[0_0_20px_rgba(252,115,77,0.48)] transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Open Email Draft to support@ludodethroned.com</span>
                </button>

                {emailOpened && (
                  <div className="p-4 rounded-xl bg-[#05121d]/90 border border-[#0297DE]/60 text-xs text-slate-200 font-['Outfit'] leading-relaxed">
                    Your default email app should open with this draft addressed to{' '}
                    <a href="mailto:support@ludodethroned.com" className="text-[#FC734D] font-bold underline">
                      support@ludodethroned.com
                    </a>. If it did not open automatically, please email{' '}
                    <strong className="text-white font-mono">support@ludodethroned.com</strong> directly—this website does not send or store form messages on a server.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Related Pages Block */}
      <RelatedPages currentPath="/contact" />
    </div>
  );
};
