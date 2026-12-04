import React, { useState } from 'react';
import {
  Volume2, Mic, Sparkles, DoorOpen, Trophy, Music, Pause,
  Radio, Check, Disc, Heart, EyeOff, Eye, MessageSquare, Shield
} from 'lucide-react';
import { sound } from '../utils/audio';
import { FiveKeyRulesCard } from './VisitorGuidance';

export const FeaturesHub: React.FC = () => {
  const [isPlayingOST, setIsPlayingOST] = useState(false);
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'voice' | 'rooms' | 'tournaments' | 'ost'>('voice');
  const [roomPasscode, setRoomPasscode] = useState('DETHRONED-77');
  const [roomCreated, setRoomCreated] = useState(false);
  const [whisperVisibility, setWhisperVisibility] = useState<'hidden' | 'transparent'>('transparent');

  const sharedBgmTracks = [
    { id: 'afro-reggaeton', title: 'Afro Reggaeton', style: 'Bundled MP3 • Upbeat Groove' },
    { id: 'downtempo', title: 'Downtempo Chill', style: 'Bundled MP3 • Relaxed Flow' },
    { id: 'guitar-v5', title: 'Acoustic Guitar 1', style: 'Bundled MP3 • Warm Strings' },
    { id: 'guitar-v9', title: 'Acoustic Guitar 2', style: 'Bundled MP3 • Melodic Strum' },
    { id: 'latin', title: 'Latin Groove', style: 'Bundled MP3 • Rhythm Pulse' },
    { id: 'nature', title: 'Nature Ambient', style: 'Bundled MP3 • Focus Ambience' },
    { id: 'rap', title: 'Urban Beat', style: 'Bundled MP3 • Crisp Beat' },
    { id: 'bgm_classic_ludo', title: 'Classic Ludo', style: 'Bundled MP3 • Heritage Theme' },
    { id: 'bgm_royal_ambience', title: 'Royal Ambience', style: 'Bundled MP3 • Court Tension' },
    { id: 'bgm_modern_beats', title: 'Modern Chill', style: 'Bundled MP3 • Contemporary Loop' },
  ];

  const handleToggleMusic = () => {
    const isPlaying = sound.toggleAmbientMusic();
    setIsPlayingOST(isPlaying);
  };

  const handleVoiceTest = (type: 'turn' | 'big_numbers' | 'shine' | 'cheer') => {
    sound.playVoiceClip(type);
  };

  return (
    <section id="features-hub" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      {/* Unified Midnight Black Frosted Glass Header Card */}
      <div className="text-center mb-10 p-6 sm:p-10 rounded-3xl bg-[#02070A]/80 hover:bg-[#05121d]/88 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl relative overflow-hidden transition-all">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0297DE]/14 via-transparent to-[#FC734D]/12 pointer-events-none opacity-90" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#02070A]/85 backdrop-blur-md border border-[#0297DE]/60 text-[#0297DE] text-xs font-mono font-black tracking-widest uppercase mb-4 shadow-xs">
            <Radio className="w-3.5 h-3.5 text-[#0297DE]" />
            <span>VOICE ROOMS, WHISPERS, CHAT &amp; AUDIO SYNTH</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-['Chakra_Petch'] text-white uppercase tracking-tight leading-tight">
            VOICE, CHAT &amp; <span className="text-[#FC734D]">WEBAUDIO SYNTH</span>
          </h2>
          <p className="text-slate-200 font-medium text-sm sm:text-base mt-3 leading-relaxed font-['Outfit']">
            Played on a 3D board with 3D tokens and animated 3D dice.
          </p>
          <p className="text-slate-300 font-medium text-sm sm:text-base mt-2 leading-relaxed font-['Outfit']">
            Full social firepower across both games: 5-Way live WebRTC voice rooms, 4-Way Adaptive WAV voice notes &amp; Private Voice Whispers (Hidden or Transparent), EN/HI/UR quick banter, 20-language AI speech, 10+10 character &amp; animal synth voices, plus the same 10 bundled BGM tracks in both 5-Way &amp; 4-Way with custom local song upload.
          </p>
        </div>

        {/* Hub Navigation Tabs */}
        <div className="relative z-10 flex items-center justify-center gap-2 mt-8 flex-wrap">
          <button
            onClick={() => { setActiveTab('voice'); sound.playClick(400); }}
            className={`px-5 py-2.5 rounded-xl font-mono text-xs font-black tracking-wider uppercase transition-all cursor-pointer flex items-center gap-2 backdrop-blur-md border-2 ${
              activeTab === 'voice'
                ? 'bg-[#0297DE] text-white border-[#0297DE] shadow-[0_0_18px_rgba(2,151,222,0.5)]'
                : 'bg-[#02070A]/80 hover:bg-[#05121d]/90 text-slate-200 border-[#0297DE]/30 hover:border-[#0297DE] shadow-sm'
            }`}
          >
            <Mic className={`w-4 h-4 ${activeTab === 'voice' ? 'text-white' : 'text-[#0297DE]'}`} /> 1. Voice, Whispers &amp; Chat
          </button>
          <button
            onClick={() => { setActiveTab('rooms'); sound.playClick(450); }}
            className={`px-5 py-2.5 rounded-xl font-mono text-xs font-black tracking-wider uppercase transition-all cursor-pointer flex items-center gap-2 backdrop-blur-md border-2 ${
              activeTab === 'rooms'
                ? 'bg-[#0297DE] text-white border-[#0297DE] shadow-[0_0_18px_rgba(2,151,222,0.5)]'
                : 'bg-[#02070A]/80 hover:bg-[#05121d]/90 text-slate-200 border-[#0297DE]/30 hover:border-[#0297DE] shadow-sm'
            }`}
          >
            <DoorOpen className={`w-4 h-4 ${activeTab === 'rooms' ? 'text-white' : 'text-[#FC734D]'}`} /> 2. 5 Way &amp; 4 Way Rooms
          </button>
          <button
            onClick={() => { setActiveTab('tournaments'); sound.playClick(500); }}
            className={`px-5 py-2.5 rounded-xl font-mono text-xs font-black tracking-wider uppercase transition-all cursor-pointer flex items-center gap-2 backdrop-blur-md border-2 ${
              activeTab === 'tournaments'
                ? 'bg-[#0297DE] text-white border-[#0297DE] shadow-[0_0_18px_rgba(2,151,222,0.5)]'
                : 'bg-[#02070A]/80 hover:bg-[#05121d]/90 text-slate-200 border-[#0297DE]/30 hover:border-[#0297DE] shadow-sm'
            }`}
          >
            <Trophy className={`w-4 h-4 ${activeTab === 'tournaments' ? 'text-white' : 'text-[#FC734D]'}`} /> 3. Grand Tournaments
          </button>
          <button
            onClick={() => { setActiveTab('ost'); sound.playClick(550); }}
            className={`px-5 py-2.5 rounded-xl font-mono text-xs font-black tracking-wider uppercase transition-all cursor-pointer flex items-center gap-2 backdrop-blur-md border-2 ${
              activeTab === 'ost'
                ? 'bg-[#0297DE] text-white border-[#0297DE] shadow-[0_0_18px_rgba(2,151,222,0.5)]'
                : 'bg-[#02070A]/80 hover:bg-[#05121d]/90 text-slate-200 border-[#0297DE]/30 hover:border-[#0297DE] shadow-sm'
            }`}
          >
            <Music className={`w-4 h-4 ${activeTab === 'ost' ? 'text-white' : 'text-[#0297DE]'}`} /> 4. Jukebox &amp; Synth Engine
          </button>
        </div>
      </div>

      {/* Tab 1: Voice Rooms, Private Whispers, Chat & AI TTS */}
      {activeTab === 'voice' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card A: Voice Notes, Private Whispers & WebRTC Voice Room */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#02070A]/80 hover:bg-[#05121d]/88 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl flex flex-col justify-between relative overflow-hidden transition-all">
              <div className="absolute inset-0 bg-gradient-to-br from-[#0297DE]/12 via-transparent to-[#FC734D]/10 pointer-events-none opacity-85" />
              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2 text-[#0297DE] font-mono text-xs font-black uppercase">
                  <Mic className="w-4 h-4" />
                  <span>VOICE NOTES • PRIVATE WHISPERS • LIVE VOICE</span>
                </div>
                <h3 className="text-2xl font-black font-['Chakra_Petch'] text-white">
                  Voice Rooms &amp; Targeted Secret Whispers
                </h3>
                <p className="text-slate-300 font-medium text-sm leading-relaxed">
                  Plot anti-leader ambushes out loud or in total secrecy:
                </p>

                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200 font-['Outfit']">
                  <li className="p-3 rounded-xl bg-[#05121d]/80 border border-[#0297DE]/30">
                    <strong className="text-[#38bdf8]">4-Way Voice Notes (Up to 6.5s / 80KB):</strong> Tap or hold in Lobby or HUD using Adaptive RIFF WAV capture with echo cancellation, noise suppression, live RMS level meter, and compressed playback that ducks synth SFX automatically.
                  </li>
                  <li className="p-3 rounded-xl bg-[#05121d]/80 border border-[#FC734D]/35">
                    <strong className="text-[#FC734D]">4-Way Private Voice Whispers (5.5–6s / 60KB):</strong> Tap any human opponent&apos;s nameplate or hit <span className="font-mono text-purple-300">🤫 Whisper</span> to relay private audio solely to chosen recipient sockets—never broadcast to the rest of the room.
                  </li>
                  <li className="p-3 rounded-xl bg-[#05121d]/80 border border-[#0297DE]/30">
                    <strong className="text-white">5-Way Live Voice Room (WebRTC):</strong> Peer-to-peer <span className="font-mono text-cyan-300">RTCPeerConnection</span> voice channel with real-time speaking indicators (RMS VAD) and auto-suspend during voice notes.
                  </li>
                </ul>

                {/* Interactive Whisper Mode Preview Toggle */}
                <div className="p-3.5 rounded-2xl bg-[#05121d]/90 border border-purple-400/35">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono font-black uppercase text-purple-300">
                      Host Control: Secret Whispers Mode
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => { setWhisperVisibility('transparent'); sound.playClick(480); }}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-black flex items-center gap-1 cursor-pointer transition-all ${
                          whisperVisibility === 'transparent'
                            ? 'bg-[#0297DE] text-white'
                            : 'bg-[#02070A] text-slate-400 border border-slate-700'
                        }`}
                      >
                        <Eye className="w-3 h-3" /> Transparent
                      </button>
                      <button
                        type="button"
                        onClick={() => { setWhisperVisibility('hidden'); sound.playClick(520); }}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-black flex items-center gap-1 cursor-pointer transition-all ${
                          whisperVisibility === 'hidden'
                            ? 'bg-[#FC734D] text-[#02070A]'
                            : 'bg-[#02070A] text-slate-400 border border-slate-700'
                        }`}
                      >
                        <EyeOff className="w-3 h-3" /> Hidden
                      </button>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-300 font-['Outfit']">
                    {whisperVisibility === 'transparent'
                      ? 'Transparent Mode: Table receives a metadata badge ("Player A whispered to Player B") without hearing the audio clip.'
                      : 'Hidden Mode: Total stealth—nobody else on the table even knows a private whisper occurred.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Card B: Live Chat, AI Banter & Reactions */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#02070A]/80 hover:bg-[#05121d]/88 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl flex flex-col justify-between relative overflow-hidden transition-all">
              <div className="absolute inset-0 bg-gradient-to-br from-[#FC734D]/12 via-transparent to-[#0297DE]/10 pointer-events-none opacity-85" />
              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2 text-[#FC734D] font-mono text-xs font-black uppercase">
                  <MessageSquare className="w-4 h-4" />
                  <span>LIVE CHAT • BANTER • 20-LANGUAGE AI SPEECH</span>
                </div>
                <h3 className="text-2xl font-black font-['Chakra_Petch'] text-white">
                  Lobby/HUD Chat, AI Personalities &amp; Reactions
                </h3>
                <p className="text-slate-300 font-medium text-sm leading-relaxed">
                  Trigger instant voice synth callouts, pre-built quick banter in English, Hindi &amp; Roman Urdu, or float reactive emojis onto opponent nameplates:
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => handleVoiceTest('big_numbers')}
                    className="p-3 rounded-xl bg-[#05121d]/80 hover:bg-[#05121d] backdrop-blur-sm text-left transition-all border border-[#0297DE]/30 hover:border-[#0297DE] cursor-pointer group shadow-xs"
                  >
                    <div className="text-[#0297DE] text-xs font-mono font-black flex items-center justify-between">
                      <span>&quot;Big numbers!&quot;</span>
                      <Volume2 className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="text-[11px] text-slate-400 font-medium mt-1">Strategist roll callout</div>
                  </button>

                  <button
                    onClick={() => handleVoiceTest('shine')}
                    className="p-3 rounded-xl bg-[#05121d]/80 hover:bg-[#05121d] backdrop-blur-sm text-left transition-all border border-[#0297DE]/30 hover:border-[#FC734D] cursor-pointer group shadow-xs"
                  >
                    <div className="text-[#FC734D] text-xs font-mono font-black flex items-center justify-between">
                      <span>&quot;My turn to shine!&quot;</span>
                      <Volume2 className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="text-[11px] text-slate-400 font-medium mt-1">Rideordie surge cry</div>
                  </button>

                  <button
                    onClick={() => handleVoiceTest('turn')}
                    className="p-3 rounded-xl bg-[#05121d]/80 hover:bg-[#05121d] backdrop-blur-sm text-left transition-all border border-[#0297DE]/30 hover:border-[#0297DE] cursor-pointer group shadow-xs"
                  >
                    <div className="text-[#38bdf8] text-xs font-mono font-black flex items-center justify-between">
                      <span>&quot;Your turn!&quot;</span>
                      <Volume2 className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="text-[11px] text-slate-400 font-medium mt-1">Confidante pace nudge</div>
                  </button>

                  <button
                    onClick={() => handleVoiceTest('cheer')}
                    className="p-3 rounded-xl bg-[#05121d]/80 hover:bg-[#05121d] backdrop-blur-sm text-left transition-all border border-[#0297DE]/30 hover:border-[#FC734D] cursor-pointer group shadow-xs"
                  >
                    <div className="text-[#FC734D] text-xs font-mono font-black flex items-center justify-between">
                      <span>&quot;Anti-Leader War!&quot;</span>
                      <Volume2 className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="text-[11px] text-slate-400 font-medium mt-1">Rival dethrone alert</div>
                  </button>
                </div>

                {/* 8 Reactions */}
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 p-3 rounded-2xl bg-[#05121d]/80 border border-[#0297DE]/30">
                  {['😂', '❤️', '🔥', '😡', '👍', '🤡', '👑', '🎲'].map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => {
                        sound.playClick(700);
                        sound.playHover(500);
                      }}
                      className="h-10 rounded-xl bg-[#02070A]/90 hover:bg-[#05121d] border border-[#0297DE]/35 hover:border-[#FC734D] text-xl flex items-center justify-center hover:scale-115 transition-all cursor-pointer"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-5 pt-4 border-t border-[#0297DE]/20 text-xs font-mono font-bold text-slate-300 space-y-1.5">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#0297DE] shrink-0" />
                  <span>Server-side profanity masking, cooldown guards (250ms reactions / 2.5s voice / 5s whispers), &amp; Per-Seat Mute</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#FC734D] shrink-0" />
                  <span>4 AI Personalities (Strategist, Confidante, Rival, Rideordie) voiced in 20 languages via TTS + synth fallback</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: 5-Way & 4-Way Private Rooms */}
      {activeTab === 'rooms' && (
        <div className="space-y-6">
          <FiveKeyRulesCard />

          <div className="p-6 sm:p-10 rounded-3xl bg-[#02070A]/80 hover:bg-[#05121d]/88 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl relative overflow-hidden transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0297DE]/12 via-transparent to-[#FC734D]/10 pointer-events-none opacity-85" />
            <div className="relative z-10 max-w-2xl">
              <h3 className="text-3xl font-black font-['Chakra_Petch'] text-white mb-2">
                Private 5 Way &amp; 4 Way Lounges (Demo Preview Only)
              </h3>
              <p className="text-slate-300 font-medium text-sm mb-6 leading-relaxed">
                Local preview of room passcodes for 5-Way (5 players, 64 outer squares / 70 total steps) and 4-Way (4 players + 2-Way option, 52 outer squares / 57 total steps). This showcase button does not create a live server room—live rooms are created inside the game build.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-3 mb-6">
                <input
                  type="text"
                  value={roomPasscode}
                  onChange={(e) => setRoomPasscode(e.target.value.toUpperCase())}
                  placeholder="ROOM-PASSCODE"
                  className="w-full sm:w-64 px-4 py-3 rounded-xl bg-[#05121d]/85 backdrop-blur-md border-2 border-[#0297DE]/40 text-white font-mono font-bold text-sm tracking-wider uppercase focus:outline-none focus:ring-2 focus:ring-[#0297DE]"
                />
                <button
                  onClick={() => {
                    sound.playClick(600);
                    setRoomCreated(true);
                    setTimeout(() => setRoomCreated(false), 4000);
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#FC734D] hover:bg-[#ff8866] text-[#02070A] font-['Chakra_Petch'] font-black text-xs tracking-wider uppercase shadow-[0_0_18px_rgba(252,115,77,0.45)] cursor-pointer transition-colors"
                >
                  Generate Room Code (Demo)
                </button>
              </div>

              {roomCreated && (
                <div className="p-4 rounded-xl bg-[#05121d]/85 backdrop-blur-md border border-[#0297DE]/60 text-slate-100 font-mono font-bold text-xs flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#0297DE]" />
                  <span>Demo preview only: sample code <strong className="text-[#FC734D]">#{roomPasscode}</strong> generated locally (does not open a live multiplayer room).</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Community Tournaments Preview */}
      {activeTab === 'tournaments' && (
        <div className="p-6 sm:p-10 rounded-3xl bg-[#02070A]/80 hover:bg-[#05121d]/88 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl relative overflow-hidden transition-all">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0297DE]/12 via-transparent to-[#FC734D]/10 pointer-events-none opacity-85" />
          <div className="relative z-10 flex items-center justify-between flex-wrap gap-4 mb-6">
            <div>
              <span className="px-3 py-1 rounded-full bg-[#05121d]/85 backdrop-blur-sm border border-[#0297DE]/60 text-[#0297DE] text-xs font-mono font-black uppercase">
                COMMUNITY EVENTS • COMING SOON
              </span>
              <h3 className="text-3xl font-black font-['Chakra_Petch'] text-white mt-2">
                5 Way &amp; 4 Way Two Dice Tabletop Championships
              </h3>
            </div>
            <div className="text-right">
              <div className="text-2xl font-black font-mono text-[#FC734D]">CHAMPIONSHIP ARENA</div>
              <div className="text-xs font-mono font-bold text-slate-400">5-Way (70 Steps) &amp; 4-Way / 2-Way (57 Steps)</div>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#0297DE]/25">
            <div className="p-4 rounded-xl bg-[#05121d]/80 hover:bg-[#05121d] backdrop-blur-sm border border-[#0297DE]/30 transition-colors">
              <div className="text-xs font-mono text-[#0297DE] font-black mb-1">STAGE 1: QUALIFIERS</div>
              <div className="text-sm font-black text-white">5 Way &amp; 4 Way Tables</div>
              <div className="text-xs text-slate-400 font-medium mt-1">Winner advances to next round</div>
            </div>
            <div className="p-4 rounded-xl bg-[#05121d]/80 hover:bg-[#05121d] backdrop-blur-sm border border-[#0297DE]/30 transition-colors">
              <div className="text-xs font-mono text-[#FC734D] font-black mb-1">STAGE 2: SEMI-FINALS</div>
              <div className="text-sm font-black text-white">Knockout Elimination</div>
              <div className="text-xs text-slate-400 font-medium mt-1">First to home path wins</div>
            </div>
            <div className="p-4 rounded-xl bg-[#05121d]/80 hover:bg-[#05121d] backdrop-blur-sm border border-[#0297DE]/30 transition-colors">
              <div className="text-xs font-mono text-[#38bdf8] font-black mb-1">GRAND FINALE</div>
              <div className="text-sm font-black text-white">Championship Showdown</div>
              <div className="text-xs text-slate-400 font-medium mt-1">5 Way &amp; 4 Way title match</div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Jukebox & WebAudio Procedural Synth Engine */}
      {activeTab === 'ost' && (
        <div className="p-6 sm:p-10 rounded-3xl bg-[#02070A]/80 hover:bg-[#05121d]/88 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl relative overflow-hidden transition-all space-y-6">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0297DE]/12 via-transparent to-[#FC734D]/10 pointer-events-none opacity-85" />
          <div className="relative z-10 flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-2 text-[#0297DE] font-mono text-xs font-black uppercase mb-1">
                <Disc className={`w-4 h-4 ${isPlayingOST ? 'animate-spin' : ''}`} />
                <span>REAL IN-GAME JUKEBOX + PROCEDURAL WEBAUDIO SYNTH</span>
              </div>
              <h3 className="text-3xl font-black font-['Chakra_Petch'] text-white">
                10 Shared Official BGM Tracks &amp; Character Synth
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 font-['Outfit'] mt-1">
                Both 5-Way and 4-Way (including 2-Way) share the exact same 10 bundled looping MP3 tracks plus local device song upload, layered over our WebAudio procedural SFX &amp; Character synthesizer with automatic voice-ducking.
              </p>
            </div>
            <button
              onClick={handleToggleMusic}
              className={`px-6 py-3 rounded-2xl font-mono text-xs font-black tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer ${
                isPlayingOST
                  ? 'bg-[#0297DE] text-white shadow-[0_0_18px_rgba(2,151,222,0.5)]'
                  : 'bg-[#FC734D] text-[#02070A] shadow-[0_0_18px_rgba(252,115,77,0.45)] hover:bg-[#ff8866]'
              }`}
            >
              {isPlayingOST ? <Pause className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{isPlayingOST ? 'Pause Preview Synth' : 'Play WebAudio Synth'}</span>
            </button>
          </div>

          {/* Shared 10-Track Catalog (Same in 5-Way & 4-Way / 2-Way) + Procedural Synth */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <div>
              <h4 className="text-xs font-mono font-black uppercase text-[#FC734D] mb-2.5 tracking-wider">
                Unified Jukebox — Same 10 Bundled MP3 Tracks in Both 5-Way &amp; 4-Way (+ Local Song Upload)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {sharedBgmTracks.map((track, i) => (
                  <div
                    key={track.id}
                    onClick={() => {
                      setActiveTrackIndex(i);
                      sound.playClick(420 + i * 35);
                    }}
                    className={`p-3 rounded-xl border backdrop-blur-sm flex items-center justify-between transition-colors cursor-pointer ${
                      activeTrackIndex === i
                        ? 'bg-[#05121d]/95 border-[#0297DE] text-white shadow-[0_0_14px_rgba(2,151,222,0.3)]'
                        : 'bg-[#02070A]/80 border-[#0297DE]/25 text-slate-200 hover:bg-[#05121d]/85 hover:border-[#0297DE]/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono text-xs font-black text-[#FC734D] shrink-0">{String(i + 1).padStart(2, '0')}</span>
                      <div className="min-w-0">
                        <div className="font-black text-sm text-white truncate">{track.title}</div>
                        <div className="text-[11px] text-slate-400 font-mono truncate">{track.style}</div>
                      </div>
                    </div>
                    <Heart className={`w-4 h-4 shrink-0 ${activeTrackIndex === i ? 'text-[#FC734D]' : 'text-slate-500'}`} />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#05121d]/85 border border-[#0297DE]/35 space-y-2 text-xs text-slate-300 font-['Outfit']">
                <div className="font-mono font-black uppercase text-white">
                  Synced Audio Library Across 5-Way &amp; 4-Way (2-Way)
                </div>
                <p>
                  Both 5-Way and 4-Way feature the <strong className="text-white">same 10 bundled MP3 tracks</strong> plus <strong className="text-[#38bdf8]">Custom Local Device Upload</strong> (play any MP3/audio song from your phone or PC).
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#05121d]/85 border border-[#0297DE]/35 space-y-2 text-xs text-slate-300 font-['Outfit']">
                <div className="font-mono font-black uppercase text-white">
                  Procedural WebAudio SFX &amp; 20 Token Voices (`sfx.ts`)
                </div>
                <p>
                  <strong className="text-[#FC734D]">10 Animal Synths:</strong> Lion, Elephant, Eagle, Horse, Wolf, Frog, Cobra, Gorilla, Kangaroo, and Rooster custom WebAudio synthesis on steps, captures &amp; home arrivals.
                </p>
                <p>
                  <strong className="text-[#38bdf8]">10 Human Action Synths:</strong> Belly Dancer, Sprinter, Runway Model, Gymnast, Wrestler, Climber, Ninja, Skateboarder, Breakdancer, and Weightlifter.
                </p>
                <p className="text-slate-400">
                  Engineered with dedicated Voice Compressor + auto-ducking (<span className="font-mono">characterDuckGain</span>) so human voice notes and whispers always cut cleanly over board SFX, alongside urgent 5s countdown ticks, tension heartbeats, and bundled MP3 fallbacks.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
