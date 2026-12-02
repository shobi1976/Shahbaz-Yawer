import { COMPENDIUM_LOCALE_META, getCompendiumLocaleMeta } from './compendiumLocaleMeta';

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  canonicalPath: string;
  htmlLang?: string;
  dir?: 'ltr' | 'rtl';
  isCompendiumLocale?: boolean;
  isParcheesiPair?: boolean;
}

export const SITE_ORIGIN = 'https://ludodethroned.com';

export const CANONICAL_ROUTES_META: readonly RouteSeoMeta[] = [
  {
    path: '/',
    title: 'Ludo Dethroned 5 Way & 4 Way Two Dice | Official Strategy Game',
    description:
      'Play Ludo Dethroned: The 5-Way & 4-Way Two Dice strategy board game. Master anti-leader mechanics, dual-dice tactical split, and competitive warfare rules.',
    canonicalPath: '/',
  },
  {
    path: '/play-4-way',
    title: 'Ludo Dethroned 4 Way Two Dice Arena | Official 3D Ludo-style strategy game',
    description:
      'Official 4 Way game page (with built-in 2-Way 1v1 option) for Ludo Dethroned 5 Way & 4 Way Two Dice, a four-player 3D Ludo-style strategy game with 3D tokens, animated 3D dice, Start & Star safe squares, Stack shields, Gul or Pass?, Lucky 7, and compulsory captures.',
    canonicalPath: '/play-4-way',
  },
  {
    path: '/play-5-way',
    title: 'Ludo Dethroned 5 Way Two Dice Arena | Official 3D Ludo-style strategy game',
    description:
      'Official 5 Way game page for Ludo Dethroned 5 Way & 4 Way Two Dice, a five-player 3D Ludo-style strategy game with 3D tokens, animated 3D dice, Start & Star safe squares, Stack shields, Gul or Pass?, Lucky 7, and compulsory captures.',
    canonicalPath: '/play-5-way',
  },
  {
    path: '/start-here',
    title: 'Start Here | Ludo Dethroned 5 Way & 4 Way Two Dice — First-Time Guide',
    description:
      'New to Ludo Dethroned 3D? Start here to learn first, remember the five key rules, and play your first match in a few minutes.',
    canonicalPath: '/start-here',
  },
  {
    path: '/not-traditional-ludo',
    title: 'Not Traditional Ludo | Ludo Dethroned 5 Way & 4 Way Two Dice',
    description:
      'Two games—5-Way and 4-Way (with 2-Way Green vs Blue)—with Double-Tap Combined Sprint, 3-case Full-Roll Guard, Start & Star safe squares, Stack shields, 5-Way sequential captures, Gul or Pass?, Lucky 7, 4-roll Lucky Wish, and Auto-Play.',
    canonicalPath: '/not-traditional-ludo',
  },
  {
    path: '/how-to-play',
    title: 'How to Play Ludo Dethroned 5 Way & 4 Way Two Dice | Official 13-Guide Playbook',
    description:
      'Learn how to play Ludo Dethroned 5 Way & 4 Way (including 2-Way Green vs Blue inside 4-Way) with our 18-card (5-step + 13-guide) walkthrough in English and Roman Urdu: Double-Tap Sprint, 3-case Full-Roll Guard, sequential captures, Gul or Pass?, Lucky 7, and 4-roll Lucky Wish.',
    canonicalPath: '/how-to-play',
  },
  {
    path: '/rules',
    title: 'The 12 Canonical Rules of Ludo Dethroned 5 Way & 4 Way Two Dice | 3D Ludo-style strategy game',
    description:
      "The 12 canonical rules of Ludo Dethroned 5 Way & 4 Way Two Dice, a 3D Ludo-style strategy game confirmed by the game's creator. Learn the 5 Way & 4 Way board, two dice, pairs, missed capture penalty, and Lucky 7.",
    canonicalPath: '/rules',
  },
  {
    path: '/strategies',
    title: 'Ludo Dethroned 5 Way & 4 Way Two Dice Strategy & Tactics | 3D Ludo-style strategy game',
    description:
      'Master tactical strategies for Ludo Dethroned 5 Way & 4 Way Two Dice, a 3D Ludo-style strategy game. Learn opening plays, safe-square pair defense, turn-timer pressure, and targeting the match leader.',
    canonicalPath: '/strategies',
  },
  {
    path: '/global-compendium',
    title: 'Global Compendium (20 Languages) | Ludo Dethroned 5 Way & 4 Way Two Dice',
    description:
      'Read the official Global Compendium of Ludo Dethroned 5 Way & 4 Way Two Dice, a 3D Ludo-style strategy game, in all 20 game languages: philosophy, Creator Letter, 12 canonical rules, comparative matrix, and FAQs.',
    canonicalPath: '/global-compendium',
    htmlLang: 'en',
    dir: 'ltr',
    isCompendiumLocale: true,
  },
  {
    path: '/faq',
    title: 'Frequently Asked Questions | Ludo Dethroned 5 Way & 4 Way Two Dice — 3D Ludo-style strategy game',
    description:
      'Official FAQ for Ludo Dethroned 5 Way & 4 Way Two Dice, a 3D Ludo-style strategy game. Questions and answers covering board mechanics, two dice, pairs, missed capture penalties, historical origins (Pachisi, Alfred Collier, Emperor Akbar), regional names, and multilingual spelling variations.',
    canonicalPath: '/faq',
  },
  {
    path: '/about',
    title: 'About Ludo Dethroned 5 Way & 4 Way Two Dice | 3D Ludo-style strategy game',
    description:
      'Learn about Ludo Dethroned 5 Way & 4 Way Two Dice, a 3D Ludo-style strategy game. Discover the 5 Way & 4 Way matrix, two-dice mechanics, creator vision, and anti-leader philosophy.',
    canonicalPath: '/about',
  },
  {
    path: '/contact',
    title: 'Contact | Ludo Dethroned 5 Way & 4 Way Two Dice — 3D Ludo-style strategy game',
    description:
      'Contact the creator and community team of Ludo Dethroned 5 Way & 4 Way Two Dice, a 3D Ludo-style strategy game. Questions, tournament proposals, rule clarifications, and feedback welcome.',
    canonicalPath: '/contact',
  },
  {
    path: '/parcheesi-2-dice-rules',
    title: '2 Dice Parcheesi Rules & Online 5-Player Guide | Ludo Dethroned',
    description:
      'Play 2-dice Parcheesi online with friends in your browser—no download. Learn how Ludo Dethroned expands classic Pachisi & Parcheesi with 5-Way arenas, stack shields, compulsory captures, and live voice rooms.',
    canonicalPath: '/parcheesi-2-dice-rules',
    htmlLang: 'en',
    dir: 'ltr',
    isParcheesiPair: true,
  },
  {
    path: '/parchis-online-dos-dados',
    title: 'Jugar Parchís Online con Dos Dados (4 y 5 Jugadores) | Ludo Dethroned 3D',
    description:
      'Juega Parchís 3D online con amigos en el navegador sin descargar nada. Descubre las reglas de dos dados, comer ficha obligatoria, barreras de fichas, opción de 5 jugadores y salas de voz.',
    canonicalPath: '/parchis-online-dos-dados',
    htmlLang: 'es',
    dir: 'ltr',
    isParcheesiPair: true,
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | Ludo Dethroned 5 Way & 4 Way Two Dice — 3D Ludo-style strategy game',
    description:
      'Official Privacy Policy for Ludo Dethroned 5 Way & 4 Way Two Dice, a 3D Ludo-style strategy game. Browser-based gameplay with no account requirements, zero tracking, and transparent data practices.',
    canonicalPath: '/privacy',
  },
];

export function normalizePathname(rawPathname: string): string {
  const clean = (rawPathname || '/').split('?')[0].split('#')[0];
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1);
  }
  return clean || '/';
}

export function getRouteMeta(rawPathname: string): RouteSeoMeta | null {
  const normalized = normalizePathname(rawPathname);
  const exact = CANONICAL_ROUTES_META.find((r) => r.path === normalized);
  if (exact) return exact;

  if (normalized.startsWith('/global-compendium/')) {
    const langCode = normalized.slice('/global-compendium/'.length);
    if (!langCode.includes('/')) {
      const locale = getCompendiumLocaleMeta(langCode);
      if (locale) {
        return {
          path: normalized,
          title: locale.seoTitle,
          description: locale.seoDescription,
          canonicalPath: locale.canonicalPath,
          htmlLang: locale.htmlLang,
          dir: locale.dir,
          isCompendiumLocale: true,
        };
      }
    }
  }

  return null;
}

export function isInvitePath(rawPathname: string): boolean {
  const lower = normalizePathname(rawPathname).toLowerCase();
  return (
    lower === '/room' ||
    lower.startsWith('/room/') ||
    lower === '/invite' ||
    lower.startsWith('/invite/') ||
    lower === '/join' ||
    lower.startsWith('/join/')
  );
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildCompendiumHreflangTags(): string {
  const links = COMPENDIUM_LOCALE_META.map(
    (loc) =>
      `  <link rel="alternate" hreflang="${loc.hreflang}" href="${SITE_ORIGIN}${loc.canonicalPath}" />`
  );
  links.push(
    `  <link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}/global-compendium" />`
  );
  return links.join('\n');
}

function buildParcheesiHreflangTags(): string {
  return [
    `  <link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/parcheesi-2-dice-rules" />`,
    `  <link rel="alternate" hreflang="es" href="${SITE_ORIGIN}/parchis-online-dos-dados" />`,
    `  <link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}/parcheesi-2-dice-rules" />`,
  ].join('\n');
}

export function injectRouteSeoHtml(
  html: string,
  rawPathname: string,
  options?: {
    faqSchemaJson?: string;
    videoSchemaJson?: string;
  }
): { html: string; statusCode: number } {
  const normalized = normalizePathname(rawPathname);
  const meta = getRouteMeta(normalized);
  const inviteRoute = isInvitePath(normalized);

  let statusCode = 200;
  let title = 'Page Not Found | Ludo Dethroned 5 Way & 4 Way Two Dice';
  let description =
    'The requested page could not be found. Return to Ludo Dethroned 5 Way & 4 Way Two Dice.';
  let robots = 'noindex, nofollow';
  let canonicalUrl: string | null = null;
  let htmlLang = 'en';
  let htmlDir: 'ltr' | 'rtl' = 'ltr';

  if (meta) {
    statusCode = 200;
    title = meta.title;
    description = meta.description;
    robots = 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';
    canonicalUrl = `${SITE_ORIGIN}${meta.canonicalPath}`;
    htmlLang = meta.htmlLang || 'en';
    htmlDir = meta.dir || 'ltr';
  } else if (inviteRoute) {
    statusCode = 200;
    title = 'Join Match Room | Ludo Dethroned 5 Way & 4 Way Two Dice';
    description = 'Private multiplayer room invite for Ludo Dethroned 5 Way & 4 Way Two Dice.';
    robots = 'noindex, nofollow';
    canonicalUrl = null;
  } else {
    statusCode = 404;
  }

  const escapedTitle = escapeHtmlAttr(title);
  const escapedDesc = escapeHtmlAttr(description);

  let out = html;

  out = out.replace(
    /<html\b[^>]*>/i,
    `<html lang="${escapeHtmlAttr(htmlLang)}" dir="${htmlDir}">`
  );

  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapedTitle}</title>`);
  out = out.replace(
    /<meta\s+name="title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="title" content="${escapedTitle}" />`
  );
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapedDesc}" />`
  );
  out = out.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${robots}" />`
  );

  if (canonicalUrl) {
    const escapedUrl = escapeHtmlAttr(canonicalUrl);
    out = out.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${escapedUrl}" />`
    );
    out = out.replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${escapedUrl}" />`
    );
    out = out.replace(
      /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:url" content="${escapedUrl}" />`
    );
  } else {
    out = out.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*/i, '');
  }

  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapedTitle}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapedDesc}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapedTitle}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapedDesc}" />`
  );

  if (meta?.isCompendiumLocale) {
    out = out.replace('</head>', `${buildCompendiumHreflangTags()}\n  </head>`);
  } else if (meta?.isParcheesiPair) {
    out = out.replace('</head>', `${buildParcheesiHreflangTags()}\n  </head>`);
  }

  if (normalized === '/faq' && options?.faqSchemaJson) {
    out = out.replace(
      '</head>',
      `  <script id="faq-jsonld-schema" type="application/ld+json">${options.faqSchemaJson}</script>\n  </head>`
    );
  }

  if (options?.videoSchemaJson) {
    out = out.replace(
      '</head>',
      `  <script id="page-video-jsonld" type="application/ld+json">${options.videoSchemaJson}</script>\n  </head>`
    );
  }

  return { html: out, statusCode };
}

