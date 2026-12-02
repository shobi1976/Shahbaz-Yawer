export interface VideoChapter {
  name: string;
  startOffset: number;
  endOffset?: number;
}

export interface VideoGuideEntry {
  id: string;
  pagePath: string;
  badge: string;
  title: string;
  description: string;
  /**
   * Paste your YouTube Video ID (e.g. "dQw4w9WgXcQ") or full YouTube URL
   * once uploaded. Leave empty ('') to show the built-in 3D MP4 preview player.
   */
  youtubeUrlOrId: string;
  fallbackMp4Path: string;
  thumbnailPath: string;
  uploadDate: string;
  durationIso: string;
  durationSeconds: number;
  chapters?: VideoChapter[];
}

const SITE_ORIGIN = 'https://ludodethroned.com';

export function extractYouTubeVideoId(input: string): string | null {
  const trimmed = (input || '').trim();
  if (!trimmed) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/i,
  ];
  for (const re of patterns) {
    const match = trimmed.match(re);
    if (match?.[1]) return match[1];
  }
  return null;
}

export const VIDEO_GUIDES: Record<'how-to-play' | 'rules' | 'strategies', VideoGuideEntry> = {
  'how-to-play': {
    id: 'how-to-play',
    pagePath: '/how-to-play',
    badge: 'OFFICIAL 3D MATCH SHOWCASE • HOW TO PLAY',
    title: 'How to Play Ludo Dethroned 5 Way & 4 Way Two Dice (3D Walkthrough)',
    description:
      'Watch how Double-Tap Combined Sprint, the 3-case Full-Roll Entry & Win Guard, Start & Star safe squares, Stack shields, Gul or Pass?, and Lucky 7 play out in Ludo Dethroned 5 Way & 4 Way Two Dice.',
    youtubeUrlOrId: '',
    fallbackMp4Path: '/ludo_friends_table.mp4',
    thumbnailPath: '/ludo_friends_table.jpg',
    uploadDate: '2026-12-01T00:00:00Z',
    durationIso: 'PT8S',
    durationSeconds: 8,
  },
  rules: {
    id: 'rules',
    pagePath: '/rules',
    badge: 'OFFICIAL RULEBOOK PREVIEW • 12 CANONICAL RULES',
    title: 'The 12 Canonical Rules of Ludo Dethroned 5 Way & 4 Way Two Dice',
    description:
      'Visual breakdown of 5-Way (70 steps) vs 4-Way/2-Way (57 steps), unlimited double sixes, 5-Way sequential compulsory capture quota, 4-roll cooldown Lucky Wish, and stopping the frontrunner before victory.',
    youtubeUrlOrId: '',
    fallbackMp4Path: '/royal_ladder_crown_climb.mp4',
    thumbnailPath: '/royal_ladder_crown_climb.jpg',
    uploadDate: '2026-12-01T00:00:00Z',
    durationIso: 'PT8S',
    durationSeconds: 8,
  },
  strategies: {
    id: 'strategies',
    pagePath: '/strategies',
    badge: 'TACTICAL DOCTRINES • ANTI-LEADER STRATEGY',
    title: 'Anti-Leader Alliances, Stack Shields & Dual-Dice Strategy in 3D Ludo',
    description:
      'Learn when to build 2+ friendly shields (myCount >= otherCount), how to dodge missed-capture penalties, and when to coordinate pressure against the match leader.',
    youtubeUrlOrId: '',
    fallbackMp4Path: '/ludo_sky_ladder.mp4',
    thumbnailPath: '/ludo_sky_ladder.jpg',
    uploadDate: '2026-12-01T00:00:00Z',
    durationIso: 'PT8S',
    durationSeconds: 8,
  },
};

export function buildVideoObjectJsonLd(entry: VideoGuideEntry): Record<string, unknown> {
  const ytId = extractYouTubeVideoId(entry.youtubeUrlOrId);
  const pageUrl = `${SITE_ORIGIN}${entry.pagePath}`;
  const thumbUrl = ytId
    ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`
    : `${SITE_ORIGIN}${entry.thumbnailPath}`;

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    '@id': `${pageUrl}#video`,
    name: entry.title,
    description: entry.description,
    thumbnailUrl: [thumbUrl],
    uploadDate: entry.uploadDate,
    duration: entry.durationIso,
    inLanguage: 'en',
    publisher: {
      '@type': 'Organization',
      name: 'Ludo Dethroned 5 Way & 4 Way Two Dice',
      url: SITE_ORIGIN,
    },
  };

  if (ytId) {
    schema.embedUrl = `https://www.youtube.com/embed/${ytId}`;
    if (entry.chapters && entry.chapters.length > 0) {
      schema.hasPart = entry.chapters.map((ch) => ({
        '@type': 'Clip',
        name: ch.name,
        startOffset: ch.startOffset,
        ...(ch.endOffset !== undefined ? { endOffset: ch.endOffset } : {}),
        url: `${pageUrl}#t=${ch.startOffset}`,
      }));
    }
  } else {
    schema.contentUrl = `${SITE_ORIGIN}${entry.fallbackMp4Path}`;
  }

  return schema;
}
