// Canonical Content synchronized with authoritative 4-Way (4-way-f) & 5-Way (LUDO-EMPEROR) game engines

export interface FaqItem {
  q: string;
  a: string;
  category: string;
}

export const CANONICAL_FAQS: FaqItem[] = [
  // The Game
  {
    category: "The Game",
    q: "What is Ludo Dethroned 5 Way & 4 Way Two Dice?",
    a: "Ludo Dethroned features two intense 3D Ludo-style strategy games—5-Way (5 players) and 4-Way (4 players, including a built-in 2-Way 1v1 option inside 4-Way)—played with two dice (also widely searched as 2 dice, double dice, and 2 dies). Each player has four tokens, and the first player to get all four onto their coloured home path (or centre home) wins."
  },
  {
    category: "The Game",
    q: "Is this game called Two Dice Ludo, Double Dies, 2 Daane Wali Ludo, or Dual Dice?",
    a: "While the official title is Ludo Dethroned 5 Way & 4 Way Two Dice, players search for it worldwide using many names—2 Dice Ludo, Double Dice, 2 Dies, Dual Dice, 2 Daane Wali Ludo, or Do Pasa Ludo. Across both the 5-Way warzone and the 4-Way game (with its built-in 2-Way option), every mode uses the same two-dice ruleset."
  },
  {
    category: "The Game",
    q: "How many players can play and which colours sit where?",
    a: "There are two games: 5-Way for 5 players sitting clockwise (Blue → Orange → Green → Red → Yellow), and 4-Way for 4 players sitting clockwise (Red → Green → Yellow → Blue/Cyan)—with a built-in 2-Way (1v1) option inside 4-Way pitting opposite corners Green vs Blue/Cyan. Matches can also include AI opponents."
  },
  {
    category: "The Game",
    q: "How many tokens does each player have?",
    a: "Four tokens per player."
  },
  {
    category: "The Game",
    q: "How many dice are used?",
    a: "Two dice are used on every turn."
  },
  {
    category: "The Game",
    q: "Can I play against AI opponents?",
    a: "Yes. Both 5-Way and 4-Way (including the 2-Way option) support AI opponents engineered to hunt the leader."
  },
  {
    category: "The Game",
    q: "How is it different from classic four-player Ludo?",
    a: "It delivers 5-Way and 4-Way (with a 2-Way Green vs Blue/Cyan option), two dice with Double-Tap Combined Sprint and the 3-case Full-Roll Home Entry & Win Guard, Start & Star safe squares, equal-or-outnumber Stack Shields (myCount >= otherCount), 5-Way sequential Compulsory Captures (with mid-turn unlocks & Match 4+ 2x Penalty Save Ads), 1x Local/AI Save Token Shield, \"Gul or Pass?\" at Centre Home, Lucky 7, 4-roll cooldown Lucky Wish, Auto-Play timers, and an instant T20 finish."
  },
  {
    category: "The Game",
    q: "Is it a game of luck or skill?",
    a: "Both. The two dice decide what moves are possible on a turn, and your choices decide how to split or double-tap combine them, protect stacks, satisfy compulsory captures, and dethrone the leader."
  },

  // Winning
  {
    category: "Winning",
    q: "How do I win?",
    a: "Be the first player to get all four of your tokens onto your coloured home path (or into Centre Home) without leaving an unspent, unusable die behind. The match ends the immediate second someone wins."
  },
  {
    category: "Winning",
    q: "Do I have to reach the centre home to win?",
    a: "No. Getting all four tokens onto your coloured home path is enough. Tokens that enter the Centre Home (Gul) also count toward your four finished tokens."
  },
  {
    category: "Winning",
    q: "What happens when a token reaches the centre home (Gul or Pass?)?",
    a: "Entering Centre Home (square 56 in 4-Way / 69 in 5-Way) requires an exact roll and obeys the Full-Roll Win Guard (single-die entry/win is blocked whenever the 2nd die remains unspent and unusable). When you have only 1 active runner on the board reaching Centre Home on the full roll, \"Gul or Pass?\" opens: choose GUL to finish in Centre Home and earn a Bonus Turn, or PASS to stay safely on your coloured home path and pass your turn. With 2+ active tokens, GUL enters directly; if the timer expires while the popup is open, it auto-PASSes."
  },
  {
    category: "Winning",
    q: "Can my 4th final outside token enter or win with 1 die while the other die is unused?",
    a: "No! Under the 3-case Full-Roll Home Entry & Win Guard (Lone Runner, Final 4th Outside Runner with 3 tokens already inside/finished, or Dead Remaining Die), rolling e.g. 6+4 or 6+2 six steps from Centre Home blocks winning on 6 alone—an inner token must spend the 4 or 2 first (leaving 6 for the win), or the outside token may use the combined sum if it lands within 56/69."
  },
  {
    category: "Winning",
    q: "When does the match end?",
    a: "As soon as one player finishes all four tokens onto their coloured home path (or centre home)."
  },
  {
    category: "Winning",
    q: "How are the other players ranked?",
    a: "By the progress percentage shown on the progress bar (alongside Captures Made and Missed Capture Penalties) when the match ends."
  },
  {
    category: "Winning",
    q: "What is the progress bar?",
    a: "It shows each player's progress toward completing all 4 tokens as a percentage. When the winner finishes, those percentages rank everyone else."
  },
  {
    category: "Winning",
    q: "Why does the match end when someone wins?",
    a: "The game is built for T20 intensity rather than a slow Test match. Once one player claims the crown, the battle ends immediately—pushing everyone to attack the frontrunner early."
  },

  // Starting and Moving
  {
    category: "Starting and Moving",
    q: "How do I bring a token out of base?",
    a: "Roll a 6. A single 6 deploys one token from base onto your safe Start square."
  },
  {
    category: "Starting and Moving",
    q: "Do I need a double 6 to start?",
    a: "No. A single 6 is enough to deploy one token."
  },
  {
    category: "Starting and Moving",
    q: "How do two dice, Double-Tap Sprint, and the Full-Roll Guard work?",
    a: "On every turn you roll two dice. With 2+ active tokens on the board, play one die at a time OR double-tap an eligible on-path token when both dice remain unspent to fire a Combined Double-Die Sprint (<= 56/69). Under the 3-case Full-Roll Home Entry & Win Guard, a single die can NEVER enter your coloured home path, reach Centre Home, or win while the second die stays unspent for (1) a Lone Active Runner, (2) a Final 4th Outside Runner when 3 tokens are already inside/finished, or (3) a Dead Remaining Die. Both a Lone Runner and a Final Outside Runner may use the combined sum."
  },
  {
    category: "Starting and Moving",
    q: "Can I use both dice on a single token even when 2+ tokens are out?",
    a: "Yes! Following the 4-Way rule, when both dice remain unspent you can double-tap an eligible active on-path token to run it by the combined sum of both dice (within 56 in 4-Way / 69 in 5-Way)."
  },
  {
    category: "Starting and Moving",
    q: "Can I split the dice between two tokens?",
    a: "Yes. Whenever you have 2 or more active tokens available, you can apply one die to each of two different tokens."
  },
  {
    category: "Starting and Moving",
    q: "Are tokens in base safe?",
    a: "Yes. Tokens inside your base cannot be captured."
  },
  {
    category: "Starting and Moving",
    q: "Do I get an extra turn for rolling a single 6?",
    a: "No. A single 6 brings a token out of base onto your Start square without an extra turn. Rolling Double 6 (6+6) grants an unlimited extra turn."
  },
  {
    category: "Starting and Moving",
    q: "Is there a limit on double sixes or extra turns in a row?",
    a: "No. There is zero 3-six forfeiture penalty and no limit on consecutive Double 6 extra turns."
  },
  {
    category: "Starting and Moving",
    q: "What happens if I have no legal move?",
    a: "Your turn ends and passes clockwise to the next player."
  },
  {
    category: "Starting and Moving",
    q: "Do I need an exact roll to enter the centre home?",
    a: "Yes. Entering Centre Home always requires an exact roll—and single-die entry is blocked while another unspent die stays unusable (Lone Runner, Final 4th Outside Runner with 3 inside, or Dead Remaining Die)."
  },
  {
    category: "Starting and Moving",
    q: "Which way do tokens and turns move, and how many squares does each mode have?",
    a: "Clockwise around the open track and clockwise from player to player (5-Way: Blue → Orange → Green → Red → Yellow; 4-Way: Red → Green → Yellow → Blue/Cyan, with 2-Way pitting Green vs Blue/Cyan). In 5-Way, tokens cross 64 open outer squares (0–63, with 10 safe track squares: 5 Start + 5 Star) + 5 coloured home squares (64–68) + 1 Centre Home (69) = 70 total steps. In 4-Way (and 2-Way), tokens navigate a 52-square shared outer ring (0–50 open with 8 safe squares: 4 Start + 4 Star) + 5 home (51–55) + 1 Centre (56) = 57 total steps."
  },
  {
    category: "Starting and Moving",
    q: "Whose turn is next?",
    a: "The next active player clockwise around the table."
  },

  // Capturing and Safety
  {
    category: "Capturing and Safety",
    q: "How do I capture an opponent’s tokens?",
    a: "Land on a non-safe open-track square where your total tokens of your colour on that square equal or outnumber the opponent's tokens there (myCount >= otherCount). All opponent tokens of that colour on that square return to base, and you earn 1 reroll."
  },
  {
    category: "Capturing and Safety",
    q: "What happens to a captured token?",
    a: "It returns to its base."
  },
  {
    category: "Capturing and Safety",
    q: "Do I get anything for capturing?",
    a: "Yes. Every capture gives you one reroll."
  },
  {
    category: "Capturing and Safety",
    q: "What is the 1x Match Save Token Shield?",
    a: "In offline Local / VS Bot modes only (disabled in Online Multiplayer), when an opponent is about to capture your token, a 10–12 second shield prompt lets you watch a short Rewarded Ad once per match to save that token from returning to base."
  },
  {
    category: "Capturing and Safety",
    q: "Can I capture using the total of both dice?",
    a: "Yes. Moving one token sequentially using both dice lands on the final square—checked automatically under compulsory capture rules."
  },
  {
    category: "Capturing and Safety",
    q: "Which squares on the shared track are safe places?",
    a: "Start squares and Star squares are both completely safe for every player on the shared track, alongside your coloured home path, Centre Home, and base."
  },
  {
    category: "Capturing and Safety",
    q: "Can a token be captured on its coloured home path?",
    a: "No. Opponent tokens can never enter or capture you on your own coloured home path."
  },
  {
    category: "Capturing and Safety",
    q: "Can a token be captured in base?",
    a: "No."
  },
  {
    category: "Capturing and Safety",
    q: "What is a stack or pair?",
    a: "Two or more friendly tokens (2, 3, or 4) of the same colour sharing the same square form a protected stack/shield."
  },
  {
    category: "Capturing and Safety",
    q: "How can a stack of 2+ tokens be captured?",
    a: "Only when an opponent lands enough tokens on that non-safe square so their token count matches or outnumbers yours (myCount >= otherCount)—for example by landing 2 tokens there with both dice, or landing 1 token where an allied token of their colour is already standing."
  },
  {
    category: "Capturing and Safety",
    q: "Is a stack on a Start or Star square safe?",
    a: "Yes. Any single token or stack on a Start square or Star square is always safe."
  },
  {
    category: "Capturing and Safety",
    q: "Are there permanent blockades in the game?",
    a: "No. Opponents can move past stacks, and safe squares always hold multiple colours peacefully. A 2+ stack acts strictly as a numerical capture shield on non-safe squares."
  },
  {
    category: "Capturing and Safety",
    q: "Does capturing a stack give two rerolls?",
    a: "No. Capturing awards one reroll regardless of how many enemy tokens are cleared on that strike."
  },
  {
    category: "Capturing and Safety",
    q: "Can I split a stack or pair?",
    a: "Yes. Moving 1 token off a stack leaves partner tokens stationary on that square."
  },

  // Missed Capture Penalty
  {
    category: "Missed Capture Penalty",
    q: "What is the Missed Capture Penalty?",
    a: "Capturing on non-safe open squares is compulsory. At the end of your turn, if capturesMade < required, every candidate token that had a legal capture option and did not capture returns to base—even if it dodged onto its safe coloured home path."
  },
  {
    category: "Missed Capture Penalty",
    q: "Is capturing compulsory?",
    a: "Yes, across single-die captures, 2-die total captures (final square only), and 2-token pair captures on non-safe open squares."
  },
  {
    category: "Missed Capture Penalty",
    q: "Which token is sent back to base?",
    a: "Every candidate token that held a capture option on that roll and failed to satisfy the required capture quota."
  },
  {
    category: "Missed Capture Penalty",
    q: "How are required captures counted with two dice (5-Way Sequential Rule)?",
    a: "Under the canonical 5-Way rule, if 2 sequential single-die captures are possible on your roll (Die 1 captures and leaves Die 2 able to capture too), BOTH 2 captures are required—even if a 2-die total or 2-token pair capture option also exists! Otherwise, if any capture option is legal, 1 capture satisfies the requirement."
  },
  {
    category: "Missed Capture Penalty",
    q: "Does moving Die 1 into range for Die 2 trigger a mid-turn capture requirement?",
    a: "Yes! Even if a roll starts with 0 captures available, moving Die 1 into range where Die 2 can now capture upgrades your turn obligation mid-turn—you must take that newly unlocked capture or pay the Missed Capture Penalty."
  },
  {
    category: "Missed Capture Penalty",
    q: "What are Capture Warning and Match 4+ Penalty Save Protection?",
    a: "During your first 3 matches, a free confirmation warning alerts you before you make a move that skips an available capture (configurable in Settings: First 3 Matches default, Always ON, or Off). From Match 4+ onward (when warning is not Off), making a move that triggers an unavoidable penalty opens \"Watch Ad & Save Yourself\" up to 2x per match to abort that move and pick a legal capture instead."
  },
  {
    category: "Missed Capture Penalty",
    q: "What happens with doubles such as 5 and 5?",
    a: "If one token can capture with a 5 and you spend the first 5 elsewhere without capturing, the second 5 can still complete that capture. If you spend both 5s without meeting the required capture count, every candidate token that missed its capture goes back to base."
  },
  {
    category: "Missed Capture Penalty",
    q: "Does the penalty apply if the target is on a Start or Star square or a coloured home path?",
    a: "No. Tokens on safe squares cannot be captured, so there is no capture opportunity to miss."
  },
  {
    category: "Missed Capture Penalty",
    q: "Does the penalty apply when I have no legal capture?",
    a: "No. The penalty only triggers when a legal capture option existed on that roll."
  },
  {
    category: "Missed Capture Penalty",
    q: "Do I have to capture a 2-token stack if two of my tokens can reach it?",
    a: "Yes. If you have a legal 2-token pair capture option on a non-safe square, it is counted as a compulsory capture option."
  },
  {
    category: "Missed Capture Penalty",
    q: "Can I skip a capture on purpose?",
    a: "Yes, knowing the penalty will return any non-capturing candidate token to base. Skilled players occasionally do this intentionally to re-enter behind a leader or clear their open track for Lucky 7."
  },

  // Extra Turns & Special Features
  {
    category: "Extra Turns & Special Features",
    q: "When do I get an extra turn?",
    a: "When you roll Double 6 (6+6), after a capture (reroll), when choosing GUL into Centre Home, and when Lucky 7 activates."
  },
  {
    category: "Extra Turns & Special Features",
    q: "What is Lucky 7 and when does it work?",
    a: "Lucky 7 triggers ONLY when you have 0 tokens on the open track AND at least 1 token still in base (with any other tokens safely on your coloured home path or in Centre Home). In that state, rolling 1+6, 2+5, or 3+4 converts immediately into Double 6 (6+6) plus an Extra Turn."
  },
  {
    category: "Extra Turns & Special Features",
    q: "Does Lucky 7 work if all my tokens are already out of base?",
    a: "No. Both conditions must be met: 0 tokens on the open track AND at least 1 token still inside base."
  },
  {
    category: "Extra Turns & Special Features",
    q: "Does Lucky 7 work if even one of my tokens is on the open track?",
    a: "No. As soon as at least 1 token stands on the shared open track, a total of 7 behaves as an ordinary 7."
  },
  {
    category: "Extra Turns & Special Features",
    q: "What are the chances of rolling a total of 7?",
    a: "Six out of 36 dice combinations total 7, roughly 16.7% of rolls."
  },
  {
    category: "Extra Turns & Special Features",
    q: "What is the Lucky Wish and why does it have a 4-roll cooldown?",
    a: "Following the 4-Way Lucky Wish rule, Wish is optional by default (no wish until you choose any pair except 6+6). Setting or changing your Lucky Wish starts a 4-normal-roll cooldown countdown—once 4 normal rolls complete and the Golden Star ✨ unlocks, tap it on your roll turn and watch a short Rewarded Ad to trigger those exact numbers once per match."
  },
  {
    category: "Extra Turns & Special Features",
    q: "When do I choose or change my wish numbers?",
    a: "You can optionally set, change, or clear your Lucky Wish pair (excluding 6+6) before or during the match. Each set or change resets the 4-roll cooldown countdown before unlocking."
  },
  {
    category: "Extra Turns & Special Features",
    q: "Can I choose 6 and 6?",
    a: "No. Double 6 (6 and 6) cannot be saved as a Lucky Wish."
  },
  {
    category: "Extra Turns & Special Features",
    q: "How many times can I use the Lucky Wish?",
    a: "Once per match via the Golden Star ✨ (and a short Rewarded Ad) after completing its 4-normal-roll cooldown."
  },
  {
    category: "Extra Turns & Special Features",
    q: "Can my Lucky Wish trigger Lucky 7?",
    a: "Yes. If your wish numbers total 7 (e.g., 6+1, 5+2, or 4+3) while you have 0 tokens on the open track and at least 1 token in base, Lucky 7 activates!"
  },
  {
    category: "Extra Turns & Special Features",
    q: "What is the Golden Star?",
    a: "The glowing Golden Star ✨ button on your HUD that unlocks once its 4-normal-roll cooldown reaches 0, letting you watch a short Ad once per match to roll your Lucky Wish."
  },
  {
    category: "Extra Turns & Special Features",
    q: "Does Lucky 7 bring out two tokens?",
    a: "Yes, if 2+ tokens are in base, each converted 6 can deploy one token onto your safe Start square and grant an extra turn."
  },
  {
    category: "Extra Turns & Special Features",
    q: "Can I use the Lucky Wish on any turn?",
    a: "Once unlocked after 4 normal rolls, yes—on any of your turns before rolling, once per match."
  },

  // Turn Timer
  {
    category: "Turn Timer",
    q: "Is there a turn timer?",
    a: "Yes, and it is optional. The room host selects 60, 90, or 120 seconds, or turns the timer Off."
  },
  {
    category: "Turn Timer",
    q: "What happens when the timer reaches 0?",
    a: "Instead of skipping or forfeiting your turn, Auto-Play automatically rolls (if needed) and executes your legal move(s). If a \"Gul or Pass?\" popup is waiting when the timer expires, it automatically selects PASS."
  },
  {
    category: "Turn Timer",
    q: "Can the turn timer be turned off?",
    a: "Yes. The room host can select Off in match setup."
  },
  {
    category: "Turn Timer",
    q: "Who sets the turn timer?",
    a: "The room host."
  },

  // The Leader & Strategy
  {
    category: "The Leader & Strategy",
    q: "Who is the leader?",
    a: "The player with the highest progress percentage closest to finishing all 4 tokens."
  },
  {
    category: "The Leader & Strategy",
    q: "Do AI opponents go after the leader?",
    a: "Yes. AI bots track the frontrunner and escalate attacks once any player nears ~75%–80% progress with 2+ advancing tokens."
  },
  {
    category: "The Leader & Strategy",
    q: "What is Sacrifice & Alliance against the leader?",
    a: "No permanent teams exist, but when a leader nears ~75%–80% progress, trailing players (and AI) may temporarily coordinate pressure—even setting up a deliberate capture for each other so the capturer wins a reroll to strike the leader."
  },
  {
    category: "The Leader & Strategy",
    q: "How can I stop a leader?",
    a: "Hunt the leader's tokens on non-safe open squares. Because Start squares, Star squares, and the coloured home path are safe, strike before they cross onto their coloured home lane."
  },
  {
    category: "The Leader & Strategy",
    q: "How can I protect myself when I am the leader?",
    a: "Land on Start and Star safe squares, stack 2+ tokens together on non-safe squares (forcing rivals to match or outnumber you), and move tokens onto your coloured home path quickly."
  },
  {
    category: "The Leader & Strategy",
    q: "Which capture should I choose when I have a choice?",
    a: "Prioritize the leader's token or breaking a frontrunner's advancing stack."
  },
  {
    category: "The Leader & Strategy",
    q: "What is a good strategy for beginners?",
    a: "Always check 5-Way sequential & mid-turn compulsory captures first, use Start & Star squares as safe anchors, double-tap active tokens for Combined Sprints or respect the 3-case Full-Roll Guard, and hunt the leader."
  },
  {
    category: "The Leader & Strategy",
    q: "Where can I read the full rules?",
    a: "Visit the Rules page (all 12 Canonical Rules) and the How to Play page (complete 18-card deck: 5 Walkthrough Steps + 13 Play Guides; note 5-Way in-game uses a 17-card deck ending Step 5 on Sacrifice & Alliance)."
  },

  // History & Origins
  {
    category: "History & Origins",
    q: "Who invented the original Ludo game?",
    a: "Modern Ludo was patented in England by Alfred Collier in 1896, adapted from the ancient Indian game of Pachisi. (Alfred Collier ne 1896 mein isay patent karwaya tha, jo Pachisi se nikla hai)."
  },
  {
    category: "History & Origins",
    q: "What was Ludo originally called in ancient India?",
    a: "In ancient India, Ludo was originally known as Pachisi (as well as ancient variants Chaupar and Pasha), derived from the Hindi/Urdu word 'pachees' (twenty-five)."
  },
  {
    category: "History & Origins",
    q: "Which Mughal emperor played Ludo with real people?",
    a: "Mughal Emperor Akbar the Great famously played living versions of Pachisi in the 16th century at Fatehpur Sikri and Agra, using courtyard boards as grand royal strategy arenas."
  },

  // Traditional & Regional Names
  {
    category: "Traditional & Regional Names",
    q: "What are the different regional and traditional names of Ludo around the world?",
    a: "Globally it appears as Pachisi in India, Parcheesi in America, Uckers in Britain, Mens Erger Je Niet in the Netherlands, and Le Jeu de Dada in France."
  },

  // Spelling Variations & Typos
  {
    category: "Spelling Variations & Typos",
    q: "Is it spelled Ludo, Lodo, Luddo, or Lido?",
    a: "The official spelling is Ludo, though players also search Lodo, Loodo, Luddo, Loudo, Luto, or Lido. All 12 rules apply across both 5-Way and 4-Way (with its 2-Way option)."
  },

  // Language Based Searches
  {
    category: "Language Based Searches",
    q: "How do people write and search for Ludo in different languages?",
    a: "It appears as Ludo in Roman Urdu, लूडो in Hindi, 飞行棋 in Chinese, লুডু in Bengali, லுடோ in Tamil, لودو in Arabic, Лудо in Russian, and Parchís in Spanish."
  },

  // Getting started
  {
    category: "Getting started",
    q: "Do I need to read the rules before I play?",
    a: "You can start immediately, though skimming the How to Play page takes only a couple of minutes and covers the biggest surprises: Start + Star safe squares, Stack shields, Double-Tap Sprint & 3-case Full-Roll Guard, Sequential Compulsory Captures, and Gul or Pass?."
  },
  {
    category: "Getting started",
    q: "Is there a tutorial?",
    a: "Yes. Both 5-Way (17-card deck ending Step 5 on Sacrifice & Alliance) and 4-Way (18-card deck: 5 Steps + 13 Guides) include bilingual tutorials in English and Roman Urdu, unified right here on the How to Play page."
  },
  {
    category: "Getting started",
    q: "What are the five rules to know before my first match?",
    a: "Capturing is compulsory (5-Way rule: 2 required if 2 sequential single captures exist, else 1—plus mid-turn unlocks!). Roll two dice—split, double-tap for Combined Sprint, or obey the 3-case Full-Roll Guard. Double 6 (6+6) gives unlimited extra turns. Start squares, Star squares, and coloured home paths are safe; 2+ stacks require myCount >= otherCount. Match ends instantly on first win."
  },
  {
    category: "Getting started",
    q: "Is the game really 3D?",
    a: "Yes. The 5-Way and 4-Way boards, tokens, and dual dice are rendered in 3D."
  },

  // Compared with traditional Ludo
  {
    category: "Compared with traditional Ludo",
    q: "How is it different from traditional Ludo?",
    a: "It offers 5-Way and 4-Way (plus a 2-Way option inside 4-Way), two dice, compulsory captures with penalty alerts, equal-or-outnumber stack shields, Gul or Pass? at Centre Home, Lucky 7, Lucky Wish, Auto-Play timers, and an instant T20 finish."
  },
  {
    category: "Compared with traditional Ludo",
    q: "Why is capturing compulsory?",
    a: "So everyone competes with the same urgency—sparing a friend costs your own candidate token."
  },
  {
    category: "Compared with traditional Ludo",
    q: "Can I spare a friend’s token?",
    a: "Not without paying the penalty. If a capture was required and skipped, every non-capturing option token returns to base."
  },
  {
    category: "Compared with traditional Ludo",
    q: "Why don’t I need to reach the centre to win?",
    a: "Reaching your coloured home path completes a token cleanly; reaching Centre Home (56/69) is an optional exact-roll play with \"Gul or Pass?\"."
  },
  {
    category: "Compared with traditional Ludo",
    q: "Do I have to wait for the other players to finish?",
    a: "No. The match stops the instant one player finishes all four tokens."
  },

  // Dice
  {
    category: "Dice",
    q: "What is the difference between one die and two dice?",
    a: "Two dice double your average reach (7 vs 3.5), roll at least one 6 about 31% of the time vs 17%, and enable split plays, pair captures, and the Lone Token full-total rule."
  },
  {
    category: "Dice",
    q: "Which total is the most common with two dice?",
    a: "7—it hits 6 out of 36 combinations (~16.7%)."
  },
  {
    category: "Dice",
    q: "How likely is it that an opponent hits my token?",
    a: "About 31%–44% within 1–6 squares ahead, ~17% at 7 squares, dropping to ~3% at 12 squares, and unreachable in one roll beyond 12 (unless they earn an extra turn)."
  },

  // Strategy
  {
    category: "Strategy",
    q: "Is it better to play aggressively or defensively?",
    a: "Adapt dynamically: defend with Start/Star squares and 2+ stacks when you lead or when safe stops ahead are crowded; attack ruthlessly once a rival crosses ~75%–80% progress."
  },
  {
    category: "Strategy",
    q: "What should I do when the star squares ahead are crowded?",
    a: "Hold back (only when no compulsory capture exists), stack up with an ally, or move another token until you can hop cleanly between Start and Star squares."
  },
  {
    category: "Strategy",
    q: "What should I do near my coloured home path?",
    a: "Always verify compulsory captures before ducking onto your coloured home path—if you dodge an open-track capture by entering home safety, the Missed Capture Penalty still sends that token back to base."
  },
  {
    category: "Strategy",
    q: "Can I hold a token back when I could capture?",
    a: "No. Any legal capture quota must be fulfilled or else every non-capturing candidate token returns to base."
  }
];

export interface StrategySectionItem {
  id: string;
  num: string;
  title: string;
  body: string[];
}

export const CANONICAL_STRATEGIES: StrategySectionItem[] = [
  {
    id: "safe-places",
    num: "6.1",
    title: "Learn the safe places (Start + Star squares)",
    body: [
      "Start squares, star squares, your coloured home path, centre home, and your base are all safe. Tokens on any Start square or Star square cannot be captured, so hop between both as protected anchors around the track. Once a token enters your coloured home path it cannot be captured by opponents—unless that token itself dodges a compulsory open-track capture!"
    ]
  },
  {
    id: "opening",
    num: "6.2",
    title: "The opening: get tokens out",
    body: [
      "You need a 6 to deploy one token onto your safe Start square (or Lucky 7 when 0 tokens are on the open track and at least 1 token is in base). With two dice, at least one 6 appears on 11 of 36 rolls (~31%). Double 6 (6+6) awards an unlimited extra turn.",
      "Do not sit idle in base unless intentionally playing a Lucky 7 cycle—and remember that once any token steps onto the open track, Lucky 7 turns off until your open track clears again."
    ]
  },
  {
    id: "two-dice-well",
    num: "6.3",
    title: "Using two dice, Double-Tap Sprint & Full-Roll Guard",
    body: [
      "• With 2+ active tokens on track, apply one die at a time OR double-tap an eligible on-path token (when both dice remain unspent) to fire a Combined Double-Die Sprint (<= 56 in 4-Way / <= 69 in 5-Way).",
      "• Full-Roll Home Entry & Win Guard (3 Cases): A single die cannot enter your coloured home path, reach Centre Home, or win while the second die stays unspent for (1) a Lone Active Runner, (2) a Final 4th Outside Runner with 3 inside (e.g., 6+4 or 6+2 six steps out requires spending 4/2 inside first or using the combined total), or (3) a Dead Remaining Die.",
      "• Always scan all four vectors: Die 1, Die 2, Combined Sprint (Double-Tap or Lone/4th Outside sum), and 2-token pair captures."
    ]
  },
  {
    id: "scan-captures",
    num: "6.4",
    title: "Always scan sequential & mid-turn captures first",
    body: [
      "Capturing on non-safe open squares is compulsory across single-die, 2-die total (final square), and 2-token stack captures (myCount >= otherCount). Under the 5-Way rule, if 2 sequential single-die captures exist (Die 1 captures leaving Die 2 able to capture too), BOTH 2 are required—even if a combined or pair option also exists! Moving Die 1 into range for Die 2 also unlocks a mid-turn obligation. Missing your quota sends non-capturing option tokens to base (even if dodging onto home path). Match 1–3 give free warnings; Match 4+ gives 2x Ad Penalty Saves."
    ]
  },
  {
    id: "choosing-targets",
    num: "6.5",
    title: "Choosing what to capture (and Local 1x Shield)",
    body: [
      "When 1 capture satisfies the quota across competing single-die, total, or pair options (assuming no 2-sequential single-die capture path exists), target in this order:",
      "1. The leader's token or stack.",
      "2. The opponent token furthest along the track.",
      "3. A rival threatening your exposed runners.",
      "Every capture clears all enemy tokens of that colour on that square and awards 1 reroll. (Remember: in Local / VS Bot only, human victims hold a 1x per-match Save Token Shield Ad!)"
    ]
  },
  {
    id: "defence",
    num: "6.6",
    title: "Defence: Stacks (myCount >= otherCount) & Safe Anchors",
    body: [
      "• On non-safe squares, any rival within 12 squares behind can hit you in one roll (1–6 squares behind carries 31%–44% hit risk).",
      "• Stack 2, 3, or 4 friendly tokens on a square to form a shield. A rival can capture a stack ONLY if their attacking tokens on that square equal or outnumber yours (myCount >= otherCount).",
      "• Be careful splitting stacks: moving 1 token leaves your remaining partner token(s) stationary on that square.",
      "• Park exposed runners on Start squares, Star squares, or onto your coloured home path."
    ]
  },
  {
    id: "leader-play",
    num: "6.7",
    title: "If you are the leader",
    body: [
      "• Only tokens on non-safe open squares are vulnerable. Start squares, Star squares, and coloured home paths keep you safe.",
      "• Move in 2+ stacks where practical, anchor on Start/Star squares, and hurry runners onto your coloured home path.",
      "• Expect Sacrifice & Alliance pressure: once you cross ~75%–80% progress with 2+ advancing tokens, both AI and human opponents coordinate attacks to ambush your front runners.",
      "• Never dodge a compulsory capture by hiding on your coloured home path—that token will be sent right back to base."
    ]
  },
  {
    id: "beating-leader",
    num: "6.8",
    title: "Sacrifice & Alliance: Stopping the Leader (~75%–80%)",
    body: [
      "• There are no permanent teams in Ludo Dethroned, but around ~75%–80% progress when a leader has 2+ advancing tokens, temporary pressure is vital.",
      "• Any trailing player can strike the leader's exposed open-track tokens and win a reroll.",
      "• Deliberate Sacrifice: Trailing players (and AI bots) may place an expendable token in front of another trailing player so that player captures it, earns a fresh reroll, and uses that reroll to snipe the leader."
    ]
  },
  {
    id: "missed-capture-tactic",
    num: "6.9",
    title: "Using the Missed Capture Penalty on purpose",
    body: [
      "Rule 7 sends non-capturing candidate tokens back to base at turn end when capturesMade < required. Veterans occasionally use this intentionally:",
      "• Re-entering behind a runaway leader near their Start square once you roll a 6.",
      "• Clearing your last open-track runner back to base so that (with 0 on open track and ≥1 in base) Lucky 7 can reactivate.",
      "Only accept the penalty when your token has minimal progress to lose or when slowing the leader outweighs your own position."
    ]
  },
  {
    id: "lucky-7-plan",
    num: "6.10",
    title: "Planning for Lucky 7",
    body: [
      "• Lucky 7 triggers ONLY when you have 0 tokens on the open track AND at least 1 token still in base.",
      "• Rolling 1+6, 2+5, or 3+4 (~16.7% chance) converts directly into Double 6 (6+6) + Extra Turn.",
      "• If 0 tokens remain inside base (all remaining tokens are already finished or inside home path), Lucky 7 does not activate."
    ]
  },
  {
    id: "wish-numbers",
    num: "6.11",
    title: "Timing your 4-roll Lucky Wish",
    body: [
      "Lucky Wish is optional by default (any pair except 6+6), and setting or changing it triggers a 4-normal-roll cooldown before the Golden Star ✨ unlocks for a 1x Rewarded Ad roll:",
      "• Lock in your Wish early so the 4-roll cooldown ticks down before the late-game race.",
      "• Numbers adding to 7 (6+1, 5+2, or 4+3) trigger Lucky 7 whenever you have 0 tokens on the open track and at least 1 token in base.",
      "• Once unlocked, hold your Golden Star for a decisive home run, an ambush on the leader, or an exact \"Gul or Pass?\" play."
    ]
  },
  {
    id: "endgame",
    num: "6.12",
    title: "The endgame, 4th-Token Guard & \"Gul or Pass?\"",
    body: [
      "• You win immediately as soon as all 4 tokens enter your coloured home path (or Centre Home) without leaving an unusable second die behind.",
      "• With 3 tokens inside/finished and your 4th token outside (e.g., 6 steps out with 6+4 or 6+2), keep an inner token 1–4 steps short of Centre Home so it can spend the 4/2 first, freeing the 6 to win!",
      "• Centre Home (56 in 4-Way / 69 in 5-Way) requires an exact roll. When 1 active runner lands on Centre Home using the full roll, \"Gul or Pass?\" lets you pick GUL (finish + Bonus Turn) or PASS (hold safely on your coloured home path & pass turn). With 2+ active tokens on track, GUL enters directly.",
      "• Always satisfy compulsory captures (and mid-turn unlocked captures) before sliding onto your coloured home path."
    ]
  },
  {
    id: "timer-choice",
    num: "6.13",
    title: "Choosing a turn timer (Auto-Play)",
    body: [
      "• 60 seconds: intense blitz pace.",
      "• 90 seconds: balanced competitive standard.",
      "• 120 seconds: deep tactical calculation.",
      "• Off: untimed friendly match.",
      "When the timer is active and hits 0, Auto-Play executes your legal turn automatically (and auto-PASSes any open \"Gul or Pass?\" prompt) rather than letting the table stall."
    ]
  },
  {
    id: "common-mistakes",
    num: "6.14",
    title: "Common mistakes",
    body: [
      "• Missing 2 sequential single-die captures (even when a pair/total option exists) or forgetting a capture unlocked mid-turn by Die 1—and trying to dodge onto your coloured home path!",
      "• Parking all 3 early tokens inside Centre Home (Gul), leaving no inner token free to absorb a stray die like 4 or 2 when your 4th token rolls 6+4 or 6+2.",
      "• Forgetting the 3-case Full-Roll Entry & Win Guard blocks single-die home entry when the second die would remain dead.",
      "• Changing Lucky Wish mid-match unnecessarily (resetting the 4-normal-roll cooldown!).",
      "• Letting the turn timer hit 0 while holding a \"Gul or Pass?\" popup—timeout auto-PASSes and waives your GUL bonus turn."
    ]
  },
  {
    id: "quick-decision",
    num: "6.15",
    title: "Quick decision guide",
    body: [
      "• Sequential 2-capture path exists? Take BOTH single-die captures first; otherwise fulfill 1 required capture (and watch mid-turn Die 2 unlocks!).",
      "• 2+ active tokens & both dice unspent? Split tactically OR double-tap an on-path token for a Combined Sprint.",
      "• 3 tokens already inside home path? Keep one off Centre Home until your 4th runner is safe from 4-Roll Win Guard deadlocks.",
      "• Rival at ~75%–80%? Shift to Sacrifice & Alliance pressure to stall their home run.",
      "• 0 tokens on open track and ≥1 in base? 1+6, 2+5, or 3+4 converts via Lucky 7 into 6+6 + Extra Turn."
    ]
  },
  {
    id: "think-t20",
    num: "6.16",
    title: "Think T20, not Test",
    body: [
      "Whether playing 5-Way (5 players) or 4-Way (4 players, or the built-in 2-Way Green vs Blue/Cyan option), the match stops the exact instant one player places all 4 tokens onto their coloured home path. There is no slow endgame for 2nd place—every surviving player is ranked by progress percentage, so hunt the leader every turn."
    ]
  }
];

export const CAPTAIN_STRATEGY_SECTION = {
  id: "play-like-a-captain",
  num: "6.17",
  title: "Play like a captain: when to defend and when to attack",
  intro: "Like a T20 captain, you choose when to defend with Start/Star anchors and stacks, and when to launch Double-Tap Sprints, temporary alliances, and strikes. The dice decide what is possible; skill decides the play.",
  readingRisk: "Reading the risk. On non-safe open squares, an enemy token behind you can hit with one die or a Combined Sprint / 2-die total: ~31%–44% hit probability at 1–6 squares, ~17% at 7 squares, falling down to ~3% at 12 squares. Beyond 12 squares they cannot reach you in one roll without earning an extra turn.",
  defendHeading: "Defend when:",
  defendItems: [
    "Safe Start and Star squares ahead are contested. Hold back (when no capture is compulsory) or reinforce a 2+ stack so attackers need equal or greater tokens (myCount >= otherCount).",
    "An advanced runner nears your coloured home path. Leave an earlier home token off Centre Home so an odd second die can still be spent, avoiding a Final 4th Outside Runner Win Guard deadlock.",
    "You are the leader nearing ~75%–80%. Expect temporary rivals to sacrifice tokens for rerolls to hunt you."
  ],
  defendNote: "Remember: holding back never excuses a compulsory capture (including sequential or mid-turn unlocked captures)—trying to hide on your coloured home path to skip a capture still returns that token to base (Rule 7).",
  attackHeading: "Attack when:",
  attackItems: [
    "Start and Star squares ahead are open. Use Double-Tap Combined Sprints (when both dice remain unspent) or split moves to hop safely toward home.",
    "A rival crosses ~75%–80% progress with 2+ advancing tokens. Form a temporary alliance with other trailing players and ambush their front runners.",
    "You are behind and need a swing. Deploy your unlocked 4-roll Lucky Wish (with a short Ad) or use Lucky 7 (0 on open track & ≥1 in base).",
    "You can force a stack capture (myCount >= otherCount) or claim a reroll that puts you directly behind the leader."
  ],
  closing: "The three phases: open fast onto Start squares, build safe Stack anchors in the middle, and unleash full anti-leader aggression the moment anyone approaches home."
} as const;

export const HOW_TO_PLAY_SECTIONS = [
  {
    num: "STEP 1",
    title: "The two games & core in 30 seconds",
    items: [
      "Two games in one universe: 5-Way (5 players clockwise: Blue → Orange → Green → Red → Yellow) and 4-Way (4 players clockwise: Red → Green → Yellow → Blue/Cyan, with 2-Way 1v1 pitting Green vs Blue/Cyan), 4 tokens each, two dice every turn.",
      "Single 6 deploys 1 token onto your safe Start square (no extra turn). Double 6 (6+6) grants unlimited extra turns.",
      "Double-Tap Sprint & 3-Case Full-Roll Guard: Split across tokens OR double-tap an eligible on-path token (when both dice remain unspent) for a Combined Sprint. Single-die home entry/win is blocked if another die would remain unused (Lone Runner, Final 4th Outside Runner with 3 inside, or Dead Remaining Die).",
      "Start squares & Star squares are both safe for all players. On non-safe squares, 2–4 friendly tokens form a stack (capturing requires myCount >= otherCount).",
      "Capturing is compulsory (5-Way rule: 2 required if 2 sequential single-die captures exist, else 1—plus mid-turn unlocks after Die 1). Skipping required captures returns non-capturing option tokens to base—even if dodging onto home path.",
      "First player to place all 4 tokens onto their coloured home path (or Centre Home) wins immediately."
    ]
  },
  {
    num: "STEP 2",
    title: "Before the match",
    items: [
      "Choose your game & seat setup: Play 5-Way (Blue→Orange→Green→Red→Yellow) or 4-Way (Red→Green→Yellow→Blue/Cyan, or 2-Way Green vs Blue/Cyan), solo vs AI or online.",
      "Optionally set your Lucky Wish pair: Any two dice values except 6+6 (unset by default). Setting or changing starts a 4-normal-roll cooldown before watching a short Ad unlocks Golden Star ✨ once per match.",
      "Set the optional Turn Timer: Room host chooses 60, 90, or 120 seconds, or Off (timeout triggers Auto-Play, and auto-PASSes \"Gul or Pass?\")."
    ]
  },
  {
    num: "STEP 3",
    title: "Your turn, step by step",
    items: [
      "1. Roll both dice (or tap Golden Star ✨ after its 4-roll cooldown with a short Ad once per match).",
      "2. Scan compulsory captures first (2 required if 2 sequential single captures exist, else 1—plus mid-turn unlocks!). Match 1–3 show free warnings; Match 4+ offers 2x Ad Penalty Saves.",
      "3. Move 2+ active tokens one die per move, double-tap an on-path token (with both dice unspent) for a Combined Sprint, or respect the 3-case Full-Roll Entry & Win Guard.",
      "4. Land on Start squares or Star squares for safety, or build 2+ stacks on open squares (Local/VS AI also gives a 1x Save Token Shield Ad when attacked).",
      "5. Reaching Centre Home (56 in 4-Way / 69 in 5-Way) on an exact roll with 1 active runner opens \"Gul or Pass?\": choose GUL (+Bonus Turn) or PASS (stay safe on coloured home path & pass). 2+ active tokens enter GUL directly.",
      "6. Earn extra turns from Double 6 (6+6), Captures (1 reroll), GUL into Centre Home, or Lucky 7 (0 tokens on open track AND ≥1 in base). Otherwise, turns pass clockwise."
    ]
  },
  {
    num: "STEP 4",
    title: "Four example turns",
    items: [
      "Example 1: Sequential 2-Capture Priority & Stack Capture. If Die 1 captures on an open square and leaves Die 2 able to capture too, BOTH 2 captures are required under the 5-Way rule—even if a combined or pair option exists. Otherwise 1 stack capture (myCount >= otherCount) or single capture suffices and awards 1 reroll.",
      "Example 2: Dodging onto home path still triggers Missed Capture Penalty (and Match 4+ Ad Save). Skipping a required capture—or a capture newly unlocked by Die 1—to slip into your safe home path still sends that token back to base! From Match 4+, you get 2x Penalty Save Ads to cancel and pick a capture.",
      "Example 3: Exact Lucky 7 trigger. Three of your tokens sit in base and one sits safely inside your coloured home path (so 0 tokens are on the open track AND at least 1 token is in base). You roll 5 and 2 (total 7). Lucky 7 converts it to 6+6 + Extra Turn so two tokens deploy onto your safe Start square!",
      "Example 4: Final 4th Outside Runner Win Guard & \"Gul or Pass?\". You already have 3 tokens inside home path and your 4th outside token is 6 steps from Centre Home (56/69). Rolling 6+4 or 6+2 blocks winning on 6 alone unless an inner token spends the 4/2 first (or the outside token uses combined sum <= 56/69). With 1 active runner on the full roll, \"Gul or Pass?\" lets you GUL (+Bonus) or PASS."
    ]
  },
  {
    num: "STEP 5",
    title: "First-match checklist & Sacrifice & Alliance",
    items: [
      "Use both Start squares and Star squares as your safe anchors.",
      "Always scan 5-Way sequential & mid-turn compulsory captures—never dodge into your coloured home path.",
      "Use Double-Tap Combined Sprints on active on-path tokens and guard against the 3-case Full-Roll deadlock.",
      "Stack 2+ tokens on non-safe squares (myCount >= otherCount), set your optional 4-roll Lucky Wish early, and remember Local/VS AI 1x Save Token Shield.",
      "Sacrifice & Alliance: Watch rival progress bars—when anyone hits ~75%–80% with 2+ advancing tokens, coordinate temporary pressure and sacrifice rerolls to stop them (5-Way ends Step 5 directly on Sacrifice & Alliance in-game)."
    ]
  }
];
