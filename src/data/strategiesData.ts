export interface StrategySection {
  id: string;
  number: string;
  title: string;
  content: string[];
  bulletPoints?: string[];
  numberedList?: string[];
}

export const STRATEGIES_DATA: StrategySection[] = [
  {
    id: 'safe-places',
    number: '6.1',
    title: 'Learn the safe places',
    content: [
      'Start squares, star squares, your coloured home path, centre home, and your base are all safe. A token on a start square or star square cannot be captured, so use both as safe stops while you travel. Once a token reaches your coloured home path, it cannot be captured there—unless that token itself triggers a Missed Capture Penalty by dodging an open-track capture!'
    ]
  },
  {
    id: 'the-opening',
    number: '6.2',
    title: 'The opening: get tokens out',
    content: [
      'You need a 6 to leave base (or Lucky 7 when 0 tokens are on the open track and at least 1 token is in base). With two dice, the chance that at least one die shows a 6 is 11 in 36, about 31%, on any roll. Rolling 6+6 also gives you an unlimited extra turn. Remember that leaving a token on the open track disables Lucky 7 until your open track is empty again (see 6.10).'
    ]
  },
  {
    id: 'using-two-dice-well',
    number: '6.3',
    title: 'Using two dice, Double-Tap Sprint & Full-Roll Guard',
    content: [],
    bulletPoints: [
      'With 2+ active tokens on track, move one die at a time—OR double-tap an eligible on-path token when both dice remain unspent for a Combined Double-Die Sprint (<= 56 in 4-Way / <= 69 in 5-Way).',
      'Full-Roll Entry & Win Guard (3 Cases): A single die cannot enter your coloured home path, reach Centre Home, or win while the second die remains unspent for (1) a Lone Active Runner, (2) a Final 4th Outside Runner with 3 inside (e.g., 6+4 or 6+2 six steps out must spend 4/2 inside first or use combined total), or (3) a Dead Remaining Die.',
      'Before moving, scan all four options: Die 1, Die 2, Combined Sprint (Double-Tap or Lone/4th Outside total), and 2-token pair captures.'
    ]
  },
  {
    id: 'scan-for-captures',
    number: '6.4',
    title: 'Always scan sequential & mid-turn captures first',
    content: [
      'Capturing on non-safe open squares is compulsory across single-die, 2-die total (final square only), and 2-token pair captures (myCount >= otherCount). Under the 5-Way rule, if 2 sequential single-die captures exist, BOTH 2 are required even if a pair/total option exists; moving Die 1 into capture range for Die 2 also unlocks a mid-turn obligation. Missing your quota sends non-capturing option tokens back to base (even if dodging onto the home path). Match 1–3 give free warnings; Match 4+ offers 2x Ad Penalty Saves.'
    ]
  },
  {
    id: 'choosing-what-to-capture',
    number: '6.5',
    title: 'Choosing what to capture (and Local 1x Shield)',
    content: [
      'When 1 capture satisfies the quota across competing options (no 2-sequential capture path exists), prefer these targets in order:',
      'Every capture clears all opponent tokens of that colour on the square and gives you 1 reroll. Note: in Local / VS Bot modes only, a human victim holds a once-per-match 1x Save Token Shield Ad!'
    ],
    numberedList: [
      'The leader’s token.',
      'The opponent token that has travelled furthest.',
      'A token that threatens your own exposed tokens.'
    ]
  },
  {
    id: 'defence',
    number: '6.6',
    title: 'Defence: Stacks, Start & Star Squares',
    content: [],
    bulletPoints: [
      'On non-safe stretches of track, an opponent token up to 12 squares behind yours can reach it in one roll (max 6+6 = 12). Squares 1–6 ahead are highest risk.',
      'Stack 2, 3, or 4 friendly tokens on a square to form a shield. A lone opponent cannot capture a 2+ stack—capturing requires myCount >= otherCount (matching or outnumbering defenders).',
      'Beware splitting a stack: moving 1 token leaves partner(s) stationary on that square. Leaving a lone token exposed near rivals can invite an easy capture.',
      'Stop on Start squares, Star squares, or move onto your coloured home path whenever possible.'
    ]
  },
  {
    id: 'if-you-are-the-leader',
    number: '6.7',
    title: 'If you are the leader',
    content: [],
    bulletPoints: [
      'Only your tokens on non-safe open squares can be captured. Start squares, star squares, and your coloured home path are safe.',
      'Travel in stacks of 2+ where possible, hop from Start/Star square to Star square, and rush tokens onto your coloured home path.',
      'Expect heavy pressure: once you reach ~75%–80% progress with 2+ advancing tokens, both AI and human rivals unite temporarily to block or ambush your front runners.',
      'Do not skip compulsory captures—even stepping into your coloured home path will send a dodging token back to base.'
    ]
  },
  {
    id: 'if-you-are-behind',
    number: '6.8',
    title: 'Sacrifice & Temporary Alliance Against the Leader',
    content: [],
    bulletPoints: [
      'No permanent teams exist—but when any rival hits ~75%–80% progress with 2+ advancing tokens, temporary pressure is essential.',
      'Any trailing player can strike the leader, and every capture awards an immediate reroll.',
      'Sacrifice & Alliance: Trailing players (and AI) may intentionally position a token so a temporary ally captures it to gain a reroll and hit the leader right ahead. Only sacrifice when it creates a real strike on the frontrunner.'
    ]
  },
  {
    id: 'using-penalty-on-purpose',
    number: '6.9',
    title: 'Using the Missed Capture Penalty on purpose',
    content: [
      'Rule 7 sends any candidate token back to base if captures made fail to meet the required quota. Experienced players occasionally accept that penalty intentionally for two tactical reasons:',
      'Use this only when the sacrificed token has little progress to lose, or when intercepting the leader outweighs your current track position.'
    ],
    bulletPoints: [
      'To re-enter behind the leader. Because Start squares are adjacent to rival paths, returning to base can reposition you behind a fleeing leader once you roll a 6.',
      'To clear the open track for Lucky 7. Lucky 7 requires 0 tokens on the open track AND at least 1 token still in base.'
    ]
  },
  {
    id: 'planning-for-lucky-7',
    number: '6.10',
    title: 'Planning for Lucky 7',
    content: [],
    bulletPoints: [
      'Lucky 7 triggers ONLY when you have 0 tokens on the open track AND at least 1 token still in base.',
      'Any roll totaling 7 (1+6, 2+5, 3+4) hits 6 times in 36 (~17%) and converts immediately into 6+6 + Extra Turn.',
      'If no tokens remain in base (all 4 are already on your coloured home path or in centre home), Lucky 7 no longer applies.'
    ]
  },
  {
    id: 'choosing-wish-numbers',
    number: '6.11',
    title: 'Timing your 4-roll Lucky Wish',
    content: [
      'Lucky Wish is optional by default (no wish until chosen; any pair except 6+6). Setting or changing it triggers a 4-normal-roll cooldown before the Golden Star ✨ unlocks for a once-per-match Rewarded Ad roll.'
    ],
    bulletPoints: [
      'Set your Wish early so the 4-roll cooldown clears before the critical late-game race.',
      'Two numbers totaling 7 (6+1, 5+2, or 4+3) trigger Lucky 7 when 0 tokens are on the open track and at least 1 token is in base.',
      'Once unlocked, save your Golden Star for crossing onto your coloured home path, using "Gul or Pass?", or striking the leader.'
    ]
  },
  {
    id: 'the-endgame',
    number: '6.12',
    title: 'The endgame, 4th-Token Guard & "Gul or Pass?"',
    content: [],
    bulletPoints: [
      'You win the instant all 4 tokens reach your coloured home path (or centre home) without leaving an unspent, unusable die behind.',
      'With 3 tokens inside and your 4th outside runner approaching Centre Home (e.g., 6 steps out with 6+4 or 6+2), keep an inner token off Centre Home so it can spend the 4 or 2 first.',
      'When only 1 active runner reaches Centre Home (56 in 4-Way / 69 in 5-Way) on the full roll, "Gul or Pass?" lets you choose: GUL to finish in centre home + earn a Bonus Turn, or PASS to hold your token safely on its coloured home path and pass your turn. With 2+ active tokens on track, GUL enters directly.',
      'Always verify compulsory captures near your home entrance—dodging onto the coloured home path still triggers the penalty!'
    ]
  },
  {
    id: 'choosing-turn-timer',
    number: '6.13',
    title: 'Choosing a turn timer',
    content: [
      'The room host sets the optional timer before starting. If the active timer hits 0, the game automatically plays your turn (and auto-PASSes any open "Gul or Pass?" prompt).'
    ],
    bulletPoints: [
      '60 seconds: rapid blitz.',
      '90 seconds: balanced competitive pace.',
      '120 seconds: deep tactical planning.',
      'Off: relaxed untimed matches.'
    ]
  },
  {
    id: 'common-mistakes',
    number: '6.14',
    title: 'Common mistakes',
    content: [],
    bulletPoints: [
      'Missing 2 sequential single-die captures or mid-turn unlocked captures after Die 1 (even when slipping onto the coloured home path!).',
      'Parking 3 tokens inside Centre Home (Gul) too early and hitting a Final 4th Outside Runner Win Guard deadlock on 6+4 or 6+2.',
      'Forgetting the 3-case Full-Roll Entry & Win Guard blocks single-die home entry when the second die remains dead.',
      'Changing Lucky Wish mid-match and accidentally resetting its 4-normal-roll cooldown countdown.',
      'Letting the timer expire during a "Gul or Pass?" prompt when you wanted the GUL bonus turn (timeout auto-PASSes).'
    ]
  },
  {
    id: 'quick-decision-guide',
    number: '6.15',
    title: 'Quick decision guide',
    content: [],
    bulletPoints: [
      '2 sequential single-die captures exist? Take BOTH first; otherwise fulfill 1 capture and watch Die 2 mid-turn unlocks.',
      '2+ active tokens & both dice unspent? Split tactically or double-tap an on-path runner for a Combined Sprint.',
      '3 tokens inside home path? Keep one off Centre Home until your 4th runner clears the Full-Roll Win Guard.',
      'Rival at ~75%–80%? Shift into Sacrifice & Alliance mode to stall them!',
      '0 tokens on open track and ≥1 in base? Aim for Lucky 7 (1+6, 2+5, 3+4 → 6+6 + Extra Turn).'
    ]
  },
  {
    id: 'think-t20-not-test',
    number: '6.16',
    title: 'Think T20, not Test',
    content: [
      'Whether you play the 5-Way warzone (Blue→Orange→Green→Red→Yellow) or the 4-Way / 2-Way duel (Red→Green→Yellow→Blue, or Green vs Blue), the match ends the immediate second one player completes all 4 tokens onto their coloured home path. There is no waiting around for last place—every surviving player is ranked by progress percentage, so hunt the leader and strike every turn.'
    ]
  }
];
