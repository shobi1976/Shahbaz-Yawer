import { EXTRA_ESSAY_TRANSLATIONS } from './essayTranslationsExtra';

export interface LanguageOption {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  dir: 'ltr' | 'rtl';
}

export const WORLD_20_LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧', dir: 'ltr' },
  { code: 'ur', name: 'Urdu', nativeName: 'Roman Urdu', flag: '🇵🇰', dir: 'ltr' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', dir: 'ltr' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', dir: 'ltr' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', dir: 'ltr' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇧🇷', dir: 'ltr' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺', dir: 'ltr' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳', dir: 'ltr' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵', dir: 'ltr' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷', dir: 'ltr' },
  { code: 'fa', name: 'Persian', nativeName: 'فارسی', flag: '🇮🇷', dir: 'rtl' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇧🇩', dir: 'ltr' },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', flag: '🇮🇩', dir: 'ltr' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: '🇻🇳', dir: 'ltr' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷', dir: 'ltr' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹', dir: 'ltr' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳', dir: 'ltr' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳', dir: 'ltr' }
];

export const TOP_15_LANGUAGES = WORLD_20_LANGUAGES;

export interface DispatchTranslation {
  badge: string;
  title: string;
  teaser: string;
  greeting: string;
  body1: string;
  body2: string;
  body3: string;
  quote: string;
  quoteSub: string;
  body4: string;
  signoff: string;
}

export interface EssayTranslation {
  part1Title: string;
  part1Subtitle: string;
  part1Body1: string;
  part1Body2: string;
  part1Body3: string;
  part1Body4: string;
  part2Title: string;
  part2Subtitle: string;
  part2Body1: string;
  part2Body2: string;
  part3Title: string;
  coreAimTitle: string;
  coreAimText: string;
  tenRulesTitle: string;
  rules: { num: number; title: string; desc: string }[];
  part5Title: string;
  faqs: { q: string; a: string }[];
  tableHeaders: { feature: string; classic: string; dethroned: string; commentary: string };
  tableRows: { feature: string; classic: string; dethroned: string; commentary: string }[];
  dispatch: DispatchTranslation;
}

export const ESSAY_TRANSLATIONS: Record<string, EssayTranslation> = {
  // English (Default)
  en: {
    part1Title: "Part I: Not Fiction, But Bare Human Instinct: \"Don't Let the Winner Win the Match\"",
    part1Subtitle: "A Ruthless Comparative Critique, Philosophy, and Canonical Rulebook of Ludo Dethroned 5 Way & 4 Way Two Dice vs Conventional Ludo (Ludo King, etc.)",
    part1Body1: "People say that Ludo is just a children's board game; colored tokens, a square cardboard grid, and a tiny six-sided die. I say that is a barefaced lie. You have never truly understood human nature until you have watched someone gleefully dethrone their own brother or closest friend across a gaming board.",
    part1Body2: "Conventional Ludo—which modern mobile players tap idly on their screens—is an opiate spectacle. Four corners, four meek players sitting opposite one another, hands outstretched to blind fortune: 'Oh fate, grant me a six!' If a six appears, a token inches forward; if not, they swat flies in boredom. If three consecutive sixes land, the arbiter rules: 'Your third six is forfeited!' That was not a strategic contest; it was a dirge for human helplessness before destiny.",
    part1Body3: "Ludo Dethroned 5 Way & 4 Way Two Dice is not merely a game; it is an unvarnished marketplace of human instinct. Here, two fierce battlegrounds unite: the 5-Way warzone (5 players) and the 4-Way arena (4 players, featuring a built-in 2-Way 1v1 option inside 4-Way). Passive symmetry is shattered, and our foundational law stands supreme: DON'T LET THE WINNER WIN THE MATCH!",
    part1Body4: "Listen closely! The greatest target in society is always the first runner who dares to climb the summit of victory. The table ignores the laggard, but the moment someone nears ~75%–80% progress with advancing tokens, blood rushes into everyone else's eyes. Rivals—who were enemies seconds ago—coordinate temporary pressure. Their dice unite; their tactics align: 'Pull that leader back to base!'",
    part2Title: "Part II: Why Most Games Bore You to Tears (And How Ludo Dethroned Flips the Script)",
    part2Subtitle: "Beyond Victoria's Parlor: Fast T20 Tactical Drama & Instant Match Decisions",
    part2Body1: "When was the last time a mobile board game made your palms sweat? Traditional digital Ludo hasn't changed since Queen Victoria was picking out drapery. You tap a single die. It rolls a three. You move three squares. You wait minutes while three other people tap, yawn, and move. If someone gets ahead, they coast to victory. That is not competition; that is an interactive screensaver.",
    part2Body2: "Enter Ludo Dethroned 5 Way & 4 Way Two Dice. Its core truth isn't subtle: DON'T LET THE WINNER WIN THE MATCH. Built around two dice, compulsory captures, Start & Star safe squares, equal-or-outnumber stack shields, Gul or Pass? decisions, and crisp optional turn timers (60s/90s/120s/Off with Auto-Play), it delivers relentless T20 match intensity that ends the immediate second a winner finishes.",
    part3Title: "Part III: Comprehensive Rules, Game Architecture & 12 Canonical Principles",
    coreAimTitle: "Core Philosophy & Purpose",
    coreAimText: "Across two games—5-Way (5 players) and 4-Way (4 players, including a 2-Way option)—your goal is to place all 4 tokens onto your coloured home path (or Centre Home). The deeper law is ruthless: stop the leader before they cross, because the match ends the exact second a winner finishes.",
    tenRulesTitle: "The 12 Canonical Rules of Ludo Dethroned 5 Way & 4 Way Two Dice",
    rules: [
      { num: 1, title: "5-Way, 4-Way & 2-Way Arenas (The Goal)", desc: "Two dedicated games: 5-Way (5 players clockwise: Blue → Orange → Green → Red → Yellow, 70 steps) and 4-Way (4 players clockwise: Red → Green → Yellow → Blue/Cyan, 57 steps—plus a built-in 2-Way 1v1 option pitting Green vs Blue/Cyan). First to get all 4 tokens onto their coloured home path (or centre home) wins immediately." },
      { num: 2, title: "Two Dice, Double-Tap Sprint & 3-Case Guard", desc: "Roll two dice every turn! Split across tokens OR double-tap an eligible on-path token (when both dice remain unspent) for a Combined Sprint (<= 56/69). Under the 3-case Full-Roll Guard, a single die cannot enter your coloured home path, reach Centre Home, or win while the 2nd die stays unspent for (1) a Lone Runner, (2) a Final 4th Outside Runner with 3 inside (e.g., 6+4 / 6+2 six steps out), or (3) a Dead Remaining Die." },
      { num: 3, title: "Sixes, Start Squares & Unlimited Doubles", desc: "A single 6 deploys 1 token onto your safe Start square with no extra turn. Double 6 (6+6) awards an unlimited extra turn—zero 3-six forfeiture penalty!" },
      { num: 4, title: "Capturing, Reroll & 1x Local Shield", desc: "Landing on a non-safe open square captures all opponent tokens of that colour there when myCount >= otherCount, awarding 1 reroll. In Local / VS Bot modes ONLY (disabled Online), an attacked human gets a 1x per-match Rewarded Ad prompt to shield their token." },
      { num: 5, title: "Safe Places (Start & Star Squares)", desc: "Both Start squares and Star squares are completely safe for every player on the shared track, alongside your coloured home path, centre home, and base." },
      { num: 6, title: "Stacks / Shields (myCount >= otherCount)", desc: "2, 3, or 4 friendly tokens on a non-safe square form a protected stack. Attackers can capture a stack ONLY if their tokens reaching that square equal or outnumber defenders. Moving 1 token leaves partners stationary." },
      { num: 7, title: "Compulsory Capture (5-Way Sequential Quota) & Match 4+ Save", desc: "Evaluates single-die, 2-die total (final square), and 2-token pair options. Under the 5-Way rule, if 2 sequential single-die captures exist, BOTH 2 are required (even if a pair/total option exists); else 1. Moving Die 1 into range for Die 2 also unlocks a mid-turn capture obligation. Skipping returns candidate tokens to base—even if dodging onto home path. Match 1–3 show warnings; Match 4+ gives 2x Ad Penalty Saves." },
      { num: 8, title: "Centre Home (\"Gul or Pass?\")", desc: "Reaching Centre Home (56 in 4-Way / 69 in 5-Way) requires an exact roll and obeys the 3-case Full-Roll Win Guard. When 1 active runner arrives on the full roll, choose GUL (finish + Bonus Turn) or PASS (stay safe on coloured home path & pass turn). 2+ active tokens enter GUL directly." },
      { num: 9, title: "Lucky 7 Surge (Empty Track + Base Token)", desc: "Triggers ONLY when 0 tokens are on the open track AND at least 1 token remains in base. Any total of 7 (1+6, 2+5, 3+4) converts instantly to Double 6 (6+6) plus an Extra Turn!" },
      { num: 10, title: "The Lucky Wish (4-Roll Cooldown + Ad)", desc: "Optional pair (unset by default; no 6+6). Setting or changing your Wish starts a 4-normal-roll cooldown before watching a short Ad unlocks Golden Star ✨ once per match to roll those exact numbers." },
      { num: 11, title: "Optional Turn Timer (Auto-Play & Auto-PASS)", desc: "Host sets 60s, 90s, 120s, or Off. When the active timer reaches 0, Auto-Play executes legal moves automatically—and auto-PASSes any open \"Gul or Pass?\" popup." },
      { num: 12, title: "Sacrifice, Alliance & Instant T20 Finish", desc: "No permanent teams exist, yet once any rival hits ~75%–80% progress, trailing players (and AI) coordinate temporary pressure and calculated sacrifices. When one player completes all 4 tokens, the match ends immediately and ranks everyone else by progress %." }
    ],
    part5Title: "Part IV: Deep Inquiries & Authoritative Answers (FAQs)",
    faqs: [
      { q: "Why is the core ethos named 'DON'T LET THE WINNER WIN'?", a: "Cast aside hypocrisy! When you see a rival sprinting toward victory, every instinct wills their dice to stall. We turned that competitive tension into a fair tactical law: no permanent teams, just intense T20 pressure so no leader coasts unchallenged." },
      { q: "With two dice rolling every turn, won't matches end too quickly?", a: "Not at all. 5-Way has 64 open outer squares (0–63) + 5 coloured home squares + 1 Centre Home = 70 total steps; 4-Way (and 2-Way Green vs Blue/Cyan) uses a 52-square shared outer ring (0–50 + 5 + 1 = 57 total steps). Double-Tap Combined Sprints and the 3-case Full-Roll Guard keep endgames tense." },
      { q: "How does Compulsory Capture decide between 1 or 2 captures, and what is Match 4+ Penalty Save?", a: "Under the 5-Way rule, if 2 sequential single-die captures exist on your roll, BOTH 2 are required—even if a combined or pair option exists; otherwise 1 capture is required. Moving Die 1 into capture range for Die 2 also unlocks a mid-turn obligation. Match 1–3 give free warnings; Match 4+ offers 2x Ad Penalty Saves per match (and Local/VS Bot gives a 1x Save Token Shield Ad)." },
      { q: "When exactly do Lucky 7 and the 4-roll Lucky Wish activate?", a: "Lucky 7 activates ONLY when you have 0 tokens on the open track AND at least 1 token still inside base (7 -> 6+6 + Extra Turn). Lucky Wish is optional by default (no 6+6): setting or changing triggers a 4-normal-roll cooldown before watching a short Ad rolls it 1x per match." },
      { q: "What voice room, whisper, and audio synth tools are built in?", a: "Both 5-Way and 4-Way share the exact same 10 bundled BGM MP3 tracks + custom local song upload, 20 Animal/Human WebAudio token synths with compressor ducking, and 20-language chat & TTS. 5-Way also adds live WebRTC voice calls, while 4-Way features 6.5s Adaptive WAV voice notes & Private Voice Whispers (Hidden or Transparent host toggle)." }
    ],
    tableHeaders: {
      feature: "Feature",
      classic: "Traditional Ludo (Ludo King, etc.)",
      dethroned: "Ludo Dethroned 5-Way & 4-Way (2-Way Option)",
      commentary: "Philosophical Critique"
    },
    tableRows: [
      { feature: "Games & Seat Order", classic: "4 Players only", dethroned: "5-Way (Blue→Orange→Green→Red→Yellow) & 4-Way (Red→Green→Yellow→Blue + 2-Way Green vs Blue)", commentary: "Two arenas in one universe—from razor-sharp 1v1 duels to five-wing chaos." },
      { feature: "Dice Engine", classic: "1 Die (Helpless Fortune)", dethroned: "2 Dice + Double-Tap Sprint + 3-Case Full-Roll Guard", commentary: "Double-tap active tokens to sprint, while exact 3-case guards prevent cheap 1-die wins." },
      { feature: "Three Sixes Penalty", classic: "3 sixes cancels your turn", dethroned: "No Limit on Double 6 (Single 6 deploys only)", commentary: "Momentum is rewarded cleanly without artificial 3-six forfeitures." },
      { feature: "Safe Squares & Stacks", classic: "8 Stars (house variations)", dethroned: "Start + Star Safe; Stack (myCount >= otherCount) + 1x Local AI Shield", commentary: "True fortifications: build 2–4 token shields or assemble equal/greater numbers to shatter them." },
      { feature: "Lucky 7 & Lucky Wish", classic: "Non-existent", dethroned: "Lucky 7 (0 open & ≥1 base) + Optional Wish (4-Roll Cooldown + Ad)", commentary: "Balanced comebacks paired with a earned 4-roll cooldown Wish." },
      { feature: "Missed Capture", classic: "Zero penalty (Mercy allowed)", dethroned: "5-Way Sequential Quota + Mid-Turn Unlocks + Match 4+ 2x Ad Save", commentary: "No mercy for dodging combat—plus fair beginner warnings and Ad saves." },
      { feature: "Centre Home & Timer", classic: "Exact centre finish; slow stalling", dethroned: "\"Gul or Pass?\" choice; 60/90/120s/Off Auto-Play", commentary: "Clutch risk-reward decisions at Centre Home and zero-stall Auto-Play momentum." }
    ],
    dispatch: {
      badge: "Creator's Letter • Dispatch #01",
      title: "Why I Built Ludo Dethroned: Stopping the Runaway Winner",
      teaser: "\"Jeetne wale ko match mat jeetne do\" — Why waiting forever for a lucky six felt broken, and how two dice, real alliances, and voice banter brought the fire back.",
      greeting: "Friends,",
      body1: "I didn't build Ludo Dethroned because the world needed another plain dice app. I built it because I got tired of watching old Ludo games slowly drain the life out of a table.",
      body2: "We've all sat through those matches. You wait endlessly for your turn, begging the screen for a single six, while one lucky player sprints ahead and everyone else can't do a thing except watch them walk home. Once someone pulls far ahead and nobody can touch them, it stops feeling like a game—you're just watching time pass.",
      body3: "Saadat Hasan Manto wrote with brutal honesty about raw human nature, and around a Ludo board that truth comes out fast: polite smiles vanish the second pride is on the line. Deep down, nobody at the table roots for an easy walkover. Everyone shares one unspoken thought:",
      quote: "\"Jeetne wale ko match mat jeetne do.\"",
      quoteSub: "Don't let the frontrunner walk away with the match.",
      body4: "So we rebuilt the whole board around that feeling. Both 5-Way (5 players on a 64-square ring) and 4-Way (4 players on a 52-square track, with 2-Way 1v1 right inside) roll two dice every turn. You can split moves, build stack shields, enforce compulsory captures, rescue stranded base tokens with Lucky 7, gamble on \"Gul or Pass?\" at Centre Home, and actually hear each other laugh or scheme in live Voice Rooms and Private Whispers.",
      signoff: "Roll hard, keep your eyes on the leader, and never hand anyone an easy crown. See you on the board — Shahbaz Yawer Khan"
    }
  },

  // Roman Urdu (Complete Literary Edition)
  ur: {
    part1Title: "Hissa Awwal: Afsana Nahi, Insaan Ki Khuli Fitri Jibillat: \"Jeetne Wale Ko Match Mat Jeetne Do\"",
    part1Subtitle: "Rawayati Ludo (Ludo King Waghera) Ka Bebaak Taqabuli Jaiza, Falsafa, Aur Tafseeli Qawaneen",
    part1Body1: "Log kehte hain ke Ludo mehez bachon ka khel hai; rangeen gotiyan, lakri ya gattay ka chaukor takhta, aur aik nanha sa daana jis ke chhe chehre hain. Main kehta hoon, yeh safaid jhoot hai. Tum ne insaan ko tab tak pehchana hi nahi jab tak tum ne usay takhta-e-bisaat par apne hi bhai, apne hi yaar ko dethrone karte nahi dekha.",
    part1Body2: "Rawayati Ludo — jise aaj kal ke log mobile mein 'Ludo King' keh kar ungliyan ragarte hain — aik afyooni tamasha hai. Chaar khane, aik doosre ke aamne saamne baithe chaar miskeen, qismat ke aage haath phailaye daana phenkte hain: \"Ya qismat, chhakka de de!\" Agar chhakka aa gaya to goti sarak gayi, na aaya to baithe makhiyan maar rahe hain. Teen chhakke aa gaye to faisla suna diya: \"Tumhara teesra chhakka zabt!\" Yeh Ludo nahi tha, yeh taqdeer ke aage insaan ki bebasi ka matam tha.",
    part1Body3: "Lekin \"Ludo Dethroned 5 Way & 4 Way Two Dice\"? Yeh do zabardast games par mushtamil maidan hai — 5-Way (5 khilari) aur 4-Way (4 khilari, jis ke andar 2-Way 1v1 option bhi shamil hai). Chaukor qaid toot chuki hai, aur bunyadi qanoon aik hi hai: \"DON'T LET THE WINNER WIN THE MATCH\" — Jeetne wale ko match mat jeetne do!",
    part1Body4: "Suno! Maidan mein sab se bara nishana woh banta hai jo sab se pehle kamyabi ki manzil par charhne ki koshish karta hai. Jaise hi koi ~75%–80% progress par pohanchta hai aur us ki 2+ gotiyan aage barh rahi hoti hain, baqi khilari — jo kuch lamhe pehle aik doosre ke hareef the — arzi taur par muttahid ho jate hain: \"Is leader ko roko aur kheench kar wapas base bhejo!\"",
    part2Title: "Hissa Dom: Rawayati Games Ki Boriyat Aur Ludo Dethroned Ka T20 Inqilaab",
    part2Subtitle: "Sust Ravi Ka Khatma: Double Dice, Auto-Play Timers Aur Faisla-Kun Muqable",
    part2Body1: "Sach batayiye, aakhri baar kab kisi mobile board game ne aap ki hatheliyan paseene se tar ki theen? Rawayati Ludo mein aik daana hai, jo gira usi par chalna majboori hai. Koi aage nikal gaya to baqi munh takte reh jate hain. Yeh muqabla nahi, screensaver hai.",
    part2Body2: "Ludo Dethroned 5-Way aur 4-Way (2-Way option ke sath) mein har baari strategy ki jang hai: Start aur Star safe squares, myCount >= otherCount stack shields, Lone Token full-sum rule, \"Gul or Pass?\", aur 60/90/120s/Off Auto-Play timer. Jaise hi aik khilari 4 gotiyan home path par pohanchata hai, T20 match foran khatam ho jata hai!",
    part3Title: "Hissa Som: Khel Ka Tafseeli Taaruf, Maqasid, Aur Tamam 12 Qawaneen",
    coreAimTitle: "Khel Ka Bunyadi Maqsad O Falsafa",
    coreAimText: "Do games — 5-Way (5 players) aur 4-Way (4 players, plus 2-Way option) — mein maqsad apni 4 gotiyan apne rangeen home path (ya Centre Home) mein pohanchana hai. Lekin asal qanoon yeh hai: leader ko har haal mein roko, kyunke pehla khilari jeette hi match foran khatam ho jata hai.",
    tenRulesTitle: "Ludo Dethroned 5 Way & 4 Way Ke 12 Bunyadi Qawaneen",
    rules: [
      { num: 1, title: "5-Way, 4-Way Aur 2-Way Maidan", desc: "Do games: 5-Way (clockwise: Blue → Orange → Green → Red → Yellow, 70 steps) aur 4-Way (clockwise: Red → Green → Yellow → Blue/Cyan, 57 steps—jis mein 2-Way 1v1 Green vs Blue/Cyan shamil hai). Pehle 4 gotiyan home path par pohanchane wala foran jeet jata hai." },
      { num: 2, title: "Do Dice, Double-Tap Sprint Aur 3-Case Guard", desc: "Har baari 2 dice! 2+ active tokens par alag chalayein YA dono dice baaqi hone par active on-path token par double-tap se Combined Sprint chalayein. 3-Case Full-Roll Guard: Agar doosri die khali aur be-istemal reh rahi ho to akeli die se home path/Centre/jeet mana hai (Lone Runner, 4th aakhri bahari token jab 3 andar hon, ya Dead Die)." },
      { num: 3, title: "Chhakka (6), Start Square Aur La-Mehdood Doubles", desc: "Aik 6 aik token ko safe Start square par nikalta hai (extra baari nahi). Double 6 (6+6) par la-mehdood extra baari milti hai — teen chhakkon par zabti ka qanoon khatam!" },
      { num: 4, title: "Shikaar, Reroll Aur 1x Save Token Shield", desc: "Non-safe khane par myCount >= otherCount ho to enemy tokens base wapas jate hain aur 1 reroll milta hai. Local / VS Bot matches mein (Online mein nahi) attack hone par player match mein 1 baar Rewarded Ad dekh kar token bacha sakta hai." },
      { num: 5, title: "Mehfooz Maqamat (Start Aur Star Squares)", desc: "Shared track par tamam Start squares aur Star squares har khilari ke liye mehfooz hain, sath hi aap ka rangeen home path, centre home aur base." },
      { num: 6, title: "Stacks / Shield (myCount >= otherCount)", desc: "Non-safe khane par 2, 3 ya 4 ham-rang tokens mil kar shield banate hain. Dushman tabhi kaat sakta hai jab us ke tokens barabar ya zyada hon. Aik token aage barhane par saathi token wahin rehta hai." },
      { num: 7, title: "Compulsory Capture (5-Way Sequential) Aur Match 4+ Save", desc: "5-Way qanoon: Agar 2 lagatar single-die captures mumkin hon to dono 2 lazmi hain—chahe sath total ya pair option mojood ho; warna 1 capture. Die 1 chalne ke baad Die 2 se khulne wali capture bhi lazmi ho jati hai! Chhorne par candidate token base wapas jata hai (home path dodge par bhi). Match 1–3 warning aur Match 4+ mein 2x Ad Penalty Saves milte hain." },
      { num: 8, title: "Centre Home (\"Gul or Pass?\")", desc: "Centre Home (4-Way 56 / 5-Way 69) ke liye exact roll aur Full-Roll Win Guard lazmi hai (3 andar hon to 4th token 6+4/6+2 par akele 6 se nahi jeet sakta). 1 active runner poore roll par pohanche to GUL (+Bonus Turn) ya PASS (home path par mehfooz rukein) chunein." },
      { num: 9, title: "Lucky 7 Surge (Khali Open Track + Base Token)", desc: "Tabhi active hota hai jab open track par 0 tokens hon AUR base mein kam az kam 1 token baaqi ho. 1+6, 2+5 ya 3+4 (total 7) foran Double 6 (6+6) aur Extra Baari ban jata hai!" },
      { num: 10, title: "Lucky Wish (4-Roll Cooldown + Ad)", desc: "Optional pair (default khali; 6+6 ke ilawa). Wish set ya change karne par 4 normal rolls ka countdown chalta hai, phir Golden Star ✨ dabakar chhota Ad dekhne se match mein 1 baar wahi numbers roll hote hain." },
      { num: 11, title: "Optional Turn Timer (Auto-Play & Auto-PASS)", desc: "Host 60s, 90s, 120s ya Off rakhta hai. Waqt 0 hone par game khud aap ki qanooni chaal chal deta hai (Auto-Play) — aur khulay 'Gul or Pass?' par khud PASS kar deta hai." },
      { num: 12, title: "Sacrifice, Alliance Aur Fori T20 Ikhtitam", desc: "Koi mustaqil team nahi, lekin ~75%–80% par leader ke khilaf baqi khilari (aur AI) arzi dabaao aur qurbani ke zariye reroll bana kar hamla karte hain. Pehla winner milte hi match khatam aur baqi progress % par rank hote hain." }
    ],
    part5Title: "Hissa Chaharum: Ahem Sawalaat Aur Un Ke Jawabaat (FAQs)",
    faqs: [
      { q: "Theme ka naam 'DON'T LET THE WINNER WIN' kyun rakha gaya?", a: "Sach sochiye! Jab koi hareef jeet ke qareeb hota hai to har khilari usay rokna chahta hai. Yahan koi permanent team nahi, magar leader ko rokne ka jazba sab ko muttahid kar ke T20 jaisa sansani khez muqabla banata hai." },
      { q: "5-Way aur 4-Way ke rang, Double-Tap Sprint aur Full-Roll Guard kaise kaam karte hain?", a: "5-Way clockwise Blue → Orange → Green → Red → Yellow (70 steps) aur 4-Way clockwise Red → Green → Yellow → Blue/Cyan (57 steps; 2-Way mein Green vs Blue/Cyan) hai. Dono dice baaqi hone par active token par double-tap se Combined Sprint chalti hai, aur 3 haalaton (Lone Runner, 4th Outside token jab 3 andar hon, ya Dead Die) mein single die se home entry/jeet block rehti hai." },
      { q: "Compulsory Capture aur Match 4+ Penalty Save ya 1x Save Token Shield kya hain?", a: "5-Way rule ke mutabiq 2 lagatar single-die captures mumkin hon to dono 2 lazmi hain (warna 1)—aur Die 1 chalne ke baad nayi khuli capture bhi lazmi hoti hai. Match 1–3 warning aur Match 4+ mein 2x Penalty Save Ads milte hain; jabke Local/VS Bot mein attack par 1x Save Token Shield Ad bhi milta hai." },
      { q: "Lucky 7 aur Lucky Wish (4-Roll Cooldown) kab kaam karte hain?", a: "Lucky 7 tabhi chalta hai jab open track par 0 tokens hon AUR base mein ≥1 token ho. Lucky Wish optional hai (6+6 mana): set/change par 4-roll cooldown chalta hai, phir Ad dekh kar match mein 1 baar use hota hai." },
      { q: "Voice rooms, private whispers aur audio synth mein kya features hain?", a: "5-Way aur 4-Way dono mein ab aik hi 10 bundled MP3 BGM tracks + local song upload, 20 Animal/Human WebAudio synth voices (compressor ducking ke sath), aur 20 languages chat & AI speech mojood hain—jabke 5-Way mein live WebRTC voice call aur 4-Way mein 6.5s Adaptive WAV Voice Notes & Private Whispers (Hidden ya Transparent mode) shamil hain." },
      { q: "Computer (AI) jeetne wale leader ko kaise rokta hai?", a: "AI har lamhe players ki progress aur home tokens dekhta hai. Jaise hi koi ~75%–80% ke qareeb 2+ tokens ke sath pohanchta hai, bots arzi alliance aur sacrifice captures se reroll le kar leader par hamla karte hain." }
    ],
    tableHeaders: {
      feature: "Khusoosiyat",
      classic: "Rawayati Ludo (Ludo King Waghera)",
      dethroned: "Ludo Dethroned 5-Way & 4-Way (2-Way Option)",
      commentary: "Bebaak Tabsara"
    },
    tableRows: [
      { feature: "Games Aur Rang", classic: "Sirf 4 Khilari", dethroned: "5-Way (Blue→Orange→Green→Red→Yellow) aur 4-Way (Red→Green→Yellow→Blue + 2-Way Green vs Blue)", commentary: "Do games aik sath: 1v1 takkar se le kar 5-khilariyon ke toofan tak." },
      { feature: "Paanse (Dice)", classic: "Sirf 1 Paansa", dethroned: "2 Paanse + Double-Tap Sprint + 3-Case Full-Roll Guard", commentary: "Double-tap se sprint chalayein aur 3-case guard sasti 1-die jeet rokta hai." },
      { feature: "Teen Chhakkon Ki Saza", classic: "3 chhakke par baari zabt", dethroned: "Double 6 Par Koi Qaid Nahi", commentary: "Raftar par be-bunyad pabandi khatam." },
      { feature: "Safe Khane Aur Shield", classic: "Sirf Stars (mukhtalif rules)", dethroned: "Start + Star Mehfooz; Stack (myCount >= otherCount) + 1x Local Shield", commentary: "2–4 gotiyon ki deewar aur offline mein 1x Ad shield protection." },
      { feature: "Lucky 7 Aur Lucky Wish", classic: "Koi wajood nahi", dethroned: "Lucky 7 (0 open & ≥1 base) + Optional Wish (4-Roll Cooldown + Ad)", commentary: "Base se zabardast wapsi aur 4-roll cooldown wali Golden Star." },
      { feature: "Missed Capture", classic: "Koi saza nahi", dethroned: "5-Way Sequential Quota + Mid-Turn Unlocks + Match 4+ 2x Ad Save", commentary: "Shikaar chhorna mana hai—saath hi Match 4+ mein 2x Ad save sahulat." },
      { feature: "Centre Home Aur Timer", classic: "Seedha centre finish; sust baari", dethroned: "\"Gul or Pass?\" Faisla; 60/90/120s/Off Auto-Play", commentary: "Bonus turn ya mehfooz rukne ka ikhtiyar, aur Auto-Play se zero rukawat." }
    ],
    dispatch: {
      badge: "Creator Ka Khat • Dispatch #01",
      title: "Maine Ludo Dethroned Kyun Banaya: Leader Ko Rokne Ki Kahani",
      teaser: "\"Jeetne wale ko match mat jeetne do\" — Chhakke ka bekaar intezar khatam kar ke do paanson, asli dosti-dushmani aur voice rooms wala Ludo kyun zaroori tha.",
      greeting: "Mere doston,",
      body1: "Maine Ludo Dethroned is liye nahi banaya ke internet par aik aur aam si dice app rakh doon. Yeh game maine is liye banayi kyunke purane Ludo mein mehfil ka maza ahista ahista marta ja raha tha.",
      body2: "Hum sab ne woh boriyat dekhi hai—aap apni baari ke intezar mein baithe screen se aik chhakke ki bheek maang rahe hote hain, aur aik khush-qismat dost aage nikal kar aaram se ghar pohanch jata hai. Jab koi itna aage nikal jaye ke baqi log sirf munh takte reh jayein, to woh khel nahi rehta—bas waqt guzari ban jati hai.",
      body3: "Saadat Hasan Manto ne insani fitrat ko bina parda rakhe likha tha, aur Ludo ke takhte par woh asli chehra foran samne aa jata hai. Jab izzat aur jeet daao par lagi ho to takalluf khatam ho jata hai. Dil ke andar har khilari ki sirf aik hi sachi awaaz hoti hai:",
      quote: "\"Jeetne wale ko match mat jeetne do.\"",
      quoteSub: "Jo sab se aage bhaag raha hai, usay itni aasani se match na le jaane do.",
      body4: "Bas isi ehsas par hum ne poori game dobara khari ki. Ab 5-Way (64 khanon ka ring) aur 4-Way (52 khanon ka track, jis mein 2-Way 1v1 bhi hai) dono mein har baari do dice chalte hain. Aap chaalein baant sakte hain, stack shield bana sakte hain, shikaar lazmi hai, Lucky 7 phansi gotiyan nikalta hai, Centre Home par \"Gul or Pass?\" ka thrill hai, aur Voice Rooms wa Private Whispers mein doston ke sath asli hansi-mazaq aur mansoobe chalte hain.",
      signoff: "Himmat se roll karein, leader par nazar rakhein, aur kisi ko muft mein taaj na pehanne dein. Takhte par milte hain — Shahbaz Yawer Khan"
    }
  },

  // Hindi
  hi: {
    part1Title: "भाग I: कोरी कल्पना नहीं, नग्न मानव प्रवृत्ति: \"विजेता को मैच मत जीतने दो\"",
    part1Subtitle: "पारंपरिक लूडो (Ludo King आदि) की बेबाक तुलना, दर्शन और लूडो डीथ्रोन्ड के विस्तृत 12 नियम",
    part1Body1: "लोग कहते हैं कि लूडो केवल बच्चों का खेल है; गत्ते का चौकोर तख्ता, रंग-बिरंगी गोटियां और एक छोटा छह चेहरों वाला पासा। मैं कहता हूं, यह सफेद झूठ है। आपने इंसान को तब तक नहीं पहचाना जब तक आपने उसे बिसात पर अपने ही सगे यार को डीथ्रोन करते नहीं देखा।",
    part1Body2: "पारंपरिक लूडो एक अफीमी तमाशा है। चार कोने, आमने-सामने बैठे चार लाचार खिलाड़ी, भाग्य के आगे हाथ फैलाए: 'हे किस्मत, एक छक्का दे दे!' तीन छक्के आए तो बारी जब्त! यह खेल नहीं, लाचारी का मातम था।",
    part1Body3: "लेकिन 'लूडो डीथ्रोन्ड 5 वे और 4 वे'? यह दो रोमांचक खेल हैं — 5-Way (5 खिलाड़ी) और 4-Way (4 खिलाड़ी, जिसके भीतर 2-Way 1v1 विकल्प भी है)। हमारा सिद्धांत एक है: DON'T LET THE WINNER WIN THE MATCH — जीतने वाले को मैच मत जीतने दो!",
    part1Body4: "जब कोई लगभग ~75%–80% प्रगति के करीब पहुंचता है, तो बाकी सभी प्रतिद्वंद्वी अस्थायी दबाव बनाकर एकजुट हो जाते हैं और आगे निकलने वाले लीडर को खींचकर वापस बेस पर फेंक देते हैं।",
    part2Title: "भाग II: पुराने खेल क्यों उबाऊ हैं और लूडो डीथ्रोन्ड का T20 रोमांच",
    part2Subtitle: "दो पासे, Gul or Pass? और Auto-Play टाइमर का तीव्र मुकाबला",
    part2Body1: "पारंपरिक लूडो विक्टोरिया युग से नहीं बदला। एक पासा, एक चाल, और लंबा इंतजार। कोई आगे निकल गया तो खेल खत्म। यह कोई मुकाबला नहीं, एक स्क्रीनसेवर है।",
    part2Body2: "लूडो डीथ्रोन्ड 5-Way व 4-Way (2-Way विकल्प सहित) में Start और Star सुरक्षित खाने, Equal-or-Greater स्टैक शील्ड, अनिवार्य कैप्चर और 60/90/120s/Off Auto-Play टाइमर हर मोड़ को T20 युद्ध बना देते हैं।",
    part3Title: "भाग III: खेल का परिचय, उद्देश्य और 12 आधिकारिक नियम",
    coreAimTitle: "मूल उद्देश्य",
    coreAimText: "5-Way और 4-Way (2-Way विकल्प सहित) में अपनी सभी 4 गोटियों को रंगीन होम पाथ (या सेंटर होम) पर पहुंचाना—और विजेता के समाप्त करने से पहले लीडर को रोकना, क्योंकि पहला खिलाड़ी जीतते ही मैच तुरंत खत्म हो जाता है।",
    tenRulesTitle: "लूडो डीथ्रोन्ड 5 वे और 4 वे के 12 नियम",
    rules: [
      { num: 1, title: "5-Way, 4-Way और 2-Way क्षेत्र (लक्ष्य)", desc: "दो खेल: 5-Way (नीला→नारंगी→हरा→लाल→पीला, 70 स्टेप्स) और 4-Way (लाल→हरा→पीला→नीला, 57 स्टेप्स; जिसमें 2-Way हरा बनाम नीला शामिल है)। 4 गोटियां रंगीन होम पाथ पर पहुंचाने वाला तुरंत जीतता है।" },
      { num: 2, title: "दो पासे, डबल-टैप स्प्रिंट और 3-केस गार्ड", desc: "हर बारी 2 पासे! अलग चाल चलें या दोनों पासे शेष होने पर सक्रिय गोटी पर डबल-टैप से संयुक्त स्प्रिंट चलें। 3-केस फुल-रोल गार्ड: दूसरी गोटी न चल पाने की स्थिति (लोन रनर, 3 अंदर होने पर चौथी बाहरी गोटी, या डेड डाई) में एक पासे से होम प्रवेश/जीत वर्जित है।" },
      { num: 3, title: "छक्का, स्टार्ट स्क्वेयर और असीमित डबल्स", desc: "एक 6 गोटी को सुरक्षित स्टार्ट खाने पर लाता है (अतिरिक्त बारी नहीं)। डबल 6 (6+6) असीमित अतिरिक्त बारी देता है—3 छक्कों की कोई जब्ती नहीं।" },
      { num: 4, title: "कैप्चर, रीरोल और 1x लोकल शील्ड", desc: "असुरक्षित खाने पर myCount >= otherCount होने पर दुश्मन की गोटियां बेस जाती हैं और 1 रीरोल मिलता है। लोकल / VS AI में हमले पर खिलाड़ी मैच में 1 बार Ad देखकर अपनी गोटी बचा सकता है।" },
      { num: 5, title: "सुरक्षित स्थान (स्टार्ट और स्टार)", desc: "स्टार्ट स्क्वेयर और स्टार स्क्वेयर सभी खिलाड़ियों के लिए सुरक्षित हैं, साथ ही आपका रंगीन होम पाथ, सेंटर होम और बेस।" },
      { num: 6, title: "स्टैक शील्ड (2–4 गोटियां)", desc: "असुरक्षित खाने पर 2+ समान रंग की गोटियां ढाल बनाती हैं; इन्हें काटने के लिए बराबर या अधिक गोटियां चाहिए। 1 गोटी चलाने पर साथी वहीं रहते हैं।" },
      { num: 7, title: "अनिवार्य कैप्चर (5-Way नियम) और मैच 4+ सेव", desc: "5-Way नियम: यदि 2 लगातार सिंगल-डाई कैप्चर संभव हों तो दोनों 2 अनिवार्य हैं (भले पेयर/टोटल विकल्प हो); अन्यथा 1। पहले पासे के बाद खुले नए कैप्चर भी अनिवार्य हैं। चूकने पर गोटी वापस बेस जाती है—भले होम पाथ में छुपे! मैच 1–3 में चेतावनी और मैच 4+ में 2x Ad पेनल्टी सेव मिलते हैं।" },
      { num: 8, title: "सेंटर होम (\"Gul or Pass?\")", desc: "सटीक संख्या और फुल-रोल गार्ड के साथ सेंटर होम (56/69) पहुंचने पर 1 सक्रिय गोटी होने पर GUL (प्रवेश + बोनस बारी) या PASS (होम पाथ पर सुरक्षित रुकें) चुनें।" },
      { num: 9, title: "लकी 7 नियम (खाली ओपन ट्रैक + बेस गोटी)", desc: "तभी सक्रिय होता है जब ओपन ट्रैक पर 0 गोटियां हों और बेस में कम से कम 1 गोटी शेष हो। 1+6, 2+5, 3+4 तुरंत 6+6 + अतिरिक्त बारी बन जाता है!" },
      { num: 10, title: "लकी विश (4-रोल कूलडाउन + Ad)", desc: "वैकल्पिक पेयर (6+6 छोड़कर): सेट या बदलने पर 4 सामान्य रोल का कूलडाउन चलता है, फिर गोल्डन स्टार दबाकर छोटे Ad से मैच में 1 बार वही अंक मिलते हैं।" },
      { num: 11, title: "वैकल्पिक टर्न टाइमर (Auto-Play)", desc: "होस्ट 60, 90, 120 सेकंड या ऑफ चुनता है। समय 0 होने पर गेम स्वतः कानूनी चाल चलता है (और Gul or Pass को auto-PASS करता है)।" },
      { num: 12, title: "बलिदान, अस्थायी गठबंधन और T20 अंत", desc: "स्थायी टीम नहीं होती, पर ~75%–80% पर लीडर को रोकने हेतु खिलाड़ी (और AI) अस्थायी दबाव बनाते हैं। पहला विजेता मिलते ही मैच समाप्त होकर प्रगति % से रैंकिंग होती है।" }
    ],
    part5Title: "भाग IV: अक्सर पूछे जाने वाले सवाल (FAQs)",
    faqs: [
      { q: "'विजेता को मत जीतने दो' का क्या अर्थ है?", a: "जब कोई आगे निकलता है, तो सभी मिलकर उसे रोकने का प्रयास करते हैं ताकि कोई आसानी से न जीत सके और अंत तक रोमांच बना रहे।" },
      { q: "क्या 2 पासों से खेल बहुत जल्दी खत्म हो जाता है?", a: "नहीं! 5-Way में 64 बाहरी खाने (0–63) + 5 होम + 1 सेंटर = 70 कुल स्टेप्स हैं, और 4-Way (2-Way सहित) में 52-खानों के रिंग पर 0–50 ओपन + 5 होम + 1 सेंटर = 57 कुल स्टेप्स हैं।" },
      { q: "वॉयस रूम, प्राइवेट व्हिस्पर और ऑडियो सिंथ में क्या सुविधाएं हैं?", a: "5-Way और 4-Way दोनों में अब एक जैसे 10 BGM MP3 ट्रैक + लोकल गाना अपलोड, 20 पशु/मानव WebAudio सिंथ और 20 भाषाओं की चैट व AI स्पीच हैं; साथ ही 5-Way में लाइव WebRTC कॉल और 4-Way में 6.5s WAV वॉयस नोट्स व Hidden/Transparent प्राइवेट व्हिस्पर्स शामिल हैं।" },
      { q: "क्या मिस्ड कैप्चर सजा नए खिलाड़ियों के लिए कठिन है?", a: "पहले 3 मैचों में कैप्चर चेतावनी आपको सचेत करती है (सेटिंग्स में बदल सकते हैं), जिससे आप जल्दी रणनीतिक अनुशासन सीख जाते हैं।" },
      { q: "लकी 7 बोनस कब काम करता है?", a: "जब ओपन ट्रैक पर आपकी 0 गोटियां हों और बेस में कम से कम 1 गोटी मौजूद हो, तभी कुल 7 (1+6, 2+5, 3+4) 6+6 और अतिरिक्त बारी में बदलता है।" },
      { q: "AI विजेता को कैसे पहचानता है?", a: "AI प्रगति % और होम पाथ के करीब पहुंचने (~75%–80%) वाले लीडर को ट्रैक कर अस्थायी दबाव और बलिदान चालें चलता है।" }
    ],
    tableHeaders: { feature: "विशेषता", classic: "पारंपरिक लूडो", dethroned: "लूडो डीथ्रोन्ड 5-Way व 4-Way (2-Way)", commentary: "दार्शनिक टिप्पणी" },
    tableRows: [
      { feature: "खेल व खिलाड़ी", classic: "केवल 4 खिलाड़ी", dethroned: "5-Way (5P) व 4-Way (4P + 2-Way विकल्प)", commentary: "1v1 द्वंद्व से लेकर 5-तरफा महायुद्ध तक।" },
      { feature: "पासे (Dice)", classic: "1 पासा", dethroned: "2 पासे + लोन टोकन सम नियम", commentary: "दो पासों की आज़ादी और सटीक कुल-योग प्रवेश।" },
      { feature: "तीन छक्कों की सजा", classic: "बारी जब्त", dethroned: "डबल 6 पर कोई रोक नहीं", commentary: "गति को दंडित करने वाला पुराना नियम समाप्त।" },
      { feature: "सुरक्षित खाने व स्टैक", classic: "केवल स्टार", dethroned: "स्टार्ट + स्टार सुरक्षित; स्टैक (myCount >= otherCount)", commentary: "बराबर या अधिक संख्या से ही स्टैक टूटता है।" },
      { feature: "लकी 7", classic: "शून्य", dethroned: "7 = 6+6 + अतिरिक्त बारी (0 ओपन व ≥1 बेस)", commentary: "बेस में फंसी गोटियों के लिए सटीक वापसी।" },
      { feature: "मिस्ड कैप्चर", classic: "कोई सजा नहीं", dethroned: "सख्त पेनल्टी (होम-पाथ डॉज सहित) + चेतावनी", commentary: "युद्ध में दया की छूट नहीं।" },
      { feature: "सेंटर व टाइमर", classic: "सुस्त चाल", dethroned: "Gul or Pass? + 60/90/120s/Off Auto-Play", commentary: "तेज निर्णय और बिना रुकावट गेमप्ले।" }
    ],
    dispatch: {
      badge: "निर्माता का पत्र • डिस्पैच #01",
      title: "मैंने लूडो डीथ्रोन्ड क्यों बनाया: आगे भागते विजेता को रोकने के लिए",
      teaser: "\"जीतने वाले को मैच मत जीतने दो\" — छक्के का बोरिंग इंतज़ार छोड़कर दो पासों, असली टकराव और वॉयस रूम का रोमांच।",
      greeting: "साथियों,",
      body1: "मैंने लूडो डीथ्रोन्ड इसलिए नहीं बनाया कि दुनिया को एक और साधारण लूडो ऐप मिल जाए। मैंने इसे इसलिए बनाया क्योंकि पुराने लूडो में खेल की जान धीरे-धीरे खत्म होती दिख रही थी।",
      body2: "हम सबने ऐसे मैच खेले हैं—आप अपनी बारी का इंतज़ार करते हुए एक छक्के की दुआ मांगते रहते हैं, और एक लकी खिलाड़ी चुपचाप आगे निकलकर जीत जाता है। जब कोई इतना आगे बढ़ जाए कि कोई उसे छू भी न सके, तो वह खेल नहीं रहता, बस समय काटना बन जाता है।",
      body3: "सआदत हसन मंटो ने इंसानी फितरत को बिना किसी बनावट के लिखा था, और लूडो की बिसात पर वह सच तुरंत दिख जाता है। जब बाज़ी इज़्ज़त की हो तो औपचारिकता गायब हो जाती है, और दिल में बस एक ही सच्चा विचार आता है:",
      quote: "\"जीतने वाले को मैच मत जीतने दो।\"",
      quoteSub: "जो सबसे आगे भागे, उसे आसानी से ट्रॉफी मत ले जाने दो।",
      body4: "इसी एहसास पर हमने पूरा बोर्ड फिर से रचा। 5-Way और 4-Way (2-Way 1v1 सहित) दोनों में हर चाल पर दो पासे चलते हैं। चालें बांटो, स्टैक शील्ड बनाओ, अनिवार्य कैप्चर खेलो, Lucky 7 से वापसी करो, सेंटर में \"Gul or Pass?\" चुनो और वॉयस रूम व प्राइवेट व्हिस्पर में दोस्तों के साथ असली मज़ा लो।",
      signoff: "दिल खोलकर खेलिए, लीडर पर नज़र रखिए और किसी को आसानी से ताज मत पहनने दीजिए। बोर्ड पर मिलते हैं — शहबाज़ यावर खान"
    }
  },

  // Arabic
  ar: {
    part1Title: "الجزء الأول: ليست خرافة، بل غريزة بشرية خالصة: \"لا تدع الفائز يفوز بالمباراة\"",
    part1Subtitle: "مقارنة فلسفية جريئة والقواعد الـ 12 الكاملة للعبتي لودو ديثروند (5-Way و 4-Way مع خيار 2-Way)",
    part1Body1: "يقولون إن اللودو مجرد لعبة أطفال؛ قطع ملونة ولوح كرتوني ونرد صغير بستة أوجه. أقول إن هذا كذب صريح. أنت لم تفهم الطبيعة البشرية قط حتى ترى المرء على رقعة النرد وهو يسقط أقرب أصدقائه عن العرش.",
    part1Body2: "اللودو التقليدي مجرد تخدير بطيء؛ أربعة مساكين ينتظرون رحمة نرد واحد، وإذا رميت 3 ستات متتالية تُسلب منك دورك! هذه ليست بطولة، بل استسلام للأقدار.",
    part1Body3: "أما لودو ديثروند؟ فهي تضم لعبتين حماسيتين: ساحة 5-Way (5 لاعبين) وساحة 4-Way (4 لاعبين مع خيار 2-Way المدمج داخل 4-Way). القانون الأسمى هنا واحد: DON'T LET THE WINNER WIN THE MATCH — لا تدع الفائز يفوز!",
    part1Body4: "عندما يقترب أحد اللاعبين من ~75%–80% من التقدم مع قطعتين أو أكثر متقدمتين، يتعاون المتأخرون مؤقتاً للضغط على المتصدر وإعادته إلى القاعدة.",
    part2Title: "الجزء الثاني: لماذا تصيبك الألعاب الأخرى بالملل وكيف يقلب لودو ديثروند الطاولة",
    part2Subtitle: "دراما تكتيكية بنردين، وخيار Gul or Pass?، ومؤقت Auto-Play",
    part2Body1: "نرد واحد وحركات بطيئة تجعل اللودو التقليدي كشاشة توقف تفاعلية، بينما ينفرد المتصدر بالفوز دون مقاومة.",
    part2Body2: "في لودو ديثروند، تجمع اللعبتان بين أمان مربعات البداية والنجوم، ودروع التكديس (myCount >= otherCount)، وقانون القطعة الوحيدة، ومؤقتات اختيارية (60/90/120 ثانية أو إيقاف) مع التشغيل التلقائي Auto-Play.",
    part3Title: "الجزء الثالث: قواعد اللعبة الكاملة والـ 12 مبدأً رسمياً",
    coreAimTitle: "الهدف والجوهر",
    coreAimText: "في لعبتي 5-Way و 4-Way (مع خيار 2-Way)، هدفك إدخال جميع القطع الأربع إلى مسارك الملون (أو المركز)، مع مبدأ لا هوادة فيه: أوقف المتصدر قبل إغلاق المباراة لأنها تنتهي لحظة فوز أول لاعب.",
    tenRulesTitle: "القواعد الـ 12 الرسمية",
    rules: [
      { num: 1, title: "ساحات 5-Way و 4-Way وخيار 2-Way", desc: "لعبتان متكاملتان: 5-Way (أزرق←برتقالي←أخضر←أحمر←أصفر، 70 خطوة) و4-Way (أحمر←أخضر←أصفر←أزرق، 57 خطوة مع خيار 2-Way بين الأخضر والأزرق). أول من يوصل قطعه الأربع لمساره الملون يفوز فوراً." },
      { num: 2, title: "النردان، النقر المزدوج وحماية المجموع", desc: "نردان كل دور! حرّك قطعتين أو انقر نقراً مزدوجاً على قطعة نشطة (مع بقاء النردين) للانطلاق بالمجموع. يُمنع دخول المسار الملون أو الفوز بنرد واحد وترك الآخر غير مستخدم في 3 حالات: القطعة الوحيدة، القطعة الرابعة الأخيرة (مع وجود 3 بالداخل)، أو نرد متبقٍ معطل." },
      { num: 3, title: "الستات ومربع البداية وزخم 6+6", desc: "الستة الواحدة تُخرج قطعة واحدة لمربع البداية الآمن دون دور إضافي. أما 6+6 فتمنح دوراً إضافياً بلا حد للثلاث ستات." },
      { num: 4, title: "الأسر، إعادة الرمي ودرع 1x المحلي", desc: "على المربع غير الآمن، يأسر المهاجم كل قطع الخصم إذا حقق (myCount >= otherCount) وينال إعادة رمي. في اللعب المحلي / ضد AI فقط، يُمنح اللاعب إعلان درع واحد في المباراة لحماية قطعته." },
      { num: 5, title: "المربعات الآمنة (البداية والنجوم)", desc: "مربعات البداية ومربعات النجوم آمنة للجميع، إضافة إلى المسار الملون والمركز والقاعدة." },
      { num: 6, title: "دروع التكديس (2–4 قطع)", desc: "قطعتان أو أكثر من نفس اللون تشكّل درعاً لا يُكسر إلا بعدد مساوٍ أو أكبر. تحريك قطعة يترك شريكتها في مكانها." },
      { num: 7, title: "الأسر الإجباري (قانون 5-Way) وحماية المباراة 4+", desc: "بموجب قانون 5-Way: إذا أمكن أسران متتاليان بنرد واحد لكلٍ منهما، فكلاهما إلزامي حتى مع وجود خيار زوجي أو مجموع؛ وإلا فواحد. كما يصبح الأسر الجديد بعد النرد الأول إلزامياً فوراً! تحذير لأول 3 مباريات، ومن المباراة 4+ يتوفر إعلانان للإنقاذ في المباراة." },
      { num: 8, title: "المركز (\"Gul or Pass?\")", desc: "يتطلب رقمًا دقيقًا (56/69) مع احترام حماية المجموع للقطعة الرابعة. عند وصول قطعة وحيدة بكامل الرمية تخيّر: GUL (دخول + دور إضافي) أو PASS (البقاء بأمان)." },
      { num: 9, title: "السبعة المحظوظة (Lucky 7)", desc: "تعمل فقط عند وجود 0 قطع في المسار المفتوح وقطعة واحدة على الأقل في القاعدة: أي مجموع 7 يتحول فوراً إلى 6+6 + دور إضافي!" },
      { num: 10, title: "الأمنية المحظوظة (4 لفات انتظار + إعلان)", desc: "خيار اختياري (عدا 6+6): ضبطها أو تغييرها يبدأ عدّاً تنازلياً لـ 4 رميات عادية قبل فتح النجمة الذهبية ✨ عبر إعلان قصير مرة واحدة بالمباراة." },
      { num: 11, title: "المؤقت الاختياري (Auto-Play)", desc: "يختار المضيف 60 أو 90 أو 120 ثانية أو إيقاف. عند الصفر ينفذ النظام اللعب التلقائي ويمرر أي نافذة Gul or Pass تلقائياً كـ PASS." },
      { num: 12, title: "التضحية والتحالف المؤقت والنهاية الفورية", desc: "لا توجد فرق دائمة، لكن عند ~75%–80% يتعاون المتأخرون والذكاء الاصطناعي بالضغط والتضحية المحسوبة. تنتهي المباراة فوراً عند أول فائز." }
    ],
    part5Title: "الجزء الرابع: الأسئلة الشائعة وإجاباتها",
    faqs: [
      { q: "لماذا شعار 'لا تدع الفائز يفوز'؟", a: "لأنه يحول التنافس البشري إلى قانون عادل يدفع الجميع للتصدي للمتصدر حتى اللحظة الأخيرة." },
      { q: "هل تنتهي المباراة بسرعة مع نردين؟", a: "كلا، ففي 5-Way يوجد 64 مربعاً خارجياً (0–63) + 5 مسار ملون + 1 مركز = 70 خطوة، وفي 4-Way (مع خيار 2-Way) حلقة 52 مربعاً (0–50 + 5 + 1 = 57 خطوة)." },
      { q: "ما ميزات الغرف الصوتية والهمس الخاص والموسيقى؟", a: "تشترك 5-Way و4-Way الآن في نفس الـ 10 مسارات MP3 + رفع ملف شخصي ومُركِّب WebAudio لـ 20 صوتاً ودردشة بـ 20 لغة؛ مع مكالمات WebRTC الحية في 5-Way وملاحظات WAV (6.5 ثوانٍ) والهمس الخاص (Hidden أو Transparent) في 4-Way." },
      { q: "أليست عقوبة تفويت الأسر قاسية للمبتدئين؟", a: "يظهر تحذير الأسر تلقائياً في أول 3 مباريات لحمايتك وتدريبك على الانتباه التكتيكي." },
      { q: "متى تتفعل مكافأة السبعة المحظوظة (Lucky 7)؟", a: "فقط إذا كان لديك 0 قطع في المسار المفتوح وقطعة واحدة على الأقل ما زالت في القاعدة؛ عندها يتحول مجموع 7 إلى 6+6 ودور إضافي." },
      { q: "كيف يحدد الذكاء الاصطناعي المتصدر ويهاجمه؟", a: "يتعقب نسبة التقدم ويصعد التحالف المؤقت والهجمات فور اقتراب أي متنافس من ~75%–80%." }
    ],
    tableHeaders: { feature: "الميزة", classic: "اللودو التقليدي", dethroned: "لودو ديثروند 5-Way و 4-Way (2-Way)", commentary: "التعليق الفلسفي" },
    tableRows: [
      { feature: "الألعاب واللاعبون", classic: "4 لاعبين فقط", dethroned: "5-Way (5) و 4-Way (4 + خيار 2-Way)", commentary: "تنوع تكتيكي من المواجهة الثنائية حتى معركة الخمسة." },
      { feature: "محرك النرد", classic: "نرد واحد عاجز", dethroned: "نردان + قانون القطعة الوحيدة", commentary: "حرية التوزيع والجمع الدقيق عند دخول البيت." },
      { feature: "عقوبة 3 ستات", classic: "إلغاء الدور", dethroned: "بلا حد لـ 6+6 (6 منفردة تخرج قطعة)", commentary: "حفاظ كامل على الزخم العادل." },
      { feature: "الأمان والتكديس", classic: "نجوم محدودة", dethroned: "البداية والنجوم آمنة؛ دروع (myCount >= otherCount)", commentary: "التكافؤ أو التفوق العددي شرط كسر الدرع." },
      { feature: "الرقم 7", classic: "غير موجود", dethroned: "مجموع 7 = 6+6 + دور (0 مفتوح و≥1 قاعدة)", commentary: "طوق نجاة منضبط للقطع العالقة في القاعدة." },
      { feature: "تفويت الأسر", classic: "بلا عقوبة", dethroned: "عقوبة صارمة (حتى مع دخول المسار الملون)", commentary: "لا تهاون في ساحة المعركة." },
      { feature: "المركز والمؤقت", classic: "دخول مباشر؛ انتظار ممل", dethroned: "خيار Gul or Pass? + مؤقت Auto-Play", commentary: "قرار حاسم وسرعة إيقاع دون توقف." }
    ],
    dispatch: {
      badge: "رسالة المطور • بيان #01",
      title: "لماذا صنعتُ لودو ديثروند: لوقف المتصدر الهارب",
      teaser: "«لا تدع الفائز يفوز بالمباراة» — لماذا صار انتظار الستة مملاً، وكيف أعاد النردان والتحالفات والصوت الحي الحماس إلى الطاولة.",
      greeting: "أصدقائي،",
      body1: "لم أصنع لودو ديثروند ليُضاف مجرد تطبيق نرد عادي آخر إلى المتاجر؛ صنعتها لأنني سئمت من الطريقة التي تقتل بها ألعاب اللودو القديمة متعة الجلسة.",
      body2: "كلنا عشنا تلك المباريات المملة: تجلس منتظراً دورك، تتمنى رقماً ستة من الشاشة، بينما ينطلق لاعب محظوظ للأمام ويكمل طريقه دون أن يوقفه أحد. حين يبتعد المتصدر بلا منافس، لا تعود لعبة حقيقية بل مجرد انتظار بارد.",
      body3: "كتب سعادت حسن منتو بصدقٍ جارح عن غرائز البشر، وحول رقعة اللودو تنكشف هذه الحقيقة بسرعة؛ فحين تكون الكرامة على المحك تختفي المجاملات، ويدور في رأس كل لاعب شعور واحد صادق:",
      quote: "«لا تدع الفائز يفوز بالمباراة.»",
      quoteSub: "لا تترك المتصدر يعبر خط النهاية بسهولة.",
      body4: "لذلك أعدنا بناء اللعبة حول هذا الإحساس نفسه. في كل من 5-Way و4-Way (مع خيار 2-Way)، نرمي نردين في كل دور: تقسم الحركات، تبني دروعاً، تُجبر على الأسر، تنقذ قطعك بـ Lucky 7، وتختار في المركز بين Gul or Pass? وسط ضحكات الغرف الصوتية والهمس الخاص.",
      signoff: "ارمِ بقوة، راقب المتصدر، ولا تمنح أحداً التاج مجاناً. نلتقي على الرقعة — شهباز ياور خان"
    }
  },

  // Spanish
  es: {
    part1Title: "Parte I: No es ficción, es instinto humano: \"No dejes que el ganador gane la partida\"",
    part1Subtitle: "Crítica comparativa, filosofía y los 12 decretos canónicos de Ludo Dethroned (Ludo y Parchís con dos dados, 5-Way y 4-Way)",
    part1Body1: "Dicen que el ludo es solo un juego de niños. Es una mentira total. No conoces al ser humano hasta que lo ves destronar alegremente a su propio hermano en el tablero.",
    part1Body2: "El ludo tradicional es un espectáculo opiáceo: cuatro esquinas, un solo dado rogando por un seis, y la ridícula anulación al sacar tres seis seguidos. Era el lamento de la impotencia humana.",
    part1Body3: "Ludo Dethroned lleva la emoción del Parchís con dos dados a dos intensos juegos 3D: 5-Way (5 jugadores) y 4-Way (4 jugadores, con opción 2-Way 1v1 integrada). Nuestra ley suprema: ¡NO DEJES QUE EL GANADOR GANE LA PARTIDA!",
    part1Body4: "Cuando alguien alcanza ~75%–80% de progreso con 2+ fichas avanzando, los rezagados coordinan presión temporal y sacrificios tácticos para derribar al líder y devolverlo a la base.",
    part2Title: "Parte II: Por qué los juegos móviles aburren y cómo Ludo Dethroned revoluciona el género",
    part2Subtitle: "Dos dados, Gul or Pass? y temporizador opcional con Auto-Play",
    part2Body1: "El ludo tradicional no ha cambiado desde la Reina Victoria. Es un salvapantallas interactivo con turnos lentos y tediosos.",
    part2Body2: "Con casillas seguras de Salida y Estrella, escudos apilables (myCount >= otherCount), regla de Ficha Única, capturas obligatorias y ritmo T20 inmediato, cada turno exige máxima precisión.",
    part3Title: "Parte III: Arquitectura del juego y los 12 decretos inviolables",
    coreAimTitle: "Propósito central",
    coreAimText: "En 5-Way y 4-Way (con opción 2-Way), lleva las 4 fichas a tu camino de color (o al centro), pero bajo nuestra ley de hierro: ¡impide que el puntero cierre la partida antes de tiempo!",
    tenRulesTitle: "Los 12 Decretos Sagrados",
    rules: [
      { num: 1, title: "Arenas 5-Way, 4-Way y Opción 2-Way", desc: "Dos juegos: 5-Way (Azul→Naranja→Verde→Rojo→Amarillo, 70 pasos) y 4-Way (Rojo→Verde→Amarillo→Azul, 57 pasos—con opción 2-Way Verde vs Azul). Gana al instante quien coloque primero sus 4 fichas en su camino de color." },
      { num: 2, title: "Dos Dados, Doble Toque y Guardia de 3 Casos", desc: "Reparte dos dados o haz doble toque en una ficha activa en pista (con ambos dados libres) para avanzar la suma combinada (<= 56/69). Un solo dado NO puede entrar al camino de color ni ganar dejando el otro sin usar en 3 casos: Ficha Única, 4.ª ficha exterior final (con 3 dentro), o dado restante muerto." },
      { num: 3, title: "Seises, Salida Segura y Dobles Ilimitados", desc: "Un 6 saca 1 ficha a tu Salida segura sin turno extra. Doble 6 (6+6) otorga turno extra ilimitado sin límite de 3 seises." },
      { num: 4, title: "Captura, Nuevo Tiro y Escudo 1x Local", desc: "En casillas abiertas no seguras capturas si myCount >= otherCount y ganas 1 tiro extra. En modo Local / vs IA (desactivado online), el jugador atacado tiene 1 anuncio por partida para proteger su ficha." },
      { num: 5, title: "Casillas Seguras (Salida y Estrella)", desc: "Tanto las casillas de Salida como las Estrellas son seguras para todos, junto con tu camino de color, centro y base." },
      { num: 6, title: "Escudos de Pila (2–4 fichas)", desc: "2+ fichas aliadas en casilla abierta forman escudo; solo caen si el atacante junta >= cantidad. Mover 1 ficha deja quietas a sus compañeras." },
      { num: 7, title: "Captura Obligatoria (Regla 5-Way) y Salvamento", desc: "Según la regla 5-Way, si hay 2 capturas seguidas de dado simple, AMBAS son obligatorias aunque exista opción doble/total; si no, basta 1 (incluyendo capturas desbloqueadas tras el primer dado). Evitarla —incluso entrando al hogar— devuelve la ficha a base. Aviso en partidas 1–3 y 2 anuncios de salvamento desde la partida 4." },
      { num: 8, title: "Centro del Tablero (\"Gul or Pass?\")", desc: "Requiere tirada exacta (56/69) respetando la guardia de 4.ª ficha. Con 1 ficha activa en tirada completa eliges GUL (+Turno Extra) o PASS (quedarte seguro)." },
      { num: 9, title: "Bono Lucky 7 (Pista vacía + ficha en base)", desc: "Se activa SOLO con 0 fichas en pista abierta y ≥1 ficha en base. Cualquier suma 7 (1+6, 2+5, 3+4) pasa a 6+6 + Turno Extra." },
      { num: 10, title: "Deseo de la Suerte (4 Tiradas + Anuncio)", desc: "Opcional (salvo 6+6): fijarlo o cambiarlo inicia 4 tiradas normales de espera; luego un anuncio corto en la Estrella Dorada ✨ activa esos números 1 vez por partida." },
      { num: 11, title: "Temporizador Opcional (Auto-Play)", desc: "El anfitrión elige 60s, 90s, 120s u Off. Al llegar a 0, el sistema ejecuta Auto-Play automáticamente (y marca PASS en 'Gul or Pass?')." },
      { num: 12, title: "Sacrificio, Alianza y Fin T20 Instantáneo", desc: "Sin equipos fijos: cerca del ~75%–80%, los rezagados y la IA presionan y sacrifican fichas para cazar al líder. Al ganar un jugador, termina la partida al instante." }
    ],
    part5Title: "Parte IV: Preguntas frecuentes (FAQs)",
    faqs: [
      { q: "¿Por qué 'No dejes que el ganador gane'?", a: "Porque transforma la rivalidad natural en estrategia pura: impedir que el líder cierre un partido T20 sin oposición." },
      { q: "¿La partida termina muy rápido con dos dados?", a: "No: 5-Way tiene 64 casillas externas (0–63) + 5 hogar + 1 centro = 70 pasos, mientras que 4-Way / 2-Way usa un anillo de 52 casillas (0–50 abiertos + 5 hogar + 1 centro = 57 pasos)." },
      { q: "¿Cómo funcionan salas de voz, susurros privados y sintetizador?", a: "Tanto 5-Way como 4-Way comparten ahora las mismas 10 pistas MP3 + subida local, síntesis WebAudio de 20 personajes/animales y chat en 20 idiomas; además 5-Way ofrece WebRTC en vivo y 4-Way incluye notas WAV (6,5s) y susurros privados (Hidden o Transparent)." },
      { q: "¿Es justa la penalización de captura perdida?", a: "Sí, e incluye una advertencia automática durante tus primeras 3 partidas para ayudarte a dominar las reglas." },
      { q: "¿Cuándo funciona Lucky 7?", a: "Únicamente cuando tienes 0 fichas en pista abierta y al menos 1 ficha en la base; entonces sumar 7 se convierte en 6+6 + turno extra." },
      { q: "¿Cómo rastrea la IA al líder?", a: "Supervisa el progreso y, al rondar el ~75%–80%, coordina presión temporal y capturas tácticas para frenar al puntero." }
    ],
    tableHeaders: { feature: "Característica", classic: "Ludo Convencional", dethroned: "Ludo Dethroned 5-Way & 4-Way (2-Way)", commentary: "Crítica Filosófica" },
    tableRows: [
      { feature: "Juegos y Jugadores", classic: "Solo 4 jugadores", dethroned: "5-Way (5J) y 4-Way (4J + opción 2-Way)", commentary: "Duelos 1v1 o batallas de 5 frentes bajo las mismas reglas." },
      { feature: "Dados", classic: "1 dado", dethroned: "2 dados + Regla de Ficha Única", commentary: "Voluntad táctica para dividir o exigir suma exacta al hogar." },
      { feature: "Límite de 3 seis", classic: "Turno cancelado", dethroned: "Doble 6 sin límite", commentary: "Cero frenos artificiales al impulso." },
      { feature: "Seguridad y Pilas", classic: "Solo estrellas", dethroned: "Salida + Estrella seguras; Pilas (myCount >= otherCount)", commentary: "Escudos numéricos reales que exigen igualar o superar fuerzas." },
      { feature: "El 7 mágico", classic: "Inexistente", dethroned: "Suma 7 = 6+6 + Turno Extra (0 pista y ≥1 base)", commentary: "Rescate equilibrado para fichas bloqueadas en base." },
      { feature: "Captura perdida", classic: "Sin penalización", dethroned: "Penalización estricta (incluso al camino de color)", commentary: "Cero piedad si evades el combate." },
      { feature: "Centro y Reloj", classic: "Espera pasiva", dethroned: "Gul or Pass? + Auto-Play 60/90/120s/Off", commentary: "Decisiones finales y partidas sin pausas muertas." }
    ],
    dispatch: {
      badge: "Carta del Creador • Despacho #01",
      title: "Por qué creé Ludo Dethroned: frenar al que ya se sentía campeón",
      teaser: "\"No dejes que el ganador gane la partida\" — Cómo cambiamos la espera aburrida de un seis por dos dados, alianzas reales y salas de voz.",
      greeting: "Amigos,",
      body1: "No hice Ludo Dethroned porque faltara otra app sencilla de dados. La hice porque me cansé de ver cómo el Ludo de siempre apagaba la emoción de la mesa.",
      body2: "Todos hemos pasado por esas partidas: esperas eternamente tu turno rogando por un seis mientras alguien con suerte se escapa sin que nadie pueda tocarlo. Cuando el puntero camina solo hacia la meta, deja de ser un juego y se vuelve puro aburrimiento.",
      body3: "Saadat Hasan Manto escribía sin filtros sobre la naturaleza humana, y frente a un tablero eso sale a flote al instante: cuando el orgullo está en juego se acaban las cortesías y todos piensan lo mismo en silencio:",
      quote: "\"No dejes que el ganador gane la partida.\"",
      quoteSub: "Que nadie se lleve la corona caminando tranquilo.",
      body4: "Así reconstruimos el tablero: tanto 5-Way como 4-Way (con su modo 2-Way 1v1 dentro) usan dos dados en cada turno. Divides jugadas, armas escudos, peleas cada captura obligatoria, remontas con Lucky 7, arriesgas en \"Gul or Pass?\" y te ríes con tus amigos en Salas de Voz y Susurros Privados.",
      signoff: "Tira con carácter, vigila al líder y no regales ni una corona. Nos vemos en el tablero — Shahbaz Yawer Khan"
    }
  },

  ...EXTRA_ESSAY_TRANSLATIONS
};
