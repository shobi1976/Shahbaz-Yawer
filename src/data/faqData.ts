import { FaqItem } from '../types';

export const FAQ_DATA: FaqItem[] = [
  // The game
  {
    category: 'The game',
    question: 'What is Ludo Dethroned 5 Way & 4 Way Two Dice?',
    answer: 'Ludo Dethroned consists of two 3D Ludo-style strategy games—5-Way (5 players) and 4-Way (4 players, including a 2-Way 1v1 option inside 4-Way)—played with two dice. Each player has four tokens, and the first player to get all four onto their coloured home path wins.'
  },
  {
    category: 'The game',
    question: 'How many players and which seat colours play?',
    answer: 'There are two games: 5-Way for 5 players moving clockwise (Blue → Orange → Green → Red → Yellow), and 4-Way for 4 players moving clockwise (Red → Green → Yellow → Blue/Cyan)—with a built-in 2-Way 1v1 option inside 4-Way that pits opposite corners Green vs Blue/Cyan. Both modes also support AI opponents.'
  },
  {
    category: 'The game',
    question: 'How many tokens does each player have?',
    answer: 'Four.'
  },
  {
    category: 'The game',
    question: 'How many dice are used?',
    answer: 'Two dice are used on every turn.'
  },
  {
    category: 'The game',
    question: 'Can I play against AI opponents?',
    answer: 'Yes. Both 5-Way and 4-Way (including the 2-Way option) support AI opponents.'
  },
  {
    category: 'The game',
    question: 'How is it different from classic four-player Ludo?',
    answer: 'It offers 5-Way and 4-Way (with 2-Way Green vs Blue/Cyan), two dice with Double-Tap Combined Sprint and the 3-case Full-Roll Entry & Win Guard, Start and Star safe squares, equal-or-outnumber stack shields, strict 5-Way sequential compulsory captures with Match 4+ Penalty Save Ads, 1x Local/AI Save Token Shield, "Gul or Pass?" at Centre Home, Lucky 7, 4-roll cooldown Lucky Wish, and an instant T20 finish.'
  },
  {
    category: 'The game',
    question: 'Is it a game of luck or skill?',
    answer: 'Both. The dice decide what is possible on a turn, and your choices decide how to split dice, form or challenge stacks, satisfy compulsory captures, and stop the leader.'
  },

  // Winning
  {
    category: 'Winning',
    question: 'How do I win?',
    answer: 'Be the first player to get all four of your tokens onto your coloured home path (or centre home). The match ends immediately.'
  },
  {
    category: 'Winning',
    question: 'Do I have to reach the centre home to win?',
    answer: 'No. Getting all four tokens onto your coloured home path is enough. Tokens inside centre home (Gul) also count.'
  },
  {
    category: 'Winning',
    question: 'What happens when a token reaches the centre home (Gul or Pass?)?',
    answer: 'Reaching Centre Home (56 in 4-Way / 69 in 5-Way) requires an exact roll and follows the Full-Roll Win Guard (single-die entry/win is blocked if the 2nd die would stay unspent and unusable). When you have 1 active runner reaching Centre Home on the full roll, "Gul or Pass?" opens: choose GUL to finish and get a Bonus Turn, or PASS to stay safely on your coloured home path and pass your turn. With 2+ active tokens on track, GUL enters directly; if the timer expires on the prompt, it auto-PASSes.'
  },
  {
    category: 'Winning',
    question: 'Can my final 4th outside token win using just 1 die if 3 tokens are already inside?',
    answer: 'Not while leaving the other die unspent! Under the 3-case Full-Roll Home Entry & Win Guard (Lone Runner, Final 4th Outside Runner, or Dead Remaining Die), rolling e.g. 6+4 or 6+2 six steps from Centre Home blocks winning on 6 alone—an inner token must spend the 4 or 2 first (leaving 6 for the win), or the outside token must use the combined sum if it lands within 56/69.'
  },
  {
    category: 'Winning',
    question: 'When does the match end?',
    answer: 'Immediately as soon as one player places all 4 tokens onto their coloured home path (or centre home) with no unspent dead die left behind.'
  },
  {
    category: 'Winning',
    question: 'How are the other players ranked?',
    answer: 'By the progress percentage shown on the progress bar when the match ends.'
  },
  {
    category: 'Winning',
    question: 'What is the progress bar?',
    answer: 'It shows each player’s progress as a percentage, used to order remaining places (alongside Captures Made and Penalties) when the match finishes.'
  },
  {
    category: 'Winning',
    question: 'Why does the match end when someone wins?',
    answer: 'It is built to be fast and tense like a T20 match rather than a Test match. Once a winner is decided, every surviving player was playing either to win or to stop the winner.'
  },

  // Starting and moving
  {
    category: 'Starting and moving',
    question: 'How do I bring a token out of base?',
    answer: 'Roll a 6. A single 6 deploys one token from base onto your safe Start square.'
  },
  {
    category: 'Starting and moving',
    question: 'Do I need a double 6 to start?',
    answer: 'No. A single 6 is enough.'
  },
  {
    category: 'Starting and moving',
    question: 'How do two dice, Double-Tap Combined Sprint, and the Full-Roll Guard work?',
    answer: 'You roll two dice each turn. With 2+ active tokens on track, you can split one die per token OR double-tap an eligible on-path token when both dice remain unspent to move by their combined sum (up to 56/69). Under the 3-case Full-Roll Home Entry & Win Guard, a single die cannot enter your coloured home path, reach Centre Home, or win while the second die stays unspent for a Lone Active Runner, a Final 4th Outside Runner (with 3 already inside), or a Dead Remaining Die. Both Lone and Final Outside runners may enter using the combined sum.'
  },
  {
    category: 'Starting and moving',
    question: 'Can I combine both dice on one token when 2+ tokens are active?',
    answer: 'Yes. Following the 4-Way Double-Tap Sprint rule, whenever 2+ tokens are on-path and both dice remain unspent, double-tapping an eligible on-path token combines both dice into one Combined Double-Die Sprint (<= 56 in 4-Way / <= 69 in 5-Way).'
  },
  {
    category: 'Starting and moving',
    question: 'Can I split the dice between two tokens?',
    answer: 'Yes. You can use one die on each of two different tokens.'
  },
  {
    category: 'Starting and moving',
    question: 'Are tokens in base safe?',
    answer: 'Yes. Tokens in base cannot be captured.'
  },
  {
    category: 'Starting and moving',
    question: 'Do I get an extra turn for rolling a single 6?',
    answer: 'No. A single 6 brings one token out onto your Start square. Rolling Double 6 (6+6) gives an extra turn with no consecutive limit.'
  },
  {
    category: 'Starting and moving',
    question: 'Is there a limit on double sixes or extra turns in a row?',
    answer: 'No. There is zero 3-six forfeiture limit and no limit on consecutive extra turns.'
  },
  {
    category: 'Starting and moving',
    question: 'What happens if I have no legal move?',
    answer: 'Your turn passes clockwise to the next player.'
  },
  {
    category: 'Starting and moving',
    question: 'Do I need an exact roll to enter the centre home?',
    answer: 'Yes—and single-die entry is blocked while another unspent die stays unusable (Lone Runner, Final 4th Outside Runner with 3 inside, or Dead Remaining Die).'
  },
  {
    category: 'Starting and moving',
    question: 'Which way do tokens move and how long is each track?',
    answer: 'Tokens travel clockwise around the open track and turns pass clockwise (5-Way: Blue → Orange → Green → Red → Yellow; 4-Way: Red → Green → Yellow → Blue/Cyan, with 2-Way pitting Green vs Blue/Cyan). 5-Way has 64 open outer squares (0–63) + 5 coloured home squares (64–68) + 1 Centre Home (69) = 70 total steps (10 safe squares: 5 Start + 5 Star). 4-Way (and 2-Way) uses a 52-square outer ring: 0–50 open + 5 home (51–55) + 1 Centre (56) = 57 total steps (8 safe squares: 4 Start + 4 Star).'
  },
  {
    category: 'Starting and moving',
    question: 'Whose turn is next?',
    answer: 'The next active player clockwise around the board.'
  },

  // Capturing and safety
  {
    category: 'Capturing and safety',
    question: 'How do I capture an opponent’s tokens?',
    answer: 'Land on a non-safe open square where your total tokens of your colour on that square equal or outnumber theirs (myCount >= otherCount). All opponent tokens of that colour on the square return to base, and you earn a reroll.'
  },
  {
    category: 'Capturing and safety',
    question: 'What happens to a captured token?',
    answer: 'It returns to its base.'
  },
  {
    category: 'Capturing and safety',
    question: 'Do I get anything for capturing?',
    answer: 'Yes. Every capture gives you one reroll.'
  },
  {
    category: 'Capturing and safety',
    question: 'What is the 1x Match Save Token Shield (Offline / VS Bot)?',
    answer: 'In offline Local / VS Bot modes ONLY (disabled in Online Multiplayer), when an opponent is about to capture your token, a 10–12s prompt lets you watch a short Rewarded Ad once per match to shield that token and keep it on the square instead of returning to base.'
  },
  {
    category: 'Capturing and safety',
    question: 'Can I capture using the total of both dice?',
    answer: 'Yes, by advancing one token sequentially with both dice onto the final target square (checked automatically by compulsory capture rules).'
  },
  {
    category: 'Capturing and safety',
    question: 'Which squares on the track are safe places?',
    answer: 'Start squares and Star squares are safe for every player on the shared track, alongside your coloured home path, centre home, and base.'
  },
  {
    category: 'Capturing and safety',
    question: 'Can a token be captured on its coloured home path?',
    answer: 'No. Opponent tokens cannot capture you on your coloured home path.'
  },
  {
    category: 'Capturing and safety',
    question: 'Can a token be captured in base?',
    answer: 'No.'
  },
  {
    category: 'Capturing and safety',
    question: 'What is a pair or stack?',
    answer: 'Two or more friendly tokens (2, 3, or 4) of the same colour standing on the same square form a protected stack/shield.'
  },
  {
    category: 'Capturing and safety',
    question: 'How can a stack of 2+ tokens be captured?',
    answer: 'Only when the attacking player puts at least as many tokens on that non-safe square (myCount >= otherCount)—for example by landing 2 tokens there using both dice, or landing 1 token where a friendly partner already stands.'
  },
  {
    category: 'Capturing and safety',
    question: 'Is a stack on a Start square or Star square safe?',
    answer: 'Yes. Any token or stack on a Start square or Star square is always safe.'
  },
  {
    category: 'Capturing and safety',
    question: 'Are there permanent blockades in the game?',
    answer: 'No. Rivals can still pass through or land peacefully on safe squares, while on non-safe squares a stack of 2+ simply acts as a numeric shield (myCount >= otherCount).'
  },
  {
    category: 'Capturing and safety',
    question: 'Does capturing a pair give two rerolls?',
    answer: 'No. Capturing gives one reroll per capture turn.'
  },
  {
    category: 'Capturing and safety',
    question: 'Can I split my pair or stack?',
    answer: 'Yes. Moving 1 token off a stack leaves partner token(s) stationary on that square.'
  },

  // Missed Capture Penalty
  {
    category: 'Missed Capture Penalty',
    question: 'What is the Missed Capture Penalty?',
    answer: 'Capturing on non-safe open squares is compulsory. At turn end, if your captures made are fewer than required, every candidate token that had a capture option and did not capture is sent back to base—even if it dodged onto its coloured home path.'
  },
  {
    category: 'Missed Capture Penalty',
    question: 'Is capturing compulsory?',
    answer: 'Yes, whenever a legal capture (single-die, 2-die total final square, or 2-token stack capture) is possible on a non-safe open square.'
  },
  {
    category: 'Missed Capture Penalty',
    question: 'How many captures are required on a roll (5-Way Sequential Quota)?',
    answer: 'Following the canonical 5-Way rule, if 2 sequential single-die captures are possible on your roll (Die 1 captures leaving Die 2 able to capture too), BOTH 2 captures are required—even if a 2-die combined-total or 2-token pair capture option also exists! Otherwise, if any capture option exists, 1 capture is required.'
  },
  {
    category: 'Missed Capture Penalty',
    question: 'What happens if moving Die 1 creates a new capture opportunity for Die 2 mid-turn?',
    answer: 'Mid-turn newly unlocked captures upgrade your turn obligation automatically! Even if your initial roll started with 0 required captures, landing Die 1 where Die 2 can now capture means you must execute that newly unlocked capture or face the Missed Capture Penalty.'
  },
  {
    category: 'Missed Capture Penalty',
    question: 'What happens with Capture Warning and Match 4+ Penalty Save Protection?',
    answer: 'Your first 3 matches show a free confirmation warning before you skip an available capture (configurable in Settings: First 3 Matches, Always ON, or Off). From Match 4+ onward (when warning is not Off), making a move that triggers an unavoidable penalty offers "Watch Ad & Save Yourself" up to 2x per match so you can cancel that move and choose another token.'
  },
  {
    category: 'Missed Capture Penalty',
    question: 'Does the penalty apply if the target is on a Start or Star square or a coloured home path?',
    answer: 'No. Tokens on safe squares cannot be captured, so there is no missed capture.'
  },
  {
    category: 'Missed Capture Penalty',
    question: 'Can I skip a capture on purpose?',
    answer: 'Yes, though every non-capturing option token returns to base. Some experienced players use this intentionally to re-enter or clear their open track for Lucky 7.'
  },

  // Extra turns and special features
  {
    category: 'Extra turns and special features',
    question: 'When do I get an extra turn?',
    answer: 'On unlimited Double 6 (6+6), after a capture, when choosing GUL into Centre Home, and when Lucky 7 triggers.'
  },
  {
    category: 'Extra turns and special features',
    question: 'What is Lucky 7 and when does it work?',
    answer: 'When you have 0 tokens on the open track AND at least 1 token still in base (any others safely on coloured home path or in centre home), rolling 1+6, 2+5, or 3+4 converts automatically into Double 6 (6+6) plus an extra turn.'
  },
  {
    category: 'Extra turns and special features',
    question: 'Does Lucky 7 work if all remaining tokens are out of base (or if 1 is on the open track)?',
    answer: 'No. Lucky 7 requires BOTH 0 tokens on the open track AND at least 1 token still in base.'
  },
  {
    category: 'Extra turns and special features',
    question: 'What are the chances of rolling a total of 7?',
    answer: 'Six out of 36 dice combinations total 7, about 17% of rolls.'
  },
  {
    category: 'Extra turns and special features',
    question: 'What is Lucky Wish and how do the 4-roll cooldown and Ad unlock work?',
    answer: 'Under the 4-Way Lucky Wish rule, Wish is optional by default (no wish until chosen; any pair except 6+6). Setting or changing your Lucky Wish starts a 4-normal-roll cooldown countdown—once 4 normal rolls finish and the Golden Star ✨ unlocks, tap it on your roll turn and watch a short Rewarded Ad to trigger those exact numbers once per match (it also triggers Lucky 7 if total is 7 under Lucky 7 conditions).'
  },

  // Turn timer
  {
    category: 'Turn timer',
    question: 'Is there a turn timer?',
    answer: 'Yes, and it is optional. The host selects 60, 90, 120 seconds, or Off before starting.'
  },
  {
    category: 'Turn timer',
    question: 'What happens when the timer reaches 0?',
    answer: 'The game automatically plays your turn (auto-rolling if needed and executing legal moves) to keep the match moving. If a "Gul or Pass?" prompt is open at timeout, it automatically resolves as PASS.'
  },

  // The leader and strategy
  {
    category: 'The leader and strategy',
    question: 'What is Sacrifice & Alliance against the leader?',
    answer: 'There are no permanent teams, but when any rival approaches ~75%–80% progress with 2+ advancing tokens on the path, trailing players (and AI) temporarily coordinate pressure, ambush front tokens, or trade tactical captures for rerolls to stop the leader.'
  },
  {
    category: 'The leader and strategy',
    question: 'How can I protect myself when I am the leader?',
    answer: 'Use Start squares and Star squares as sanctuaries, form 2+ token stacks on non-safe squares, and get tokens onto your coloured home path quickly.'
  },
  {
    category: 'The leader and strategy',
    question: 'Where can I read the full rules and play guides?',
    answer: 'On the Rules page (all 12 canonical rules), the How to Play page (complete 18-card deck: 5 Walkthrough Steps + 13 Play Guides in English and Roman Urdu; 5-Way in-game uses a 17-card edition ending Step 5 on Sacrifice & Alliance), and the Global Compendium across all 20 supported languages.'
  },
  {
    category: 'Voice, Chat & Audio',
    question: 'How do Voice Rooms, Voice Notes, and Private Whispers work?',
    answer: '5-Way features a peer-to-peer WebRTC live voice room with real-time speaking detection. 4-Way features low-bandwidth Adaptive WAV Voice Notes (up to 6.5s / 80KB) in both Lobby and HUD, plus Private Voice Whispers (5.5–6s / 60KB) sent only to chosen opponent sockets—controlled by a host toggle between Transparent mode (room sees who whispered without audio) and Hidden mode (complete secrecy).'
  },
  {
    category: 'Voice, Chat & Audio',
    question: 'What background music, procedural synth SFX, and chat tools are built in?',
    answer: 'Both 5-Way and 4-Way (including 2-Way) share the exact same 10 bundled BGM MP3 tracks (Afro Reggaeton, Downtempo Chill, Acoustic Guitar 1 & 2, Latin Groove, Nature Ambient, Urban Beat, Classic Ludo, Royal Ambience, and Modern Chill) plus custom local audio uploads, custom WebAudio synthesis for 10 Animal & 10 Human tokens with voice-ducking compression, EN/HI/UR quick banter, 8 reactions, profanity masking, per-seat mute, and 20-language AI speech.'
  },

  // History & Origins
  {
    category: 'History & Origins',
    question: 'Who invented the original Ludo game?',
    answer: 'The modern game of Ludo was patented in England by Alfred Collier in 1896, adapted from the ancient Indian game of Pachisi.'
  },
  {
    category: 'History & Origins',
    question: 'What was Ludo originally called in ancient India?',
    answer: 'In ancient India, Ludo was originally known as Pachisi (from Hindi/Urdu "pachees", meaning twenty-five), alongside variants like Chaupar and Pasha.'
  },
  {
    category: 'History & Origins',
    question: 'Which Mughal emperor played Ludo with real people?',
    answer: 'Mughal Emperor Akbar the Great famously played living versions of Pachisi in the 16th century at his imperial courts in Fatehpur Sikri and Agra.'
  },
  {
    category: 'Traditional & Regional Names',
    question: 'What are the different regional names of Ludo around the world?',
    answer: 'Worldwide it appears as Pachisi in India, Parcheesi in America, Uckers in Britain, Mens Erger Je Niet in the Netherlands, and Le Jeu de Dada in France.'
  },
  {
    category: 'Spelling Variations & Typos',
    question: 'Is it spelled Ludo, Lodo, Luddo, or Lido?',
    answer: 'The official spelling is Ludo, though players often search using variations like Lodo, Loodo, Luddo, Loudo, Luto, or Lido.'
  },
  {
    category: 'Language Based Searches',
    question: 'How do people write and search for Ludo in different languages?',
    answer: 'In Roman Urdu it is Ludo, in Hindi लूडो, in Chinese 飞行棋, Bengali লুডু, Tamil லுடோ, Arabic لودو, Russian Лудо, and Spanish Parchís.'
  }
];
