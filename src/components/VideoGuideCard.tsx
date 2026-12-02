import React, { useState, useEffect } from 'react';
import { Play, Video } from 'lucide-react';
import {
  VideoGuideEntry,
  extractYouTubeVideoId,
  buildVideoObjectJsonLd,
} from '../data/videoGuides';
import { sound } from '../utils/audio';

interface VideoGuideCardProps {
  entry: VideoGuideEntry;
}

export const VideoGuideCard: React.FC<VideoGuideCardProps> = ({ entry }) => {
  const [isPlayingYt, setIsPlayingYt] = useState(false);
  const ytId = extractYouTubeVideoId(entry.youtubeUrlOrId);

  useEffect(() => {
    const scriptId = 'page-video-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(buildVideoObjectJsonLd(entry));

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [entry]);

  const ytThumb = ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : entry.thumbnailPath;

  return (
    <section className="mb-12 p-5 sm:p-8 rounded-3xl bg-[#02070A]/82 hover:bg-[#05121d]/88 border-2 border-[#0297DE]/30 backdrop-blur-md shadow-2xl relative overflow-hidden transition-all">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0297DE]/10 via-transparent to-[#FC734D]/10 pointer-events-none opacity-85" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* 16:9 Media Player */}
        <div className="lg:col-span-7">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden border-2 border-[#0297DE]/45 bg-[#02070A] shadow-[0_0_28px_rgba(2,151,222,0.2)]">
            {ytId ? (
              isPlayingYt ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0`}
                  title={entry.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick(520);
                    setIsPlayingYt(true);
                  }}
                  aria-label={`Play video: ${entry.title}`}
                  className="group relative w-full h-full block cursor-pointer"
                >
                  <img
                    src={ytThumb}
                    alt={entry.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#02070A]/40 group-hover:bg-[#02070A]/25 transition-colors flex items-center justify-center">
                    <span className="w-16 h-16 rounded-full bg-[#FC734D] group-hover:bg-[#ff8866] text-[#02070A] flex items-center justify-center shadow-[0_0_25px_rgba(252,115,77,0.7)] group-hover:scale-110 transition-transform">
                      <Play className="w-7 h-7 fill-current ml-1" />
                    </span>
                  </div>
                </button>
              )
            ) : (
              <video
                controls
                playsInline
                preload="metadata"
                poster={entry.thumbnailPath}
                className="w-full h-full object-cover"
              >
                <source src={entry.fallbackMp4Path} type="video/mp4" />
              </video>
            )}
          </div>
        </div>

        {/* Video Guide Text & Chapters */}
        <div className="lg:col-span-5 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#05121d]/85 border border-[#FC734D]/60 text-[#FC734D] text-[11px] font-mono font-black tracking-wider uppercase">
            <Video className="w-3.5 h-3.5 text-[#0297DE]" />
            <span>{entry.badge}</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black font-['Chakra_Petch'] text-white leading-snug">
            {entry.title}
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 font-['Outfit'] font-medium leading-relaxed">
            {entry.description}
          </p>

          {ytId && entry.chapters && entry.chapters.length > 0 && (
            <div className="pt-2 space-y-1.5 border-t border-[#0297DE]/25">
              <div className="text-[11px] font-mono font-black uppercase tracking-wider text-[#0297DE]">
                Key Moments
              </div>
              <div className="flex flex-wrap gap-1.5">
                {entry.chapters.map((ch) => (
                  <span
                    key={`${ch.name}-${ch.startOffset}`}
                    className="px-2.5 py-1 rounded-lg bg-[#05121d]/90 border border-[#0297DE]/30 text-[11px] font-mono text-slate-200"
                  >
                    {ch.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
