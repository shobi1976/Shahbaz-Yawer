import { TutorialSlide } from '../types';

export const TUTORIAL_SLIDES: TutorialSlide[] = [
  {
    number: 1,
    section: 'rules',
    badge: 'GUIDE 1 OF 13 • THE GOAL & SEATS',
    title: 'Guide 1: The Goal (Coloured Path Win)',
    content: 'Move all four of your tokens clockwise around the track and onto your coloured home path (or into the centre home) without leaving an unspent, unusable die behind. Available in 5-Way (5 players clockwise: Blue→Orange→Green→Red→Yellow) and 4-Way (Red→Green→Yellow→Blue, including 2-Way 1v1 pitting Green vs Blue). First to 4 tokens home wins immediately!',
    example: 'Think of it as a T20 match rather than a Test match: the match ends as soon as someone wins.'
  },
  {
    number: 2,
    section: 'rules',
    badge: 'GUIDE 2 OF 13 • COMBINED SPRINT & FULL-ROLL GUARD',
    title: 'Guide 2: Double-Tap Sprint & Full-Roll Guard',
    content: 'Roll two dice each turn: split across tokens OR double-tap any eligible active on-path token when both dice remain unspent for a Combined Double-Die Sprint (<= 56/69). Under the 3-case Full-Roll Home Entry & Win Guard, a single die can NEVER enter your coloured home path, reach Centre Home, or win while another die remains unspent for (1) a Lone Runner, (2) a Final 4th Outside Runner with 3 inside, or (3) a Dead Remaining Die.',
    example: 'Example: With 3 tokens inside and your 4th outside token 6 steps from Gul, rolling 6+4 or 6+2 blocks winning on 6 alone—spend 4/2 inside first or use the combined total within 56/69.'
  },
  {
    number: 3,
    section: 'rules',
    badge: 'GUIDE 3 OF 13 • UNLIMITED SIXES',
    title: 'Guide 3: Sixes & Unlimited Double 6s',
    content: 'A single 6 brings one token out of base onto your safe start square (no extra turn for a single 6). Rolling a double 6 (6 and 6) awards an extra turn—with zero 3-six limit!',
    example: 'Example: Roll 6 and 6—bring up to two tokens onto your start square (or move out and advance) and roll again with zero 3-six limit.'
  },
  {
    number: 4,
    section: 'rules',
    badge: 'GUIDE 4 OF 13 • CAPTURING, REROLL & 1x SHIELD',
    title: 'Guide 4: Capturing, Reroll & 1x Shield',
    content: 'Landing on a non-safe open square captures opponent tokens there when your tokens on that square equal or outnumber theirs (myCount >= otherCount), sending opponents back to base and granting 1 reroll. In Local / VS Bot matches ONLY (disabled Online), an attacked human gets a 10–12s prompt once per match to watch an Ad and shield their token from returning to base.',
    example: 'Example: Land 1 attacker to join 1 ally against an enemy pair (2 >= 2) and earn 1 reroll.'
  },
  {
    number: 5,
    section: 'rules',
    badge: 'GUIDE 5 OF 13 • SAFE PLACES',
    title: 'Guide 5: Safe Places',
    content: 'A token cannot be captured when it is on any Start square, Star square, its coloured home path, Centre Home, or in base. Start squares and Star squares are safe for every player on the shared track.',
    example: 'Use Start squares (5 in 5-Way / 4 in 4-Way) and Star squares as secure sanctuaries around the open track.'
  },
  {
    number: 6,
    section: 'rules',
    badge: 'GUIDE 6 OF 13 • DOUBLE TOKENS',
    title: 'Guide 6: Double Tokens: Shield vs. Risk',
    content: 'Two or more friendly tokens of the same colour on a non-safe square form a shield. A lone opponent cannot capture a 2-token pair (myCount >= otherCount is required), while moving 1 token off a stack leaves partner tokens stationary on that square.',
    example: 'Stacks of 2, 3, or 4 tokens hold strong defense, while attacking stacks require matching or outnumbering them (myCount >= otherCount).'
  },
  {
    number: 7,
    section: 'rules',
    badge: 'GUIDE 7 OF 13 • SACRIFICE & ALLIANCE',
    title: 'Guide 7: Sacrifice & Alliance',
    content: "Don't let the leader win! When any rival nears 75%–80% progress with 2+ tokens advancing on the path, shift focus to block or ambush their front tokens. Coordinate temporary pressure against the leader—no permanent teams—and take calculated sacrifices to stop their finish.",
    example: 'Example: Position a token where a trailing ally can capture it to earn a bonus reroll and strike the leader before they finish.'
  },
  {
    number: 8,
    section: 'rules',
    badge: 'GUIDE 8 OF 13 • COMPULSORY CAPTURE (5-WAY RULE)',
    title: 'Guide 8: Compulsory Capture & Match 4+ Save',
    content: 'Capturing on non-safe open squares is compulsory across single-die, 2-die total (final square), and 2-token pair captures. Canonical 5-Way Quota: If 2 sequential single-die captures exist, BOTH 2 are required—even if a total or pair option exists; else 1. Moving Die 1 into capture range for Die 2 also unlocks a compulsory capture mid-turn! Missing your quota returns candidate tokens to base (even if dodging onto home path).',
    example: 'Match 1–3 show a free Capture Warning (Settings: First 3 Matches, Always ON, Off); Match 4+ offers 2x Rewarded Ad Penalty Saves per match.'
  },
  {
    number: 9,
    section: 'rules',
    badge: 'GUIDE 9 OF 13 • GUL OR PASS?',
    title: 'Guide 9: Centre Home (Gul or Pass?)',
    content: 'Reaching Centre Home (56 in 4-Way / 69 in 5-Way) requires an exact roll and obeys the 3-case Full-Roll Entry & Win Guard. "Gul or Pass?" opens ONLY when 1 active runner reaches Centre Home on the full roll: GUL enters for a Bonus Turn, while PASS stays safely on the coloured home path and passes turn. With 2+ active tokens, GUL enters directly; timeout auto-PASSes.',
    example: 'Choosing PASS lets a lone token hold its safe coloured-path spot without forcing an extra roll.'
  },
  {
    number: 10,
    section: 'rules',
    badge: 'GUIDE 10 OF 13 • LUCKY 7',
    title: 'Guide 10: Lucky 7',
    content: 'When zero tokens are on the open track AND at least 1 token is still in base (1–4 in base, remaining tokens on the coloured home path or in centre home), rolling 1+6, 2+5, or 3+4 converts to 6+6 with an extra turn.',
    example: 'If even one of your tokens is out on the open track (or no tokens remain in base), a 7 plays as a normal 7.'
  },
  {
    number: 11,
    section: 'rules',
    badge: 'GUIDE 11 OF 13 • LUCKY WISH (4-WAY RULE)',
    title: 'Guide 11: Lucky Wish (4-Roll Cooldown + Ad)',
    content: 'Optional Wish pair (no 6+6; unset by default). Setting or changing your Wish triggers a 4-normal-roll cooldown countdown. Once 4 normal rolls finish, tap the Golden Star ✨ on your roll turn and watch a short Ad to trigger those exact numbers once per match.',
    example: 'If your Lucky Wish numbers total 7 while 0 tokens are on the open track and at least 1 token is in base, it also triggers Lucky 7!'
  },
  {
    number: 12,
    section: 'rules',
    badge: 'GUIDE 12 OF 13 • TURN TIMER',
    title: 'Guide 12: Optional Turn Timer',
    content: 'Choose an optional turn timer before play: 60s, 90s, 120s, or Off. When the timer is active and reaches 0, the game automatically plays the turn to keep the match moving (and auto-PASSes any open "Gul or Pass?" prompt).',
    example: 'Choose 60s for blitz pace, 90s for standard competition, 120s for deep planning, or Off for untimed play.'
  },
  {
    number: 13,
    section: 'rules',
    badge: 'GUIDE 13 OF 13 • HOW MATCH ENDS',
    title: 'Guide 13: How the Match Ends',
    content: 'The match ends immediately as soon as one player gets all 4 tokens onto their coloured home path (or centre home) with no unusable dead die remaining. Remaining players are ranked by their progress percentage.',
    example: 'Watch rival progress bars! Trailing players unite temporarily around ~75%–80% to stop the frontrunner.'
  }
];
