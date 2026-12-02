import { RuleCard } from '../types';

export const RULES_DATA: RuleCard[] = [
  {
    id: 1,
    title: 'The Goal & Seat Order',
    subtitle: 'All Four Tokens Onto Coloured Home Path',
    accentColorName: 'Neon Gold',
    hex: '#ffb703',
    glowHex: 'rgba(255, 183, 3, 0.6)',
    iconName: 'Trophy',
    category: 'Core Rules',
    shortDesc: 'Two games: 5-Way (5 players: Blue→Orange→Green→Red→Yellow) and 4-Way (Red→Green→Yellow→Blue, including 2-Way Green vs Blue). Get all 4 tokens home to win.',
    fullDesc: 'Rule 1: The goal & arenas. Ludo Dethroned features two games: 5-Way (5 players clockwise: Blue, Orange, Green, Red, Yellow across 70 steps) and 4-Way (4 players clockwise: Red, Green, Yellow, Blue/Cyan across 57 steps—plus a built-in 2-Way 1v1 option pitting opposite corners Green vs Blue/Cyan). Move all four tokens clockwise around the track and get all four onto your coloured home path (or into the centre home). The first player to get all 4 tokens onto their coloured home path wins immediately (following the Full-Roll Win Guard).',
    tacticalTip: 'Once all four tokens reach your coloured home path (or centre home) with no dead unspent die left behind, the match ends immediately.',
    antiLeaderMechanic: 'The match ends as soon as a player wins, so trailing players unite temporarily to stop the leader before all 4 tokens reach safety.',
    highlightDetails: {
      ruleNumber: 'RULE 01',
      keyMetric: '4 Tokens on Home Path',
      impactLevel: 'Extreme',
      unlockCondition: '5-Way (70 Steps) & 4-Way / 2-Way (57 Steps)'
    },
    faqs: [
      {
        question: 'How do I win?',
        answer: 'Be the first player to get all four of your tokens onto your coloured home path (or centre home) without leaving an unspent, unplayable die behind. The match ends immediately.'
      },
      {
        question: 'Do I have to reach the centre home to win?',
        answer: 'No. Getting all four tokens onto your coloured home path is enough. Tokens that reach the centre home also count.'
      },
      {
        question: 'Which seat colours play in 5-Way, 4-Way, and 2-Way?',
        answer: '5-Way plays clockwise as Blue → Orange → Green → Red → Yellow. 4-Way plays clockwise as Red → Green → Yellow → Blue/Cyan, and its built-in 2-Way (1v1) mode puts opposite corners Green vs Blue/Cyan head-to-head.'
      }
    ]
  },
  {
    id: 2,
    title: 'Two Dice, Combined Sprint & Full-Roll Guard',
    subtitle: 'Split, Double-Tap Sprint, or Full-Sum Entry (3 Cases)',
    accentColorName: 'Neon Green',
    hex: '#00ff66',
    glowHex: 'rgba(0, 255, 102, 0.6)',
    iconName: 'Dices',
    category: 'Core Rules',
    shortDesc: 'Roll two dice every turn: split across tokens, double-tap any active token for a Combined Sprint, and obey the 3-case Full-Roll Entry & Win Guard.',
    fullDesc: 'Rule 2: Two dice, Combined Sprint & Full-Roll Guard. Roll two dice every turn. With 2+ active tokens on track, apply one die per token OR double-tap an eligible on-path token (when both dice remain unspent) to fire a Combined Double-Die Sprint (up to 56/69). Full-Roll Home Entry & Win Guard: A single die can NEVER enter your coloured home path, reach Centre Home (56/69), or win the match while the second die stays unspent in THREE cases: (1) Lone Active Runner (only 1 token active on track), (2) Final 4th Outside Runner (3 tokens already inside coloured home path/Centre Home—you cannot win on 1 die like rolling 6+4 or 6+2 6 steps out unless an inner token spends the 4/2 first or the outside token uses the combined total within 56/69), or (3) Dead Remaining Die (no other token can legally play the leftover die). Both a Lone Runner and a Final Outside Runner may use the combined sum directly.',
    tacticalTip: 'Double-tap an active on-path runner to blitz both dice in one sprint—and when 3 tokens are inside, keep one inner token off Centre Home so it can absorb an odd second die!',
    antiLeaderMechanic: 'Blocking shortcut single-die wins with unspent dice keeps leaders vulnerable one extra turn outside their coloured lane.',
    highlightDetails: {
      ruleNumber: 'RULE 02',
      keyMetric: 'Double-Tap Sprint • 3-Case Guard',
      impactLevel: 'High',
      unlockCondition: 'Core Movement Engine'
    },
    faqs: [
      {
        question: 'Can I combine both dice on one token when 2+ tokens are out?',
        answer: 'Yes! Following the 4-Way rule, when both dice remain unspent you can double-tap an eligible on-path token to move it by the combined sum (up to 56/69), or use the combined move button for a Lone Runner or Final Outside Runner.'
      },
      {
        question: 'When does the Full-Roll Home Entry & Win Guard block a single-die move?',
        answer: 'In all three cases when the other die would stay unspent: (a) Lone Active Runner, (b) Final 4th Outside Runner trying to enter/win while 3 tokens are already >= coloured path start (e.g., rolling 6+4 or 6+2 six steps out), and (c) Dead Remaining Die where no other token on base/track can legally spend the second die.'
      },
      {
        question: 'What happens if I have no legal move?',
        answer: 'Your turn passes clockwise to the next player.'
      }
    ]
  },
  {
    id: 3,
    title: 'Sixes & Unlimited 6+6',
    subtitle: 'Leaving Base & Unlimited Double 6s',
    accentColorName: 'Neon Cyan',
    hex: '#00f0ff',
    glowHex: 'rgba(0, 240, 255, 0.6)',
    iconName: 'RotateCw',
    category: 'Core Rules',
    shortDesc: 'A single 6 brings a token out onto your safe start square. Double 6 (6+6) grants an extra turn with no consecutive limit.',
    fullDesc: 'Rule 3: Sixes & unlimited double 6s. All four tokens start safely in base. A single 6 deploys 1 token from base onto your start square (without granting an extra turn). Rolling 6+6 (double sixes) awards an extra turn—with zero 3-six forfeiture limit on consecutive double sixes.',
    tacticalTip: 'A single 6 gets you onto your protected start square immediately (about 31% odds with two dice), while 6+6 chains unlimited bonus rolls!',
    antiLeaderMechanic: 'Because there is no 3-six limit, endless 6+6 streaks allow trailing hunters to sprint across the board and catch the leader.',
    highlightDetails: {
      ruleNumber: 'RULE 03',
      keyMetric: 'Unlimited 6+6 Bonuses',
      impactLevel: 'High',
      unlockCondition: '6 Exits to Start • 6+6 Rerolls'
    },
    faqs: [
      {
        question: 'How do I bring a token out of base?',
        answer: 'Roll a 6. A single 6 deploys one token from base onto your safe start square.'
      },
      {
        question: 'Do I get an extra turn for rolling a single 6?',
        answer: 'No. Only rolling Double 6 (6+6) grants an extra turn—and with no consecutive limit.'
      },
      {
        question: 'Do I lose my turn if I roll three 6+6s in a row?',
        answer: 'No. There is no 3-six penalty limit in Ludo Dethroned.'
      }
    ]
  },
  {
    id: 4,
    title: 'Capturing, Reroll & 1x Shield',
    subtitle: 'Equal or Outnumber (myCount >= otherCount)',
    accentColorName: 'Neon Red',
    hex: '#ff1e42',
    glowHex: 'rgba(255, 30, 66, 0.6)',
    iconName: 'Swords',
    category: 'Movement & Combat',
    shortDesc: 'Landing on a non-safe square captures opponent tokens when myCount >= otherCount and grants a reroll. Local/VS AI offers a 1x Match Token Shield Ad.',
    fullDesc: 'Rule 4: Capturing, reroll & 1x Save Token Shield. Landing on a non-safe open square captures all opponent tokens of a rival colour there whenever your tokens on that square equal or outnumber theirs (myCount >= otherCount—counting your arriving token plus any friendly tokens already standing on that square). Every capture returns opponents to base and grants you one extra turn. In Local / VS Bot matches ONLY (disabled Online), if a human player is about to be captured, a short countdown prompt lets them watch a Rewarded Ad once per match (1x Save Token Shield) to block that capture.',
    tacticalTip: 'If a friendly token already stands on an enemy square—or two friendly tokens converge—your arriving token matches their count (2 >= 2) and captures the whole enemy stack!',
    antiLeaderMechanic: 'A single strike resets the leader’s progress back to base and hands the attacker an immediate bonus turn to press the attack.',
    highlightDetails: {
      ruleNumber: 'RULE 04',
      keyMetric: 'myCount >= otherCount',
      impactLevel: 'Extreme',
      unlockCondition: 'Non-Safe Open Squares • 1x AI/Local Shield'
    },
    faqs: [
      {
        question: 'How do I capture an opponent’s tokens?',
        answer: 'Land on a non-safe open square where your total tokens on that square equal or outnumber theirs (myCount >= otherCount).'
      },
      {
        question: 'What is the 1x Match Save Token Shield?',
        answer: 'In offline Local / VS Bot modes only (disabled in Online Multiplayer), when an opponent is about to capture your token, a 10–12s prompt lets you watch a Rewarded Ad once per match to shield that token from returning to base.'
      },
      {
        question: 'Do I get a bonus turn for capturing?',
        answer: 'Yes. Every executed capture grants one reroll.'
      }
    ]
  },
  {
    id: 5,
    title: 'Safe Places',
    subtitle: 'Start Squares, Star Squares, Path & Base',
    accentColorName: 'Neon Sky Blue',
    hex: '#00a6ff',
    glowHex: 'rgba(0, 166, 255, 0.6)',
    iconName: 'Star',
    category: 'Movement & Combat',
    shortDesc: 'A token cannot be captured on any start square, star square, its coloured home path, or in base.',
    fullDesc: 'Rule 5: Safe places. Tokens are 100% immune from capture when resting on any start square, any star square, their own coloured home path, or inside base. Both start squares and star squares are safe sanctuaries for every player around the shared track.',
    tacticalTip: 'Use both start squares and star squares as safe pit stops whenever rivals trail within 1–12 squares behind you.',
    antiLeaderMechanic: 'Only open non-safe squares expose the leader, turning the gaps between start and star squares into tense ambush zones.',
    highlightDetails: {
      ruleNumber: 'RULE 05',
      keyMetric: 'Start + Star Squares Safe',
      impactLevel: 'Tactical',
      unlockCondition: 'Start, Star, Home Path & Base'
    },
    faqs: [
      {
        question: 'Which squares on the shared track are safe?',
        answer: 'All Start squares and all Star squares are safe for every player.'
      },
      {
        question: 'Can a token be captured on its coloured home path or in base?',
        answer: 'No. Your coloured home path, centre home, and base are completely immune from capture.'
      },
      {
        question: 'Can opponents land on a start or star square I occupy?',
        answer: 'Yes, tokens can peacefully coexist on start squares and star squares without capturing.'
      }
    ]
  },
  {
    id: 6,
    title: 'Pairs & Stacks',
    subtitle: 'Double Tokens: Shield vs. Risk',
    accentColorName: 'Neon Orange',
    hex: '#ff5e00',
    glowHex: 'rgba(255, 94, 0, 0.6)',
    iconName: 'Users',
    category: 'Movement & Combat',
    shortDesc: 'Two or more friendly tokens on a non-safe square form a shield that blocks a lone attacker; capturing requires myCount >= otherCount.',
    fullDesc: 'Rule 6: Pairs & stacks. Two, three, or four friendly tokens of the same colour on a non-safe square form a protected stack/shield. A lone opponent cannot capture a 2+ stack (capturing requires myCount >= otherCount—either an attacker joining a friendly token already on that square, or two attackers landing together with both dice). Moving 1 token off a stack leaves partner tokens stationary, which can expose remaining pieces when rivals are near.',
    tacticalTip: 'Stacking protects against single chasers, but moving one token forward leaves the partner exposed unless a second token or star square is safe.',
    antiLeaderMechanic: 'Coordinating a 2-token stack strike lets hunters crack a leader’s defensive pair and earn a bonus reroll.',
    highlightDetails: {
      ruleNumber: 'RULE 06',
      keyMetric: '2–4 Token Stack Shield',
      impactLevel: 'Tactical',
      unlockCondition: 'Defeated only by myCount >= otherCount'
    },
    faqs: [
      {
        question: 'What is a pair or stack?',
        answer: 'Two or more friendly tokens (2, 3, or 4) of the same colour standing on the same square.'
      },
      {
        question: 'How can a stack of 2 tokens be captured on a non-safe square?',
        answer: 'Whenever an attacker puts at least as many tokens on that square (myCount >= otherCount)—for example by landing two tokens there using both dice, or landing 1 token to join 1 friendly token already standing there.'
      },
      {
        question: 'Can I split my stack freely?',
        answer: 'Yes. Moving 1 token off a stack leaves its partner token stationary on that square.'
      }
    ]
  },
  {
    id: 7,
    title: 'Missed Capture Penalty',
    subtitle: 'Compulsory Quota, Mid-Turn Upgrade & Match 4+ Save',
    accentColorName: 'Neon Magenta',
    hex: '#ff007f',
    glowHex: 'rgba(255, 0, 127, 0.6)',
    iconName: 'AlertTriangle',
    category: 'Movement & Combat',
    shortDesc: 'Capturing is compulsory (2 required if 2 sequential single captures exist, else 1). Mid-turn unlocked captures also count; dodging home still penalizes.',
    fullDesc: `Rule 7: Compulsory capture quota, mid-turn upgrade & penalty save.
• Capture Options: Evaluates single-die captures, 2-die combined captures (final square only), and 2-token pair/stack captures on non-safe open squares.
• Required Quota (5-Way Canonical Rule): If 2 sequential single-die captures are possible on your roll (capturing with Die 1 leaves Die 2 able to capture too), 2 captures are required—even if a combined-total or pair capture option also exists! Otherwise, if any capture option exists, 1 capture is required.
• Mid-Turn Newly Unlocked Captures: Even if your initial roll had 0 captures, advancing Die 1 into range where Die 2 can now capture upgrades the turn requirement mid-turn.
• Penalty: If captures made < required at turn end, every candidate token that held a capture option returns to base—even if it dodged onto its safe coloured home path!
• Capture Warning & Match 4+ Penalty Save: Your first 3 matches show a free confirmation warning (First 3 Matches, Always ON, or Off in Settings). From Match 4+ onward (when warning isn't Off, in Solo vs AI / active online play), attempting a move that triggers an unavoidable penalty offers "Watch Ad & Save Yourself" up to 2x per match.`,
    tacticalTip: 'Scan for 2 sequential captures AND check whether Die 1 opens a new capture for Die 2—dodging into your coloured home path never shields a candidate token!',
    antiLeaderMechanic: 'Even the frontrunner cannot dodge an open-track capture to rush inside safely; skipping sends the dodging token straight back to base.',
    highlightDetails: {
      ruleNumber: 'RULE 07',
      keyMetric: 'Sequential 2-Capture Priority',
      impactLevel: 'Extreme',
      unlockCondition: 'Mid-Turn Check • Match 4+ 2x Ad Save'
    },
    faqs: [
      {
        question: 'How is the required capture quota decided when multiple options exist?',
        answer: 'Following the 5-Way rule, if 2 sequential single-die captures are possible (Die 1 captures and then Die 2 can capture too), 2 captures are required—even if a combined or pair capture option also exists. Otherwise 1 capture is required.'
      },
      {
        question: 'What happens if moving Die 1 creates a new capture for Die 2 mid-turn?',
        answer: 'The turn obligation upgrades automatically mid-turn! You must take that newly unlocked capture with Die 2 or pay the Missed Capture Penalty.'
      },
      {
        question: 'How do Capture Warning and Match 4+ Penalty Save work?',
        answer: 'Your first 3 matches give a free confirmation warning (configurable in Settings: First 3 Matches, Always ON, or Off). From Match 4+ onward, triggering an unavoidable penalty lets you watch a Rewarded Ad (up to 2x per match) to abort that move and pick another token.'
      }
    ]
  },
  {
    id: 8,
    title: 'Centre Home (Gul or Pass?)',
    subtitle: 'Exact Full-Roll • GUL Bonus vs Safe PASS',
    accentColorName: 'Neon Amber',
    hex: '#ff8800',
    glowHex: 'rgba(255, 136, 0, 0.6)',
    iconName: 'Crown',
    category: 'Bonuses & Special',
    shortDesc: 'Reaching Centre Home needs an exact roll without leaving a dead unspent die. Lone active runners choose GUL (extra turn) or PASS (stay safe).',
    fullDesc: 'Rule 8: Centre home (Gul or Pass?). Moving into Centre Home (56 in 4-Way / 69 in 5-Way) requires an exact roll—and single-die entry/win is blocked if another unspent die remains unusable (including when 3 tokens are inside and the 4th outside token rolls 6+4/6+2 6 steps away). When you have only 1 active runner on track reaching Centre Home on the full roll, "Gul or Pass?" opens: choose GUL (finish + Bonus Turn) or PASS (stay safe on your coloured home path and pass turn). With 2+ active tokens on track, GUL enters directly. If the Turn Timer expires on the prompt, it automatically resolves as PASS.',
    tacticalTip: 'Choosing PASS preserves a lone runner safely on your coloured home path without forcing an extra roll—or choose GUL when you want the bonus turn!',
    antiLeaderMechanic: 'Reaching Centre Home counts toward your 4-token finish, while Full-Roll Win Guard prevents half-roll lucky finishes.',
    highlightDetails: {
      ruleNumber: 'RULE 08',
      keyMetric: 'GUL (Reroll) or PASS (Safe)',
      impactLevel: 'Tactical',
      unlockCondition: 'Exact Roll • Timer Auto-PASS'
    },
    faqs: [
      {
        question: 'When does "Gul or Pass?" appear?',
        answer: 'Only when you have 1 active runner reaching Centre Home (56 in 4-Way / 69 in 5-Way) on the full roll. With 2+ active tokens on track, GUL enters directly.'
      },
      {
        question: 'Can my 4th final outside token enter Centre Home and win using just 1 die?',
        answer: 'Only if your other unspent die is legally played first by an inner token (e.g., spending the 2 in 6+2 inside first), or if the outside token uses the combined total within 56/69.'
      }
    ]
  },
  {
    id: 9,
    title: 'Lucky 7',
    subtitle: '0 Open-Track & ≥1 Base = 6+6 Bonus',
    accentColorName: 'Neon Yellow',
    hex: '#ffe600',
    glowHex: 'rgba(255, 230, 0, 0.6)',
    iconName: 'Sparkles',
    category: 'Bonuses & Special',
    shortDesc: 'With 0 tokens on the open track AND at least 1 token still in base, rolling 1+6, 2+5, or 3+4 converts to 6+6 + Extra Turn.',
    fullDesc: 'Rule 9: Lucky 7. When zero tokens are on the open track AND at least 1 token is still in base (1–4 tokens in base, remaining tokens safely on your coloured home path or in centre home), rolling a total of 7 (1+6, 2+5, or 3+4) converts automatically into Double 6 (6+6) plus an Extra Turn! Up to two tokens can emerge from base on that turn. If even 1 token is on the open track—or no tokens remain in base—a 7 plays as an ordinary 7.',
    tacticalTip: 'A total of 7 hits 6 times in 36 (~17%). When restarting from base, Lucky 7 launches up to two tokens onto your safe start square plus gives you an extra roll.',
    antiLeaderMechanic: 'Trailing players knocked back to base can explode back onto the board with 6+6 and an immediate extra turn.',
    highlightDetails: {
      ruleNumber: 'RULE 09',
      keyMetric: 'Sum of 7 → 6+6 + Extra Turn',
      impactLevel: 'Extreme',
      unlockCondition: '0 Open Track & ≥1 Token in Base'
    },
    faqs: [
      {
        question: 'When does Lucky 7 activate?',
        answer: 'Only when you have 0 tokens on the open track AND at least 1 token still in base (any finished/home-path tokens do not block it).'
      },
      {
        question: 'What if I have 0 tokens on the open track and 0 tokens in base (all 4 already in home path)?',
        answer: 'Lucky 7 does not trigger when no tokens are left in base—your 7 is rolled normally.'
      },
      {
        question: 'Does Lucky Wish totaling 7 also trigger Lucky 7?',
        answer: 'Yes, when 0 tokens are on the open track and at least 1 token is still in base.'
      }
    ]
  },
  {
    id: 10,
    title: 'Lucky Wish',
    subtitle: 'Optional Pair • 4-Roll Cooldown + Ad Roll',
    accentColorName: 'Neon Purple',
    hex: '#c026ff',
    glowHex: 'rgba(192, 38, 255, 0.6)',
    iconName: 'Star',
    category: 'Bonuses & Special',
    shortDesc: 'Optional Wish pair (no 6+6): setting/changing starts a 4-roll cooldown. Once unlocked, watch an Ad via Golden Star once per match to roll it.',
    fullDesc: 'Rule 10: Lucky Wish (4-Way Rule). Before or during the match, you can optionally choose any two dice numbers (Double 6 is not allowed; unset is no wish). Setting or changing your Lucky Wish starts a 4-normal-roll cooldown countdown—you must complete 4 normal rolls before the Golden Star ✨ unlocks. Once the 4-roll countdown hits 0, tap the Golden Star ✨ on your roll turn and watch a short Rewarded Ad to trigger those exact numbers once per match (then no more Wish for that match).',
    tacticalTip: 'Set your Lucky Wish early so the 4-roll cooldown completes right when the endgame or anti-leader ambush heats up!',
    antiLeaderMechanic: 'The 4-roll cooldown keeps Lucky Wish strategic rather than an instant Turn-1 ambush—while still letting you strike a fleeing leader once unlocked.',
    highlightDetails: {
      ruleNumber: 'RULE 10',
      keyMetric: '4-Roll Cooldown + 1x Ad Roll',
      impactLevel: 'High',
      unlockCondition: 'Optional Pair (No 6+6) • 4 Rolls'
    },
    faqs: [
      {
        question: 'Why is the Golden Star locked at the start after setting my Wish?',
        answer: 'Under the 4-Way Lucky Wish rule, setting or changing your Wish enters a 4-roll cooldown countdown. Complete 4 normal rolls first to unlock the Golden Star, then watch a short Ad on your roll turn to activate it once per match.'
      },
      {
        question: 'Is Lucky Wish mandatory before starting a match?',
        answer: 'No. By default it is optional (no wish until set), and you can set, change, or clear it (excluding 6+6) at any time—each set/change resets the 4-roll countdown.'
      },
      {
        question: 'Can a Lucky Wish trigger Lucky 7?',
        answer: 'Yes, if your chosen numbers add up to 7 while 0 tokens are on the open track and at least 1 token is still in base.'
      }
    ]
  },
  {
    id: 11,
    title: 'Optional Turn Timer',
    subtitle: '60s, 90s, 120s or Off • Auto-Play at 0',
    accentColorName: 'Neon Mint',
    hex: '#00f5d4',
    glowHex: 'rgba(0, 245, 212, 0.6)',
    iconName: 'Clock',
    category: 'Match Settings',
    shortDesc: 'Host selects 60s, 90s, 120s, or Off. When active timer hits 0, the game automatically plays the turn (and auto-PASSes Gul).',
    fullDesc: 'Rule 11: Optional turn timer. Before play, the host chooses 60s, 90s, 120s, or Off. When the active timer reaches 0, the game automatically plays out your turn (auto-rolling if needed and making legal moves while respecting compulsory captures). If a "Gul or Pass?" prompt is open at 0s, it automatically resolves as PASS.',
    tacticalTip: 'Pick 60s for turbo blitz matches, 90s for classic pacing, 120s for deep calculations, or Off for relaxed friend rooms.',
    antiLeaderMechanic: 'Prevents stalling and keeps every table brisk, decisive, and relentless.',
    highlightDetails: {
      ruleNumber: 'RULE 11',
      keyMetric: 'Auto-Play at 0s',
      impactLevel: 'Tactical',
      unlockCondition: '60s, 90s, 120s, or Off'
    },
    faqs: [
      {
        question: 'What happens when the Turn Timer reaches 0?',
        answer: 'The game automatically plays your turn (auto-rolls if needed and executes legal moves) so the match keeps moving.'
      },
      {
        question: 'What happens if the timer runs out during "Gul or Pass?"?',
        answer: 'It automatically chooses PASS, leaving the token safely on its coloured home path and passing the turn.'
      },
      {
        question: 'Can we play without a turn timer?',
        answer: 'Yes. The host can turn the timer Off before starting.'
      }
    ]
  },
  {
    id: 12,
    title: 'End of the Match',
    subtitle: 'Instant T20 Finish & Progress Rankings',
    accentColorName: 'Neon Pink',
    hex: '#ff2a85',
    glowHex: 'rgba(255, 42, 133, 0.6)',
    iconName: 'BarChart3',
    category: 'Match Settings',
    shortDesc: 'The match ends the instant 1 player wins; remaining players rank by progress percentage (and see captures & penalties).',
    fullDesc: 'Rule 12: How the match ends. Modeled like a T20 match rather than a Test match, gameplay stops the exact second one player places all 4 tokens onto their coloured home path (or centre home). All remaining seats rank immediately by overall progress percentage, alongside match stats for Captures Made and Compulsory Penalties.',
    tacticalTip: 'Watch rival progress bars closely—once someone hits ~75%–80% with 2+ advancing tokens, temporarily pressure or ambush them before they cross the finish line!',
    antiLeaderMechanic: 'Because nobody keeps playing for second place, every rival has maximum incentive to hunt and dethrone the leader.',
    highlightDetails: {
      ruleNumber: 'RULE 12',
      keyMetric: 'Instant Match Conclusion',
      impactLevel: 'Extreme',
      unlockCondition: 'Progress %, Captures & Penalties'
    },
    faqs: [
      {
        question: 'When does the match end?',
        answer: 'The instant one player gets all 4 tokens onto their coloured home path (or centre home).'
      },
      {
        question: 'How are the remaining players ranked?',
        answer: 'Ranks 2nd through last (up to 5th in 5-Way or 4th in 4-Way) are sorted by progress percentage on the progress bar.'
      },
      {
        question: 'Does temporary alliance against the leader happen without permanent teams?',
        answer: 'Yes—Sacrifice & Alliance means trailing players often ambush the leader or feed tactical rerolls when a rival approaches 75%–80%, with no permanent teams.'
      }
    ]
  }
];

const DARK_NEON_SURFACES: Record<number, { rest: string; hover: string }> = {
  1: {
    rest: 'radial-gradient(circle at 50% 0%, rgba(255, 183, 3, 0.42) 0%, transparent 70%), linear-gradient(145deg, rgba(68, 38, 4, 0.90) 0%, rgba(112, 62, 6, 0.86) 50%, rgba(42, 22, 2, 0.92) 100%)',
    hover: 'radial-gradient(circle at 50% 0%, rgba(255, 183, 3, 0.58) 0%, transparent 72%), linear-gradient(145deg, rgba(86, 48, 5, 0.94) 0%, rgba(138, 76, 8, 0.90) 50%, rgba(54, 28, 3, 0.95) 100%)',
  },
  2: {
    rest: 'radial-gradient(circle at 50% 0%, rgba(0, 255, 102, 0.38) 0%, transparent 70%), linear-gradient(145deg, rgba(4, 56, 28, 0.90) 0%, rgba(7, 94, 48, 0.86) 50%, rgba(3, 36, 18, 0.92) 100%)',
    hover: 'radial-gradient(circle at 50% 0%, rgba(0, 255, 102, 0.55) 0%, transparent 72%), linear-gradient(145deg, rgba(6, 72, 36, 0.94) 0%, rgba(10, 118, 60, 0.90) 50%, rgba(4, 46, 23, 0.95) 100%)',
  },
  3: {
    rest: 'radial-gradient(circle at 50% 0%, rgba(0, 240, 255, 0.40) 0%, transparent 70%), linear-gradient(145deg, rgba(4, 48, 76, 0.90) 0%, rgba(7, 82, 124, 0.86) 50%, rgba(3, 32, 52, 0.92) 100%)',
    hover: 'radial-gradient(circle at 50% 0%, rgba(0, 240, 255, 0.56) 0%, transparent 72%), linear-gradient(145deg, rgba(6, 62, 98, 0.94) 0%, rgba(9, 104, 154, 0.90) 50%, rgba(4, 42, 68, 0.95) 100%)',
  },
  4: {
    rest: 'radial-gradient(circle at 50% 0%, rgba(255, 30, 66, 0.42) 0%, transparent 70%), linear-gradient(145deg, rgba(72, 6, 20, 0.90) 0%, rgba(118, 10, 34, 0.86) 50%, rgba(46, 4, 13, 0.92) 100%)',
    hover: 'radial-gradient(circle at 50% 0%, rgba(255, 30, 66, 0.58) 0%, transparent 72%), linear-gradient(145deg, rgba(92, 8, 26, 0.94) 0%, rgba(146, 13, 42, 0.90) 50%, rgba(58, 5, 17, 0.95) 100%)',
  },
  5: {
    rest: 'radial-gradient(circle at 50% 0%, rgba(0, 166, 255, 0.42) 0%, transparent 70%), linear-gradient(145deg, rgba(6, 34, 88, 0.90) 0%, rgba(10, 58, 144, 0.86) 50%, rgba(4, 22, 58, 0.92) 100%)',
    hover: 'radial-gradient(circle at 50% 0%, rgba(0, 166, 255, 0.58) 0%, transparent 72%), linear-gradient(145deg, rgba(8, 44, 112, 0.94) 0%, rgba(14, 74, 178, 0.90) 50%, rgba(5, 28, 74, 0.95) 100%)',
  },
  6: {
    rest: 'radial-gradient(circle at 50% 0%, rgba(255, 94, 0, 0.42) 0%, transparent 70%), linear-gradient(145deg, rgba(74, 24, 4, 0.90) 0%, rgba(122, 40, 6, 0.86) 50%, rgba(48, 15, 2, 0.92) 100%)',
    hover: 'radial-gradient(circle at 50% 0%, rgba(255, 94, 0, 0.58) 0%, transparent 72%), linear-gradient(145deg, rgba(94, 31, 5, 0.94) 0%, rgba(152, 50, 8, 0.90) 50%, rgba(62, 20, 3, 0.95) 100%)',
  },
  7: {
    rest: 'radial-gradient(circle at 50% 0%, rgba(255, 0, 127, 0.42) 0%, transparent 70%), linear-gradient(145deg, rgba(72, 5, 44, 0.90) 0%, rgba(118, 9, 72, 0.86) 50%, rgba(46, 3, 28, 0.92) 100%)',
    hover: 'radial-gradient(circle at 50% 0%, rgba(255, 0, 127, 0.58) 0%, transparent 72%), linear-gradient(145deg, rgba(92, 7, 56, 0.94) 0%, rgba(148, 12, 90, 0.90) 50%, rgba(58, 4, 36, 0.95) 100%)',
  },
  8: {
    rest: 'radial-gradient(circle at 50% 0%, rgba(255, 136, 0, 0.42) 0%, transparent 70%), linear-gradient(145deg, rgba(70, 30, 4, 0.90) 0%, rgba(116, 50, 6, 0.86) 50%, rgba(45, 19, 2, 0.92) 100%)',
    hover: 'radial-gradient(circle at 50% 0%, rgba(255, 136, 0, 0.58) 0%, transparent 72%), linear-gradient(145deg, rgba(90, 39, 5, 0.94) 0%, rgba(144, 63, 8, 0.90) 50%, rgba(58, 25, 3, 0.95) 100%)',
  },
  9: {
    rest: 'radial-gradient(circle at 50% 0%, rgba(255, 230, 0, 0.38) 0%, transparent 70%), linear-gradient(145deg, rgba(60, 48, 4, 0.90) 0%, rgba(98, 78, 6, 0.86) 50%, rgba(38, 30, 2, 0.92) 100%)',
    hover: 'radial-gradient(circle at 50% 0%, rgba(255, 230, 0, 0.55) 0%, transparent 72%), linear-gradient(145deg, rgba(78, 62, 5, 0.94) 0%, rgba(124, 98, 8, 0.90) 50%, rgba(50, 40, 3, 0.95) 100%)',
  },
  10: {
    rest: 'radial-gradient(circle at 50% 0%, rgba(192, 38, 255, 0.44) 0%, transparent 70%), linear-gradient(145deg, rgba(48, 6, 82, 0.90) 0%, rgba(82, 10, 136, 0.86) 50%, rgba(30, 4, 54, 0.92) 100%)',
    hover: 'radial-gradient(circle at 50% 0%, rgba(192, 38, 255, 0.60) 0%, transparent 72%), linear-gradient(145deg, rgba(64, 8, 106, 0.94) 0%, rgba(104, 14, 170, 0.90) 50%, rgba(40, 5, 70, 0.95) 100%)',
  },
  11: {
    rest: 'radial-gradient(circle at 50% 0%, rgba(0, 245, 212, 0.38) 0%, transparent 70%), linear-gradient(145deg, rgba(4, 54, 50, 0.90) 0%, rgba(7, 90, 84, 0.86) 50%, rgba(3, 34, 32, 0.92) 100%)',
    hover: 'radial-gradient(circle at 50% 0%, rgba(0, 245, 212, 0.55) 0%, transparent 72%), linear-gradient(145deg, rgba(6, 70, 65, 0.94) 0%, rgba(10, 114, 106, 0.90) 50%, rgba(4, 44, 42, 0.95) 100%)',
  },
  12: {
    rest: 'radial-gradient(circle at 50% 0%, rgba(255, 42, 133, 0.42) 0%, transparent 70%), linear-gradient(145deg, rgba(70, 8, 42, 0.90) 0%, rgba(116, 13, 68, 0.86) 50%, rgba(44, 5, 26, 0.92) 100%)',
    hover: 'radial-gradient(circle at 50% 0%, rgba(255, 42, 133, 0.58) 0%, transparent 72%), linear-gradient(145deg, rgba(90, 10, 54, 0.94) 0%, rgba(146, 17, 86, 0.90) 50%, rgba(56, 6, 34, 0.95) 100%)',
  },
};

export function getDarkNeonCardBackground(ruleId: number, isHovered = false): string {
  const surface = DARK_NEON_SURFACES[ruleId] || DARK_NEON_SURFACES[3];
  return isHovered ? surface.hover : surface.rest;
}
