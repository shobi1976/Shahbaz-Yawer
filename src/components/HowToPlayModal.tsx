import React, { useState, useEffect } from 'react';
import {
  X, ChevronLeft, ChevronRight, Sparkles, BookOpen
} from 'lucide-react';
import { sound } from '../utils/audio';

export interface TutorialSlideItem {
  id: number;
  section: 'walkthrough' | 'rules';
  guideNumber?: number;
  stepNumber?: number;
  icon: string;
  title: string;
  desc: string;
  bullets?: string[];
  urduDesc: string;
  urduBullets?: string[];
  badge: string;
  color: string;
}

// Unified 18-Card Interactive Deck (5 Walkthrough Steps + 13 Play Guides)
// Synced with 4-way-f (18-card deck, Double-Tap Sprint & Lucky Wish 4-roll cooldown) and LUDO-EMPEROR (5-Way sequential capture quota; in-game 5-Way uses a 17-card deck ending Step 5 on Sacrifice & Alliance)
export const WALKTHROUGH_SLIDES: TutorialSlideItem[] = [
  {
    id: 1,
    section: 'walkthrough',
    stepNumber: 1,
    icon: '⚡',
    badge: 'STEP 1 OF 5 • QUICK SUMMARY',
    title: 'STEP 1 — The Game in 30 Seconds',
    desc: 'Two games share these core rules: 5-Way (5 players clockwise: Blue→Orange→Green→Red→Yellow) and 4-Way (4 players clockwise: Red→Green→Yellow→Blue, with a 2-Way 1v1 option pitting Green vs Blue), with 4 tokens and 2 dice per player. A single 6 exits base; 6+6 gives unlimited extra turns. Capturing is compulsory (2 required if 2 sequential single-die captures exist, else 1 across single/total/pair). Double-tap any active token with both dice unspent for a Combined Sprint! Start squares, star squares, coloured home paths, and equal/larger stacks are protected. First player to get all 4 tokens onto their coloured home path wins immediately!',
    urduDesc: 'Yeh bunyadi usool dono games par laagu hote hain: 5-Way (5 khilari: Blue→Orange→Green→Red→Yellow) aur 4-Way (Red→Green→Yellow→Blue, jis ke andar 2-Way mein Green vs Blue aamne saamne khelte hain). Har khilari ke 4 tokens aur 2 dice hote hain. 6 se token Start par nikalta hai aur 6+6 par baghair had extra baari milti hai. Capture lazmi hai (agar 2 lagatar single-die captures mumkin hon to 2 zaroori, warna 1). Dono dice baaqi hone par active token par double-tap se Combined Sprint chal sakti hai. Pehle chaaron tokens home path par lane wala foran jeet jata hai!',
    color: '#00f0ff',
  },
  {
    id: 2,
    section: 'walkthrough',
    stepNumber: 2,
    icon: '⚙️',
    badge: 'STEP 2 OF 5 • MATCH PREPARATION',
    title: 'STEP 2 — Before the Match',
    desc: 'Choose 5-Way (5 players) or 4-Way (4 players, or 2-Way 1v1 Green vs Blue inside 4-Way). Optionally choose your Lucky Wish numbers (any pair except 6+6; setting or changing starts a 4-roll cooldown before watching a short Ad unlocks that roll once per match). Room host sets the optional turn timer (60s, 90s, 120s, or Off). In Local/VS Bot matches, players also get a 1x Match Save Token Shield Ad when attacked, plus 2x Match 4+ Penalty Save Ads.',
    urduDesc: 'Match se pehle 5-Way ya 4-Way (ya is ke andar 2-Way Green vs Blue) chunein. Agar chahein to optional Lucky Wish set karein (6+6 ke ilawa koi bhi 2 numbers; set ya change karne par 4 normal rolls ka countdown chalta hai, phir Ad dekh kar match mein aik baar use hota hai). Host turn timer (60s, 90s, 120s, ya Off) set karta hai. Local/VS Bot mein 1x Save Token Shield Ad aur Match 4+ se 2x Penalty Save Ad bhi milta hai.',
    color: '#38bdf8',
  },
  {
    id: 3,
    section: 'walkthrough',
    stepNumber: 3,
    icon: '🔄',
    badge: 'STEP 3 OF 5 • TURN SEQUENCE',
    title: 'STEP 3 — Your Turn, Step by Step',
    desc: 'Follow these 6 steps on every turn:',
    bullets: [
      '1. Roll both dice (or tap Golden Star ✨ after its 4-roll cooldown to watch an Ad and roll your 1x Lucky Wish).',
      '2. Check compulsory captures first—including mid-turn newly unlocked captures after Die 1 moves (if 2 sequential single-die captures exist, both 2 are required; else 1).',
      '3. Split dice across two tokens, OR double-tap an eligible on-path token (with both dice unspent) for a Combined Sprint—or use USE Total for a Lone Runner / Final 4th Outside Runner.',
      '4. Full-Roll Entry & Win Guard: Single-die entry onto your coloured home path, Centre Home (56/69), or winning is blocked whenever the 2nd die stays unspent and unusable (Lone Runner, Final 4th Outside Runner with 3 inside, or Dead Remaining Die).',
      '5. Reaching Centre Home (56 in 4-Way / 69 in 5-Way) with 1 active runner on the full roll opens "Gul or Pass?": GUL (+Bonus Turn) or PASS (stay safe & pass; timer 0 auto-PASSes). 2+ active tokens enter GUL directly.',
      '6. Earn an extra turn on unlimited 6+6, capture, entering Gul, or Lucky 7; otherwise turns pass clockwise.',
    ],
    urduDesc: 'Har baari mein in 6 marahil par amal karein:',
    urduBullets: [
      '1. Dono dice roll karein (ya 4-roll cooldown poora hone ke baad Golden Star ✨ dabakar Ad ke sath Lucky Wish chalayein).',
      '2. Pehle lazmi captures check karein—Die 1 chalne ke baad nayi khulne wali capture bhi lazmi hoti hai (2 lagatar single captures par 2 zaroori, warna 1).',
      '3. Dice alag tokens par chalayein, ya dono dice baaqi hone par on-path token ko double-tap kar ke Combined Sprint chalayein.',
      '4. Full-Roll Guard: Agar 2nd die khali/be-istemal reh rahi ho (Lone Runner, 4th aakhri bahari token jab 3 andar hon, ya Dead Die) to single die se home path/Centre/jeet block hoti hai.',
      '5. Centre Home (56/69) par sirf 1 faal token poore roll par pohnche to "Gul or Pass?" khulta hai (2+ par seedha GUL, timeout par auto-PASS).',
      '6. 6+6, capture, Gul, ya Lucky 7 par extra baari milti hai; warna baari clockwise aage chalti hai.',
    ],
    color: '#a855f7',
  },
  {
    id: 4,
    section: 'walkthrough',
    stepNumber: 4,
    icon: '🎯',
    badge: 'STEP 4 OF 5 • EXAMPLE TURNS',
    title: 'STEP 4 — Four Example Turns',
    desc: 'See how real game situations play out:',
    bullets: [
      'Capture & Reroll (Sequential 2-Capture Priority): If Die 1 captures on an open square and leaves Die 2 able to capture too, BOTH 2 captures are required—otherwise 1 capture suffices.',
      'Full-Roll Entry & Win Guard: With 1 active runner—or 3 tokens already inside/finished and your 4th outside token 6 steps from Gul—rolling 6+4 or 6+2 blocks winning on 6 alone: an inner token must spend the 4 or 2 first (leaving 6 for the win), or the outside token must use the combined sum if it fits within 56/69.',
      'Lucky 7 Bonus: With 0 tokens on the open track and at least 1 token in base, rolling 4 + 3 = 7 converts into 6 + 6 with an extra turn.',
      'Double-Tap Combined Sprint & Exit Base: Even with 2+ tokens out and both dice unspent, double-tapping an on-path runner fires a Combined Sprint; or roll 6+2 to exit base on 6 and advance 2.',
    ],
    urduDesc: 'Dekhein asal match mein chaalein kaise chalti hain:',
    urduBullets: [
      'Sequential Capture & Reroll: Agar Die 1 se kaatne ke baad Die 2 se bhi shikaar mumkin ho to dono 2 captures lazmi hain; warna 1 capture kafi hai.',
      'Full-Roll Entry & 4th Token Win Guard: Sirf 1 runner ho ya 3 tokens pehle hi home path mein hon aur 4th bahari token 6 qadam door ho, to 6+4 ya 6+2 par akela 6 nahi chalega—pehle andar wale token se 4/2 kharch karein ya combined total chalayein.',
      'Lucky 7 Bonus: Khule track par 0 token aur base mein kam az kam 1 token ho to 4 + 3 = 7 khudkar 6 + 6 + extra baari ban jata hai.',
      'Double-Tap Combined Sprint: 2+ tokens bahar hon tab bhi dono dice baaqi hone par token par double-tap se combined sprint chalti hai.',
    ],
    color: '#f59e0b',
  },
  {
    id: 5,
    section: 'walkthrough',
    stepNumber: 5,
    icon: '✅',
    badge: 'STEP 5 OF 5 • CHECKLIST & ALLIANCE',
    title: 'STEP 5 — First-Match Checklist & Alliance',
    desc: 'Keep these key tactical rules in mind (Note: 5-Way ends Step 5 directly on Sacrifice & Alliance in-game, while 4-Way shows this First-Match Checklist):',
    bullets: [
      'Locate your base, Start square, coloured home path, and Star safe squares.',
      'Always scan compulsory captures (including mid-turn unlocks! Match 1–3 give free warnings; Match 4+ gives 2x Penalty Save Ads).',
      'Stack same-colour tokens (myCount >= otherCount)—and remember Local/VS AI gives a 1x Save Token Shield Ad against enemy strikes.',
      'Double-tap an active token to fire a Combined Sprint, or use 4-roll Lucky Wish + Start/Star squares safely.',
      'Sacrifice & Alliance: Watch rival progress bars—when anyone hits ~75%–80% with 2+ advancing tokens, temporarily pressure and ambush the leader!',
    ],
    urduDesc: 'Khel ke dauran in ahem usoolon ko yaad rakhein (5-Way mein Step 5 Sacrifice & Alliance hai aur 4-Way mein Checklist—yahan dono shamil hain):',
    urduBullets: [
      'Apna base, Start square, rangeen home path aur mehfooz Star squares pehchanein.',
      'Har roll aur Die 1 ke baad nayi khulne wali lazmi capture check karein (Match 1–3 free warning; Match 4+ par 2x Penalty Save Ad).',
      '2+ tokens ka stack banayein (myCount >= otherCount)—Local/VS AI mein 1x Save Token Shield Ad bhi milta hai.',
      'Combined Sprint ke liye active token double-tap karein aur Lucky Wish 4-roll cooldown ke baad use karein.',
      'Leader ~75%–80% par pohnche to aarzi alliance aur sacrifice captures se usay rokein!',
    ],
    color: '#10b981',
  },
];

// Official Play Guide Cards (Unified 13-Card Layout matching 4-way-f + exact rules across both games)
export const PLAY_GUIDE_CARDS: TutorialSlideItem[] = [
  {
    id: 1,
    section: 'rules',
    guideNumber: 1,
    icon: '🏆',
    badge: 'GUIDE 1 OF 13 • THE GOAL & ARENAS',
    title: 'The Goal & Seat Colours',
    desc: 'Two games: 5-Way (5 players clockwise: Blue → Orange → Green → Red → Yellow across 70 steps) and 4-Way (4 players clockwise: Red → Green → Yellow → Blue/Cyan across 57 steps—plus 2-Way 1v1 Green vs Blue/Cyan). Move all four tokens clockwise and onto your coloured home path (or centre home) to win immediately—subject to the Full-Roll Win Guard!',
    urduDesc: 'Do games: 5-Way (clockwise: Blue → Orange → Green → Red → Yellow, 70 steps) aur 4-Way (clockwise: Red → Green → Yellow → Blue/Cyan, 57 steps—aur 2-Way mein Green vs Blue/Cyan). Pehle chaaron tokens rangeen home path (ya centre home) par laane wala foran jeet jata hai!',
    color: '#10b981',
  },
  {
    id: 2,
    section: 'rules',
    guideNumber: 2,
    icon: '🎲🎲',
    badge: 'GUIDE 2 OF 13 • COMBINED SPRINT & FULL-ROLL GUARD',
    title: 'Two Dice, Double-Tap Sprint & Full-Roll Guard',
    desc: 'Roll two dice each turn. Split across tokens, OR double-tap an eligible on-path token when both dice remain unspent to execute a Combined Double-Die Sprint (<= 56/69). Full-Roll Entry & Win Guard: A single die can NEVER enter your coloured home path, reach Centre Home (56/69), or win while another die remains unspent in 3 cases—(a) Lone Active Runner, (b) Final 4th Outside Token when 3 are already inside/finished (e.g., 6+4 or 6+2 six steps out must spend 4/2 inside first or use combined total), or (c) Dead Remaining Die where no other token can legally play the remaining die. Both a Lone Runner and a Final Outside Runner may use the full combined sum.',
    urduDesc: 'Har baari 2 dice roll karein: alag chalayein ya dono dice baaqi hone par active on-path token par double-tap se Combined Sprint chalayein. Full-Roll Entry & Win Guard: Agar doosri die khali aur be-istemal reh jaye to single die se home path/Centre/jeet 3 haalaton mein mana hai: (a) akela Lone Runner, (b) aakhri 4th bahari token jab 3 pehle hi home path mein hon, ya (c) jab baqi die koi doosra token na chal sake. Lone aur Final Outside dono combined total chal sakte hain.',
    color: '#00f0ff',
  },
  {
    id: 3,
    section: 'rules',
    guideNumber: 3,
    icon: '🎲',
    badge: 'GUIDE 3 OF 13 • UNLIMITED SIXES',
    title: 'Sixes & Unlimited Double 6s',
    desc: 'A single 6 brings one token out of base onto your safe Start square. Rolling a double 6 (6 and 6) awards an extra turn—with zero 3-six forfeiture limit! A single 6 does not award an extra turn.',
    urduDesc: 'Aik akela 6 aap ki aik token ko base se nikal kar safe Start square par le aata hai. Double 6 (6 aur 6) aane par baghair kisi had ke extra baari milti hai! Sirf aik 6 aane par extra baari nahi milti.',
    color: '#eab308',
  },
  {
    id: 4,
    section: 'rules',
    guideNumber: 4,
    icon: '⚔️',
    badge: 'GUIDE 4 OF 13 • CAPTURING, REROLL & 1x SHIELD',
    title: 'Capturing, Reroll & 1x Save Token Shield',
    desc: 'Landing on a non-safe open square captures opponent tokens there when your tokens on that square equal or outnumber theirs (myCount >= otherCount), sending opponents back to base and granting 1 reroll. In Local / VS Bot modes only (disabled Online), an attacked human gets a 10–12s prompt once per match to watch a Rewarded Ad and shield their token from capture.',
    urduDesc: 'Ghair-mehfooz khule khane par agar aap ke tokens dushman ke barabar ya zyada hon (myCount >= otherCount), to mukhalif tokens base wapas jate hain aur aap ko 1 reroll milta hai. Local / VS Bot matches mein (Online mein nahi) attack hone par human player match mein 1 baar Ad dekh kar apna token bacha sakta hai.',
    color: '#f43f5e',
  },
  {
    id: 5,
    section: 'rules',
    guideNumber: 5,
    icon: '⭐',
    badge: 'GUIDE 5 OF 13 • SAFE PLACES',
    title: 'Safe Places',
    desc: 'A token cannot be captured when it is on any Start square, Star square, its own coloured home path, Centre Home, or in base. Star squares and Start squares are safe for every player on the shared track.',
    urduDesc: 'Start square, Star square, apne rangeen home path, Centre Home aur base mein mojood token kabhi capture nahi ho sakta. Star aur Start squares har khilari ke liye mukammal mehfooz hote hain.',
    color: '#ffd84a',
  },
  {
    id: 6,
    section: 'rules',
    guideNumber: 6,
    icon: '🛡️',
    badge: 'GUIDE 6 OF 13 • DOUBLE TOKENS',
    title: 'Double Tokens: Shield vs. Risk',
    desc: 'Two or more friendly tokens of the same colour on a non-safe square form a shield. A lone opponent cannot capture a 2-token pair (myCount >= otherCount is required), while moving 1 token off a stack leaves partner tokens stationary on that square—leaving an exposed token near rivals can turn into a disaster.',
    urduDesc: 'Ghair-mehfooz khane par aik hi rang ke 2 ya zyada tokens shield banate hain. Akeli mukhalif token 2-token ki jori ko nahi kaat sakti (myCount >= otherCount zaroori hai). Stack se 1 token hatane par saathi token wahin rehta hai—dushman qareeb ho to akela chhorna khatarnak ho sakta hai.',
    color: '#38bdf8',
  },
  {
    id: 7,
    section: 'rules',
    guideNumber: 7,
    icon: '🤝',
    badge: 'GUIDE 7 OF 13 • SACRIFICE & ALLIANCE',
    title: 'Sacrifice & Alliance',
    desc: "Don't let the leader win! When any rival nears ~75%–80% progress with 2+ advancing tokens on the path, shift focus to block or ambush their front tokens. Coordinate temporary pressure against the leader—no permanent teams—and take calculated sacrifices so a temporary ally earns a reroll to stop their finish.",
    urduDesc: 'Leader ko jeetne mat dein! Jab koi hareef 2+ aage barhne wali tokens ke sath ~75%–80% tak pohanch jaye to aarzi dabao aur qurbani ke zariye reroll bana kar usay home-stretch mein dakhil hone se rokein (koi mustaqil team nahi).',
    color: '#fb7185',
  },
  {
    id: 8,
    section: 'rules',
    guideNumber: 8,
    icon: '⚠️',
    badge: 'GUIDE 8 OF 13 • COMPULSORY CAPTURE (5-WAY RULE)',
    title: 'Compulsory Capture, Mid-Turn Unlock & Match 4+ Save',
    desc: 'Capturing on non-safe open squares is compulsory across single-die, 2-die total (final square only), and 2-token pair captures. Canonical 5-Way Quota: If 2 sequential single-die captures are possible, BOTH 2 captures are required—even if a combined-total or pair capture also exists; otherwise 1 capture suffices. Mid-Turn Upgrade: Moving Die 1 into range for Die 2 unlocks a compulsory capture mid-turn too. If capturesMade < required at turn end, every non-capturing candidate token returns to base (even if it dodged onto its coloured home path). Match 1–3 give a free Capture Warning; Match 4+ offers 2x Rewarded Ad Penalty Saves per match.',
    urduDesc: 'Khule khano par capture lazmi hai (single-die, 2-die total aakhri khana, ya 2-token pair). 5-Way Asal Qanoon: Agar 2 lagatar single-die captures mumkin hon to dono 2 lazmi hain—chahe sath total ya pair capture option mojood ho; warna 1 capture lazmi hai. Die 1 ke baad nayi khulne wali capture bhi lazmi ho jati hai. Kami par har non-capturing token base wapas jata hai (chahe home path mein chhupa ho). Match 1–3 mein free warning aur Match 4+ mein 2x Penalty Save Ads milte hain.',
    color: '#ef4444',
  },
  {
    id: 9,
    section: 'rules',
    guideNumber: 9,
    icon: '👑',
    badge: 'GUIDE 9 OF 13 • GUL OR PASS?',
    title: 'Centre Home (Gul or Pass?)',
    desc: 'Reaching Centre Home (56 in 4-Way / 69 in 5-Way) requires an exact roll, and single-die Gul/home entry is blocked whenever the 2nd die stays unspent and unusable (like rolling 6+4 or 6+2 six steps out with 3 inside—spend the 4/2 inside first or use combined total if it fits). "Gul or Pass?" opens ONLY when 1 active runner reaches Centre Home on the full roll: GUL finishes + grants a Bonus Turn; PASS stays safely on your coloured home path and passes turn. Unplayable single-die Gul rolls auto-pass, 2+ active tokens enter GUL directly, and Turn Timer timeout on the prompt auto-PASSes.',
    urduDesc: 'Centre Home (4-Way 56 / 5-Way 69) ke liye exact roll chahiye aur agar 2nd die khali/be-istemal reh rahi ho to akeli die se jeet block hoti hai. Sirf 1 faal token poori roll par pohanchti hai to "Gul or Pass?" khulta hai: GUL (+extra baari) ya PASS (home path par mehfooz ruk kar baari pass). 2+ tokens bahar hon to seedha Gul hota hai, aur timer 0 par auto-PASS hota hai.',
    color: '#ec4899',
  },
  {
    id: 10,
    section: 'rules',
    guideNumber: 10,
    icon: '✨7',
    badge: 'GUIDE 10 OF 13 • LUCKY 7',
    title: 'Lucky 7 Rescue',
    desc: 'When zero tokens are on the open track AND at least 1 token is still in base (1–4 in base, remaining tokens safely on your coloured home path or in centre home), rolling 1+6, 2+5, or 3+4 converts automatically to Double 6 (6+6) with an extra turn.',
    urduDesc: 'Jab open track par aap ki 0 tokens hon AUR base mein kam az kam 1 token abhi baqi ho (baqi tokens rangeen home path ya centre home mein hon), to 1+6, 2+5, ya 3+4 aane par roll 6+6 aur extra baari ban jata hai.',
    color: '#ffd84a',
  },
  {
    id: 11,
    section: 'rules',
    guideNumber: 11,
    icon: '🌟',
    badge: 'GUIDE 11 OF 13 • LUCKY WISH (4-WAY RULE)',
    title: 'Lucky Wish (4-Roll Cooldown + Ad)',
    desc: 'Optional before or during the match: choose any two dice numbers except 6 and 6 (or leave unset as No Wish). Setting or changing your Wish enters a 4-normal-roll cooldown countdown. Once 4 normal rolls finish, tap the Golden Star ✨ on your roll turn and watch a short Ad to roll those exact numbers once per match (no more Wish afterwards).',
    urduDesc: 'Match se pehle ya dauran optional tor par koi bhi 2 dice numbers chunein (6 aur 6 mana hai; na chunein to No Wish). Wish set ya change karne par 4 normal rolls ka countdown chalta hai. 4 rolls poore hone ke baad Golden Star ✨ dabakar Ad dekhne par match mein 1 baar wahi numbers milte hain.',
    color: '#f59e0b',
  },
  {
    id: 12,
    section: 'rules',
    guideNumber: 12,
    icon: '⏳',
    badge: 'GUIDE 12 OF 13 • TURN TIMER',
    title: 'Optional Turn Timer',
    desc: 'Choose an optional turn timer before play: 60s, 90s, 120s, or Off. When the timer is active and reaches 0, the game automatically plays the turn to keep the match moving (and auto-PASSes any open "Gul or Pass?" prompt).',
    urduDesc: 'Khel se pehle 60s, 90s, 120s, ya Off ka turn timer chunein. Waqt 0 hone par game khudkar aap ki baari khel deta hai taake match chalta rahe (aur agar "Gul or Pass?" khula ho to khudkar PASS hota hai).',
    color: '#a855f7',
  },
  {
    id: 13,
    section: 'rules',
    guideNumber: 13,
    icon: '🏁',
    badge: 'GUIDE 13 OF 13 • HOW MATCH ENDS',
    title: 'How the Match Ends',
    desc: 'The match ends immediately as soon as one player gets all 4 tokens onto their coloured home path (or centre home) with no unspent, unusable die left behind—remember, with 3 tokens inside, the 4th outside token cannot win on 1 die while leaving the 2nd die unspent unless an inner token plays that die first or the combined total lands within 56/69. Remaining players are ranked by progress percentage.',
    urduDesc: 'Jonhi koi aik khilari apni chaaron tokens ko rangeen home path (ya centre home) par baghair kisi khali bachi die ke le aata hai, match foran khatam ho jata hai (3 andar hon to 4th bahari token sirf 1 die par nahi jeet sakta jab tak doosri die istemal na ho). Baqi khilariyon ki ranking progress percentage se hoti hai.',
    color: '#10b981',
  },
];

// Full 18-Card Guide Deck (5 Walkthrough Steps + 13 Play Guides)
export const TUTORIAL_SLIDES: TutorialSlideItem[] = [
  ...WALKTHROUGH_SLIDES,
  ...PLAY_GUIDE_CARDS,
];

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExploreRules?: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({
  isOpen,
  onClose,
  onExploreRules
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const firstRulesIdx = WALKTHROUGH_SLIDES.length;

  // Auto-advance timer (6 seconds) when enabled
  useEffect(() => {
    if (!isOpen || !isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % TUTORIAL_SLIDES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isOpen, isAutoPlaying]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        sound.playClick(400);
        setCurrentSlide(prev => (prev + 1) % TUTORIAL_SLIDES.length);
      } else if (e.key === 'ArrowLeft') {
        sound.playClick(400);
        setCurrentSlide(prev => (prev - 1 + TUTORIAL_SLIDES.length) % TUTORIAL_SLIDES.length);
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const slide = TUTORIAL_SLIDES[currentSlide] || TUTORIAL_SLIDES[0];

  const handleNext = () => {
    sound.playClick(450);
    setCurrentSlide((prev) => (prev + 1) % TUTORIAL_SLIDES.length);
  };

  const handlePrev = () => {
    sound.playClick(400);
    setCurrentSlide((prev) => (prev - 1 + TUTORIAL_SLIDES.length) % TUTORIAL_SLIDES.length);
  };

  const handleDotClick = (index: number) => {
    sound.playClick(400 + index * 15);
    setCurrentSlide(index);
  };

  const handleToggleAutoPlay = () => {
    sound.playClick(isAutoPlaying ? 350 : 500);
    setIsAutoPlaying(!isAutoPlaying);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-main-title"
      onClick={onClose}
    >
      {/* Midnight Black Frosted Glass Modal Container */}
      <div
        id="tutorial-modal-container"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl rounded-3xl bg-[#02070A]/94 backdrop-blur-2xl border-2 p-5 sm:p-7 shadow-2xl overflow-hidden flex flex-col justify-between max-h-[92vh] transition-all duration-300 text-slate-100"
        style={{
          borderColor: slide.color,
          boxShadow: `0 0 50px -10px ${slide.color}55, 0 20px 45px -15px rgba(0, 0, 0, 0.88)`,
        }}
      >
        {/* Header Bar */}
        <div className="relative z-10 flex items-center justify-between gap-3 border-b border-[#0297DE]/30 pb-3">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-[#05121d] border border-[#0297DE]/70 text-[#0297DE]">
              <BookOpen className="w-4 h-4" />
            </span>
            <div>
              <h2 id="guide-main-title" className="text-xs sm:text-sm font-['Chakra_Petch'] font-black uppercase tracking-wider text-white">
                How to Play Guide (5-Way &amp; 4-Way / 2-Way Rules)
              </h2>
              <div className="text-[10px] font-mono font-bold text-[#FC734D]">
                CARD {currentSlide + 1} OF {TUTORIAL_SLIDES.length} • {slide.section === 'walkthrough' ? 'QUICK WALKTHROUGH' : 'RULES GUIDE'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="guide-skip-btn"
              type="button"
              onClick={() => {
                sound.playClick(300);
                onClose();
              }}
              className="min-h-[38px] text-xs font-mono font-black uppercase tracking-wider px-3 py-1.5 rounded-xl bg-[#05121d] hover:bg-[#081f30] border border-[#FC734D]/70 text-[#FC734D] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0297DE]"
            >
              Skip
            </button>
            <button
              type="button"
              onClick={() => {
                sound.playClick(300);
                onClose();
              }}
              className="min-h-[38px] min-w-[38px] p-2 rounded-xl bg-[#05121d] hover:bg-[#081f30] border border-[#0297DE]/40 text-slate-200 hover:text-white transition-colors cursor-pointer inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0297DE]"
              title="Close Guide"
              aria-label="Close Guide"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 2 Quick-Jump Section Tabs (matching 4-way-f TutorialModal) */}
        <div className="relative z-10 grid grid-cols-2 gap-2 pt-3">
          <button
            type="button"
            onClick={() => {
              sound.playClick(420);
              setCurrentSlide(0);
            }}
            className={`cursor-pointer rounded-xl px-3 py-2 font-mono text-xs font-black tracking-wide transition border ${
              slide.section === 'walkthrough'
                ? 'bg-[#FC734D] text-[#02070A] border-[#ff9d80] shadow-[0_0_16px_rgba(252,115,77,0.45)]'
                : 'bg-[#05121d]/80 text-slate-200 border-[#0297DE]/30 hover:border-[#0297DE]'
            }`}
          >
            Walkthrough (Steps 1–5)
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick(460);
              setCurrentSlide(firstRulesIdx);
            }}
            className={`cursor-pointer rounded-xl px-3 py-2 font-mono text-xs font-black tracking-wide transition border ${
              slide.section === 'rules'
                ? 'bg-[#0297DE] text-white border-[#38bdf8] shadow-[0_0_16px_rgba(2,151,222,0.45)]'
                : 'bg-[#05121d]/80 text-slate-200 border-[#0297DE]/30 hover:border-[#0297DE]'
            }`}
          >
            Rules Guide (1–13)
          </button>
        </div>

        {/* Dynamic Scrollable Slider Content Box */}
        <div id="tutorial-slider" className="relative z-10 my-3 overflow-y-auto pr-1 text-center flex-1">
          {/* Badge — Silver Background + Black Font */}
          <div className="dice-silver-badge inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[10px] font-mono font-black tracking-widest uppercase mb-3">
            <Sparkles className="w-3 h-3" />
            <span>{slide.badge}</span>
          </div>

          {/* Slide Icon Presentation */}
          <div className="mb-3">
            <div
              className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-2xl bg-[#05121d]/85 backdrop-blur-md border-2 flex items-center justify-center text-2xl sm:text-3xl shadow-md transition-all duration-300"
              style={{
                borderColor: slide.color,
                boxShadow: `0 0 25px ${slide.color}40`
              }}
            >
              <span className="select-none">{slide.icon}</span>
            </div>
          </div>

          {/* Slide Title */}
          <h3 className="text-lg sm:text-2xl font-black font-['Chakra_Petch'] text-white uppercase tracking-wide mb-2.5">
            {slide.title}
          </h3>

          {/* English Description */}
          <p className="text-slate-200 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed font-['Outfit'] font-medium mb-3">
            {slide.desc}
          </p>

          {/* Optional Structured Bullets (Walkthrough Steps 3–5) */}
          {slide.bullets && slide.bullets.length > 0 && (
            <ul className="max-w-xl mx-auto mb-3 space-y-1.5 rounded-xl border border-[#0297DE]/35 bg-[#05121d]/85 p-3 text-left text-xs text-slate-100 font-['Outfit'] leading-relaxed">
              {slide.bullets.map((line, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-0.5 shrink-0 font-bold" style={{ color: slide.color }}>•</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Roman Urdu Helpful Translation */}
          <div
            lang="ur-Latn"
            dir="ltr"
            className="max-w-xl mx-auto px-3.5 py-2.5 rounded-xl bg-[#05121d]/80 backdrop-blur-sm border border-[#0297DE]/35 text-xs text-slate-100 font-bold font-['Outfit'] leading-relaxed text-left"
          >
            <span className="block text-[10px] font-mono uppercase tracking-wider text-[#0297DE] mb-1">
              Roman Urdu Guide
            </span>
            <p>{slide.urduDesc}</p>
            {slide.urduBullets && slide.urduBullets.length > 0 && (
              <ul className="mt-2 space-y-1 text-[11.5px] font-semibold text-slate-200">
                {slide.urduBullets.map((line, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-[#FC734D] shrink-0">•</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Navigation Bar (Prev, 18 Dots, Next) */}
        <div className="relative z-10 pt-3 border-t border-[#0297DE]/30">
          <div className="tutorial-nav flex items-center justify-between gap-2 mb-3">
            <button
              id="tutorial-prev"
              type="button"
              onClick={handlePrev}
              className="nav-btn p-2 sm:px-3 sm:py-2 rounded-xl bg-[#05121d] hover:bg-[#081f30] border border-[#0297DE]/40 text-slate-100 transition-colors cursor-pointer flex items-center gap-1 font-mono text-xs font-black"
              title="Previous Slide"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">PREV</span>
            </button>

            {/* 18 Clickable Dots Indicators */}
            <div id="tutorial-dots" className="tutorial-dots flex flex-wrap items-center justify-center gap-1.5">
              {TUTORIAL_SLIDES.map((s, index) => {
                const isActive = index === currentSlide;
                const dotColor = s.section === 'walkthrough' ? '#FC734D' : '#0297DE';
                return (
                  <button
                    key={`${s.section}-${s.id}`}
                    type="button"
                    onClick={() => handleDotClick(index)}
                    aria-label={`Go to card ${index + 1}: ${s.title}`}
                    style={isActive ? { backgroundColor: dotColor, boxShadow: `0 0 10px ${dotColor}` } : undefined}
                    className={`dot rounded-full transition-all duration-300 cursor-pointer ${
                      isActive ? 'w-6 h-2' : 'w-2 h-2 bg-slate-600 hover:bg-slate-400'
                    }`}
                  />
                );
              })}
            </div>

            <button
              id="tutorial-next"
              type="button"
              onClick={handleNext}
              className="nav-btn p-2 sm:px-3 sm:py-2 rounded-xl bg-[#05121d] hover:bg-[#081f30] border border-[#0297DE]/40 text-slate-100 transition-colors cursor-pointer flex items-center gap-1 font-mono text-xs font-black"
              title="Next Slide"
            >
              <span className="hidden sm:inline">NEXT</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Action Row */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleToggleAutoPlay}
              className="text-[11px] font-mono font-bold text-slate-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span className={`w-2 h-2 rounded-full ${isAutoPlaying ? 'bg-[#FC734D]' : 'bg-slate-500'}`} />
              <span>{isAutoPlaying ? 'Autoplay On (6s)' : 'Autoplay Paused'}</span>
            </button>

            <button
              id="guide-finish-btn"
              type="button"
              onClick={() => {
                sound.playClick(600);
                onClose();
                if (onExploreRules) onExploreRules();
              }}
              className="px-5 py-2 rounded-xl bg-[#FC734D] hover:bg-[#ff8866] text-[#02070A] font-black text-xs font-mono tracking-wider flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(252,115,77,0.48)] cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>VIEW ALL DETAILS</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
