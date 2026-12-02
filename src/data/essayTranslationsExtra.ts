import type { EssayTranslation } from './essayTranslations';

export const EXTRA_ESSAY_TRANSLATIONS: Record<string, EssayTranslation> = {
  fr: {
    part1Title: "Partie I : Pas de fiction, l'instinct humain nu : \"Ne laissez pas le gagnant gagner la partie\"",
    part1Subtitle: "Critique comparative, philosophie et les 12 règles officielles de Ludo Dethroned 5-Way & 4-Way Two Dice",
    part1Body1: "On dit que le Ludo n'est qu'un jeu d'enfants ; des pions colorés, un plateau carré et un petit dé. C'est un mensonge. Vous ne connaissez pas la nature humaine tant que vous n'avez pas vu un joueur détrôner joyeusement son meilleur ami sur un plateau.",
    part1Body2: "Le Ludo traditionnel est lent et passif : quatre coins, un seul dé à prier le sort pour obtenir un six, et la règle absurde qui annule le troisième six consécutif. Ce n'était pas de la stratégie, mais de l'attente.",
    part1Body3: "Ludo Dethroned réunit deux arènes explosives : 5-Way (5 joueurs) et 4-Way (4 joueurs, incluant l'option 2-Way 1v1 intégrée). Une seule loi suprême règne ici : DON'T LET THE WINNER WIN THE MATCH !",
    part1Body4: "Dès qu'un joueur approche de ~75%–80% de progression avec 2+ jetons avancés, tous les rivaux forment une pression temporaire pour le bloquer et le renvoyer à la base.",
    part2Title: "Partie II : Pourquoi les jeux classiques ennuient (et comment Ludo Dethroned renverse la table)",
    part2Subtitle: "Rythme T20 instantané, deux dés, Gul or Pass? et minuterie Auto-Play",
    part2Body1: "Dans le Ludo classique, celui qui prend de l'avance file tranquillement vers l'arrivée. Ici, pas de promenade de santé : les doubles dés multiplient les interceptions et brisent les boucliers.",
    part2Body2: "Avec des cases sûres Départ + Étoile, des piles défensives (myCount >= otherCount), la règle du Jeton Unique, la capture obligatoire et les minuteries 60/90/120s/Off (Auto-Play), la partie s'arrête dès que le premier joueur place ses 4 jetons.",
    part3Title: "Partie III : Architecture du jeu et les 12 règles canoniques",
    coreAimTitle: "Objectif central et piste",
    coreAimText: "En 5-Way (64 cases extérieures 0–63 + 5 couloirs + 1 Centre = 70 étapes) et en 4-Way / 2-Way (boucle de 52 cases : 0–50 + 5 couloirs + 1 Centre = 57 étapes), placez vos 4 jetons dans votre chemin coloré avant tout le monde tout en arrêtant le leader.",
    tenRulesTitle: "Les 12 règles canoniques de Ludo Dethroned",
    rules: [
      { num: 1, title: "Arènes 5-Way, 4-Way et option 2-Way", desc: "Deux jeux complets : 5-Way (5 joueurs) et 4-Way (4 joueurs + option 2-Way intégrée). Le premier à placer ses 4 jetons sur son chemin coloré (ou centre) gagne immédiatement." },
      { num: 2, title: "Deux dés, Double-Tap et Garde 3 Cas", desc: "Jouez un dé par jeton ou faites un double-tap sur un jeton actif (avec les deux dés libres) pour un sprint combiné. L'entrée au couloir ou la victoire sur 1 dé est bloquée en 3 cas : Jeton Unique, 4e jeton extérieur (3 déjà dedans) ou dé restant inutilisable." },
      { num: 3, title: "Six, cases Départ et 6+6 illimités", desc: "Un 6 simple sort 1 jeton sur votre case Départ sûre sans tour supplémentaire. Double 6 (6+6) offre un tour bonus illimité sans pénalité des 3 six." },
      { num: 4, title: "Capture, relance et Bouclier 1x Local", desc: "Sur une case ouverte non sûre, capturez si myCount >= otherCount et gagnez 1 relance. En mode Local / vs IA uniquement, 1 pub récompense par match protège un jeton attaqué." },
      { num: 5, title: "Cases sûres (Départ et Étoile)", desc: "Les cases Départ et les cases Étoile sont 100% sûres pour tous les joueurs, tout comme votre chemin coloré, le centre et la base." },
      { num: 6, title: "Piles / Boucliers (2–4 jetons)", desc: "2+ jetons alliés sur une case ouverte forment un bouclier que l'adversaire ne peut briser qu'à nombre égal ou supérieur. Déplacer 1 jeton laisse ses partenaires sur place." },
      { num: 7, title: "Capture obligatoire (5-Way) et Sauvegarde", desc: "Règle 5-Way : si 2 captures séquentielles à un dé existent, les 2 sont obligatoires même avec option paire/totale ; sinon 1 (y compris les captures débloquées après le 1er dé). Esquiver renvoie à la base ; alerte sur matchs 1–3 et 2 pubs de sauvegarde dès le match 4." },
      { num: 8, title: "Centre Home (\"Gul or Pass?\")", desc: "Nécessite un lancer exact (56 en 4-Way / 69 en 5-Way). Avec 1 coureur actif sur le total complet, choisissez GUL (entrer + tour bonus) ou PASS (rester sûr sur le chemin coloré et passer)." },
      { num: 9, title: "Bonus Lucky 7", desc: "Actif UNIQUEMENT avec 0 jeton sur la piste ouverte ET au moins 1 jeton en base : 1+6, 2+5 ou 3+4 devient instantanément 6+6 + Tour Bonus." },
      { num: 10, title: "Lucky Wish (4 lancers + Pub)", desc: "Optionnel (hors 6+6) : le définir ou le modifier lance un délai de 4 lancers normaux, puis une courte pub sur l'Étoile Dorée ✨ l'active 1 fois par partie." },
      { num: 11, title: "Minuterie optionnelle (Auto-Play)", desc: "L'hôte choisit 60s, 90s, 120s ou Off. À 0, l'Auto-Play joue un coup légal (et passe automatiquement tout dialogue Gul or Pass?)." },
      { num: 12, title: "Sacrifice, Alliance et Fin T20", desc: "Vers ~75%–80%, les poursuivants et l'IA coordonnent attaques et sacrifices pour stopper le leader. La partie s'achève dès le premier vainqueur." }
    ],
    part5Title: "Partie IV : Questions fréquentes",
    faqs: [
      { q: "Quelle est la longueur des pistes en 5-Way et 4-Way ?", a: "5-Way compte 64 cases extérieures (0–63) + 5 cases maison + 1 Centre = 70 étapes. 4-Way / 2-Way utilise un anneau de 52 cases (0–50 ouverts + 5 cases maison + 1 Centre = 57 étapes)." },
      { q: "Comment fonctionnent les salles vocales, chuchotements et musiques ?", a: "5-Way et 4-Way partagent désormais les mêmes 10 pistes MP3 (+ fichier local), le synthé WebAudio 20 voix et le chat en 20 langues ; avec WebRTC en direct dans 5-Way et notes vocales WAV (6,5s) + chuchotements privés (Hidden ou Transparent) dans 4-Way." },
      { q: "Quand Lucky 7 s'active-t-il ?", a: "Uniquement lorsque vous avez 0 jeton sur la piste ouverte et au moins 1 jeton encore dans la base : un total de 7 devient alors 6+6 + Tour Bonus." }
    ],
    tableHeaders: { feature: "Caractéristique", classic: "Ludo Classique", dethroned: "Ludo Dethroned 5-Way & 4-Way", commentary: "Analyse" },
    tableRows: [
      { feature: "Arènes & Joueurs", classic: "4 joueurs uniquement", dethroned: "5-Way (70 étapes) & 4-Way / 2-Way (57 étapes)", commentary: "Du duel 1v1 au chaos à 5 empires." },
      { feature: "Dés", classic: "1 dé", dethroned: "2 dés + Règle du Jeton Unique", commentary: "Choix tactique et entrée par somme totale." },
      { feature: "Sécurité & Piles", classic: "Étoiles seules", dethroned: "Départ + Étoile sûres ; Bouclier (myCount >= otherCount)", commentary: "Fortifications chiffrées." },
      { feature: "Captures manquées", classic: "Aucune pénalité", dethroned: "Retour base strict (même si fuite au couloir)", commentary: "Discipline de combat obligatoire." },
      { feature: "Audio & Social", classic: "Muet ou basique", dethroned: "WebRTC / Notes WAV / Chuchotements + 10 BGM MP3 + 20 langues", commentary: "Écosystème vocal complet avec ducking." }
    ],
    dispatch: {
      badge: "Lettre du Créateur • Dépêche #01",
      title: "Pourquoi j'ai créé Ludo Dethroned : stopper le leader qui s'échappe",
      teaser: "\"Ne laissez pas le gagnant gagner la partie\" — En finir avec l'attente d'un six grâce aux deux dés, aux alliances et aux salons vocaux.",
      greeting: "Les amis,",
      body1: "Je n'ai pas créé Ludo Dethroned pour ajouter une énième appli de dés. Je l'ai créé parce que j'en avais assez de voir le Ludo classique éteindre l'ambiance autour de la table.",
      body2: "On connaît tous ces parties : on attend son tour en suppliant l'écran pour un six pendant qu'un joueur chanceux file tranquillement vers l'arrivée sans que personne puisse l'arrêter.",
      body3: "Comme l'écrivait Saadat Hasan Manto avec franchise sur la nature humaine, autour d'un plateau la politesse disparaît vite dès que la fierté est en jeu. Au fond, tout le monde pense la même chose :",
      quote: "\"Jeetne wale ko match mat jeetne do.\"",
      quoteSub: "Ne laissez jamais le premier finir tranquillement sa course.",
      body4: "Nous avons donc tout rebâti autour de ce réflexe : en 5-Way et 4-Way (avec l'option 2-Way 1v1), deux dés roulent à chaque tour, les captures sont obligatoires, Lucky 7 sauve les pions bloqués, et chacun se chambre en direct dans les salons vocaux.",
      signoff: "Lancez fort, surveillez le meneur et ne cédez aucune couronne facilement. À bientôt sur le plateau — Shahbaz Yawer Khan"
    }
  },

  de: {
    part1Title: "Teil I: Keine Fiktion, purer Instinkt: \"Lasst den Gewinner nicht gewinnen\"",
    part1Subtitle: "Philosophie, Track-Architektur und alle 12 offiziellen Regeln von Ludo Dethroned 5-Way & 4-Way Two Dice",
    part1Body1: "Man sagt, Ludo sei ein Kinderspiel. Eine glatte Lüge. Wahre Spielernatur zeigt sich erst, wenn man seinen besten Freund gnadenlos kurz vor dem Ziel entthront.",
    part1Body2: "Klassisches Ludo mit einem einzigen Würfel und der Strafe für drei Sechsen in Folge bestraft Aktivität und überlässt alles dem blinden Zufall.",
    part1Body3: "Ludo Dethroned vereint zwei Spiele: 5-Way (5 Spieler) und 4-Way (4 Spieler inklusive integrierter 2-Way 1v1-Option). Oberstes Gesetz: DON'T LET THE WINNER WIN THE MATCH!",
    part1Body4: "Sobald ein Spieler ca. 75%–80% Fortschritt mit 2+ aktiven Figuren erreicht, verbünden sich Verfolger und KI kurzzeitig durch Angriffe und Opferzüge gegen den Spitzenreiter.",
    part2Title: "Teil II: Warum klassisches Ludo langweilt — die T20-Revolution",
    part2Subtitle: "Zwei Würfel, Stapel-Schilde, Gul or Pass? und Auto-Play-Timer",
    part2Body1: "Im klassischen Spiel zieht ein Führender ungestört davon. Mit zwei Würfeln verdoppeln sich die Angriffs- und Konterchancen in jedem Zug.",
    part2Body2: "Sichere Start- und Sternfelder, Stapel-Schilde (myCount >= otherCount), Pflichtschlagregel, Lucky 7, Lucky Wish sowie Timer (60/90/120s/Off) machen jeden Zug hochspannend.",
    part3Title: "Teil III: Spielfeld-Mathematik & Die 12 Kanonischen Regeln",
    coreAimTitle: "Spielziel & Streckenlänge",
    coreAimText: "5-Way bietet 64 äußere Felder (0–63) + 5 Heimatfelder + 1 Zentrum = 70 Schritte. 4-Way (und 2-Way) nutzt einen 52-Felder-Außenring (0–50 offen + 5 Heimatfelder + 1 Zentrum = 57 Schritte). Wer zuerst alle 4 Figuren auf den eigenen Heimatpfad bringt, gewinnt sofort.",
    tenRulesTitle: "Die 12 Offiziellen Regeln",
    rules: [
      { num: 1, title: "5-Way, 4-Way & 2-Way Arenen", desc: "Zwei eigenständige Spiele: 5-Way (5 Spieler) und 4-Way (4 Spieler mit 2-Way-Option). 4 Figuren auf dem farbigen Heimatpfad (oder Zentrum) gewinnen sofort." },
      { num: 2, title: "Zwei Würfel, Doppeltipp-Sprint & 3-Fall-Schutz", desc: "Spiele einzeln oder tippe mit beiden offenen Würfeln doppelt auf eine aktive Figur für den Gesamtsprint. Einzeln in den Heimatpfad ziehen oder gewinnen ist in 3 Fällen blockiert: Einzelfigur, 4. Außenfigur (3 schon drin) oder unspielbarer Restwürfel." },
      { num: 3, title: "Sechsen, Startfelder & Endlos-Pasch 6+6", desc: "Eine einzelne 6 setzt 1 Figur aufs sichere Startfeld (ohne Extrazug). Doppel-6 (6+6) gewährt unbegrenzte Extrazüge." },
      { num: 4, title: "Schlagen, Extrawurf & 1x Lokal-Schild", desc: "Auf ungeschützten Feldern schlägst du bei myCount >= otherCount und erhältst 1 Extrawurf. In Lokal / vs KI gibt es 1x pro Match ein Schutz-Ad für angegriffene Figuren." },
      { num: 5, title: "Sichere Felder (Start & Stern)", desc: "Alle Startfelder und Sternfelder sind für jeden Spieler absolut sicher — ebenso Basis, Heimatpfad und Zentrum." },
      { num: 6, title: "Stapel-Schilde (2–4 Figuren)", desc: "2+ eigene Figuren auf einem offenen Feld bilden einen Schild, der nur mit gleicher oder größerer Figurenzahl gebrochen werden kann." },
      { num: 7, title: "Pflichtschlag (5-Way-Regel) & Match-4-Rettung", desc: "5-Way-Regel: Sind 2 Einzel-Schläge nacheinander möglich, sind BEIDE Pflicht (auch bei Summen/Paar-Option); sonst 1 (inkl. nach Würfel 1 neu freigeschalteter Schläge). Ausweichen schickt zurück zur Basis; ab Match 4 gibt es 2x Ad-Rettung." },
      { num: 8, title: "Zentrum (\"Gul or Pass?\")", desc: "Erfordert exakten Wurf (56 in 4-Way / 69 in 5-Way). Bei 1 aktiven Figur auf voller Summe wählst du GUL (Abschluss + Bonuszug) oder PASS (sicher bleiben)." },
      { num: 9, title: "Lucky 7 Comeback", desc: "Nur aktiv bei 0 Figuren auf der offenen Strecke und mindestens 1 Figur in der Basis: 1+6, 2+5 oder 3+4 wird sofort zu 6+6 + Extrazug." },
      { num: 10, title: "Lucky Wish (4-Wurf-Cooldown + Ad)", desc: "Optional (außer 6+6): Einstellen oder Ändern startet 4 normale Würfe Abklingzeit; danach löst ein kurzes Ad am Goldenen Stern ✨ die Zahlen 1x pro Match aus." },
      { num: 11, title: "Optionaler Timer (Auto-Play)", desc: "60s, 90s, 120s oder Aus. Bei Ablauf zieht Auto-Play automatisch legal und setzt offene Gul-or-Pass-Dialoge auf PASS." },
      { num: 12, title: "Opfer, Allianz & T20-Sofortende", desc: "Bei ~75%–80% arbeiten Verfolger und KI temporär zusammen, um den Spitzenreiter abzufangen." }
    ],
    part5Title: "Teil IV: Häufige Fragen (FAQ)",
    faqs: [
      { q: "Wie unterscheiden sich die Strecken von 5-Way und 4-Way?", a: "5-Way hat 64 offene Außenfelder (0–63) + 5 Heimat + 1 Zentrum = 70 Schritte; 4-Way & 2-Way nutzen 52 Außenfelder (0–50 offen + 5 Heimat + 1 Zentrum = 57 Schritte)." },
      { q: "Welche Voice-, Flüster- und Musiksysteme sind integriert?", a: "Sowohl 5-Way als auch 4-Way teilen sich dieselben 10 MP3-Tracks (+ eigener Song-Upload), 20 Tier/Charakter-WebAudio-Synths und 20 Sprachen; dazu bietet 5-Way Live-WebRTC und 4-Way WAV-Notizen (6,5s) & Privat-Flüstern (Hidden/Transparent)." },
      { q: "Wann genau greift Lucky 7?", a: "Ausschließlich bei 0 Figuren auf der offenen Bahn und mindestens 1 Figur in der Basis." }
    ],
    tableHeaders: { feature: "Merkmal", classic: "Klassisches Ludo", dethroned: "Ludo Dethroned 5-Way & 4-Way", commentary: "Bewertung" },
    tableRows: [
      { feature: "Modi & Schritte", classic: "Nur 4 Spieler", dethroned: "5-Way (70 Schritte) & 4-Way / 2-Way (57 Schritte)", commentary: "Vom 1v1-Duell bis zur 5er-Schlacht." },
      { feature: "Würfel-System", classic: "1 Würfel", dethroned: "2 Würfel + Einzel-Token-Summenregel", commentary: "Tiefe Taktik und exakter Einzug." },
      { feature: "Sicherheit", classic: "Nur Sterne", dethroned: "Start + Stern sicher; Stapel-Schilde", commentary: "Klare Überzahl-Schlagregeln." },
      { feature: "Pflichtschlag", classic: "Keine Strafe", dethroned: "Harte Rücksetz-Strafe + Warnung", commentary: "Keine Flucht vor dem Kampf." },
      { feature: "Voice & Synth", classic: "Keine Sprach-Tools", dethroned: "WebRTC / WAV-Notes / Whisper + 10 MP3-BGM + 20-Token-Synth", commentary: "Komplette Audio-Engine mit Voice-Ducking." }
    ],
    dispatch: {
      badge: "Brief des Entwicklers • Dispatch #01",
      title: "Warum ich Ludo Dethroned gebaut habe: Keinen Durchmarsch mehr",
      teaser: "\"Lasst den Gewinner nicht gewinnen\" — Warum endloses Warten auf die Sechs kaputt war und wie zwei Würfel und Voice-Rooms alles verändert haben.",
      greeting: "Hallo Freunde,",
      body1: "Ich habe Ludo Dethroned nicht gebaut, weil die Welt noch eine gewöhnliche Würfel-App brauchte. Ich hatte es schlicht satt, wie klassisches Ludo jede Spannung am Tisch einschläfert.",
      body2: "Jeder kennt diese Runden: Man wartet ewig auf eine Sechs, während ein Glückspilz vorne wegläuft und niemand ihn einholen kann. Sobald ein Führender unangreifbar davonzieht, ist es kein echtes Duell mehr.",
      body3: "Wie Saadat Hasan Manto schonungslos über echte menschliche Instinkte schrieb, verschwindet am Spielbrett die falsche Höflichkeit sofort. Tief drin denkt jeder am Tisch dasselbe:",
      quote: "\"Jeetne wale ko match mat jeetne do.\"",
      quoteSub: "Lasst den Spitzenreiter nicht kampflos durchspazieren.",
      body4: "Darum rollen im 5-Way und 4-Way (inkl. 2-Way 1v1) jetzt zwei Würfel pro Zug: Pflichtschläge, Stapel-Schilde, Lucky 7, „Gul or Pass?“ und lebendige Voice-Rooms bringen echtes Feuer zurück.",
      signoff: "Würfelt mutig, behaltet den Ersten im Blick und verschenkt keine Krone — Shahbaz Yawer Khan"
    }
  },

  pt: {
    part1Title: "Parte I: Instinto Humano Puro: \"Não Deixe o Vencedor Vencer a Partida\"",
    part1Subtitle: "Filosofia, matemática das pistas e as 12 regras oficiais de Ludo Dethroned 5-Way & 4-Way",
    part1Body1: "Dizem que Ludo é apenas jogo de criança. Mentira pura. Você só entende a competitividade humana quando derruba um amigo a dois passos da vitória.",
    part1Body2: "O Ludo tradicional com um dado e perda de turno ao tirar três seis seguidos transforma a partida em espera passiva.",
    part1Body3: "Ludo Dethroned une dois jogos: 5-Way (5 jogadores) e 4-Way (4 jogadores, com opção 2-Way 1v1 embutida). Nossa lei é clara: DON'T LET THE WINNER WIN THE MATCH!",
    part1Body4: "Quando alguém se aproxima de ~75%–80% de progresso, os rivais e a IA coordenam pressão temporária e capturas estratégicas para derrubar o líder.",
    part2Title: "Parte II: O Ritmo T20 com Dois Dados",
    part2Subtitle: "Escudos empilhados, Gul or Pass? e Auto-Play inteligente",
    part2Body1: "Com dois dados por rodada, cada turno permite dividir movimentos, formar escudos numéricos e cercar fugitivos.",
    part2Body2: "Casas seguras de Início e Estrela, capturas obrigatórias e cronômetro opcional (60/90/120s/Off) garantem partidas intensas até o segundo final.",
    part3Title: "Parte III: Pistas e as 12 Regras Oficiais",
    coreAimTitle: "Objetivo e Contagem de Casas",
    coreAimText: "Em 5-Way são 64 casas externas (0–63) + 5 coloridas + 1 Centro = 70 passos. Em 4-Way / 2-Way é um anel de 52 casas (0–50 abertas + 5 coloridas + 1 Centro = 57 passos). Quem colocar 4 peças no caminho colorido vence imediatamente.",
    tenRulesTitle: "As 12 Regras Oficiais",
    rules: [
      { num: 1, title: "Arenas 5-Way, 4-Way e Opção 2-Way", desc: "Dois jogos completos: 5-Way (5 jogadores) e 4-Way (4 jogadores + opção 2-Way). Vença colocando suas 4 peças no caminho colorido (ou centro)." },
      { num: 2, title: "Dois Dados, Toque Duplo e Regra dos 3 Casos", desc: "Divida os dados ou dê toque duplo numa peça ativa (com os dois dados livres) para avançar a soma. Entrar na reta final ou vencer com 1 dado é bloqueado em 3 casos: Peça Única, 4.ª peça externa (3 já dentro) ou dado restante sem jogada." },
      { num: 3, title: "Seis, Início Seguro e 6+6 Ilimitado", desc: "Um 6 tira 1 peça para a casa Inicial segura. Duplo 6 (6+6) dá turno extra sem limite de 3 seis." },
      { num: 4, title: "Captura, Turno Extra e Escudo 1x Local", desc: "Em casa aberta não segura, iguale ou supere o rival (myCount >= otherCount) para capturar e ganhar 1 rolagem extra; no modo Local/IA há 1 escudo via anúncio por partida." },
      { num: 5, title: "Lugares Seguros (Início e Estrela)", desc: "Casas de Início e Estrelas são imunes para todos os jogadores, além do caminho colorido, centro e base." },
      { num: 6, title: "Escudos em Pilha (2–4 peças)", desc: "2+ peças aliadas formam escudo que só cai diante de força igual ou superior." },
      { num: 7, title: "Captura Obrigatória (5-Way) e Salvamento", desc: "Regra 5-Way: se houver 2 capturas seguidas de dado único, ambas são obrigatórias mesmo havendo par/soma; senão basta 1 (incluindo capturas liberadas após o 1.º dado). Aviso nos 3 primeiros jogos e 2 salvamentos por anúncio a partir do 4.º." },
      { num: 8, title: "Centro (\"Gul or Pass?\")", desc: "Exige soma exata (56 em 4-Way / 69 em 5-Way). Com 1 corredor ativo na soma cheia, escolha GUL (+turno bônus) ou PASS (ficar seguro)." },
      { num: 9, title: "Lucky 7", desc: "Ativa apenas com 0 peças na pista aberta e ≥1 na base: 1+6, 2+5 ou 3+4 viram 6+6 + turno extra." },
      { num: 10, title: "Lucky Wish (4 Rolagens + Anúncio)", desc: "Opcional (exceto 6+6): definir ou alterar inicia contagem de 4 rolagens normais antes de um curto anúncio liberar a Estrela Dourada ✨ 1x por partida." },
      { num: 11, title: "Timer Opcional (Auto-Play)", desc: "60s, 90s, 120s ou Desligado. Ao zerar, executa jogada legal automática e escolhe PASS em Gul or Pass?." },
      { num: 12, title: "Sacrifício, Aliança e Fim T20", desc: "Perto de ~75%–80%, os rivais unem forças contra o líder até o desfecho instantâneo." }
    ],
    part5Title: "Parte IV: Perguntas Frequentes",
    faqs: [
      { q: "Qual a diferença de passos entre 5-Way e 4-Way?", a: "5-Way tem 70 passos (64 abertos 0–63 + 5 casa + 1 centro); 4-Way e 2-Way têm 57 passos (anel de 52 casas: 0–50 + 5 casa + 1 centro)." },
      { q: "Como funcionam voz, sussurros e músicas?", a: "Tanto 5-Way quanto 4-Way compartilham as mesmas 10 trilhas MP3 + upload local, sintetizador WebAudio de 20 vozes e 20 idiomas; com WebRTC ao vivo no 5-Way e Notas WAV (6,5s) + Sussurros Privados (Hidden/Transparent) no 4-Way." }
    ],
    tableHeaders: { feature: "Recurso", classic: "Ludo Clássico", dethroned: "Ludo Dethroned 5-Way & 4-Way", commentary: "Comentário" },
    tableRows: [
      { feature: "Modos & Pista", classic: "Só 4 jogadores", dethroned: "5-Way (70 passos) & 4-Way / 2-Way (57 passos)", commentary: "Do 1v1 ao combate de cinco impérios." },
      { feature: "Dados & Escudos", classic: "1 dado simples", dethroned: "2 dados + Pilha (myCount >= otherCount)", commentary: "Defesa e ataque numéricos." },
      { feature: "Voz & Música", classic: "Sem áudio avançado", dethroned: "WebRTC / Sussurros / 10 BGM MP3 + 20 idiomas", commentary: "Ecossistema social completo." }
    ],
    dispatch: {
      badge: "Carta do Criador • Despacho #01",
      title: "Por que criei Ludo Dethroned: parar quem já se achava campeão",
      teaser: "\"Não deixe o vencedor vencer\" — Trocamos a espera entediante por um seis por dois dados, alianças reais e salas de voz.",
      greeting: "Pessoal,",
      body1: "Não criei o Ludo Dethroned para lançar só mais um aplicativo comum de dados. Criei porque cansei de ver o Ludo antigo matar a emoção da mesa.",
      body2: "Todo mundo já passou por isso: esperar sua vez torcendo por um seis enquanto alguém com sorte dispara na frente sem que ninguém possa impedir.",
      body3: "Como escrevia Saadat Hasan Manto com verdade crua sobre a natureza humana, na mesa de jogo a gentileza acaba rápido quando o orgulho entra em cena. Todo mundo pensa a mesma coisa:",
      quote: "\"Jeetne wale ko match mat jeetne do.\"",
      quoteSub: "Não deixe quem está na frente passear até a vitória.",
      body4: "Reconstruímos tudo em cima dessa sensação: no 5-Way e no 4-Way (com opção 2-Way 1v1), jogamos com dois dados, capturas obrigatórias, Lucky 7, \"Gul or Pass?\" e voz ao vivo para provocar os amigos.",
      signoff: "Jogue forte, fique de olho no líder e nunca entregue uma coroa fácil — Shahbaz Yawer Khan"
    }
  },

  ru: {
    part1Title: "Часть I: Голый человеческий инстинкт: «Не дай победителю выиграть матч»",
    part1Subtitle: "Философия, длина треков (70 / 57 шагов) и 12 канонических правил Ludo Dethroned",
    part1Body1: "Говорят, Лудо — детская игра. Ложь. Вы поймёте человеческую природу лишь тогда, когда радостно собьёте лучшего друга за шаг до финиша.",
    part1Body2: "Обычное Лудо с одним кубиком и сгоранием третьей шестёрки обрекает игроков на скучное ожидание.",
    part1Body3: "Ludo Dethroned объединяет две игры: 5-Way (5 игроков) и 4-Way (4 игрока со встроенным режимом 2-Way 1v1). Главный закон: DON'T LET THE WINNER WIN THE MATCH!",
    part1Body4: "Когда лидер подходит к ~75%–80%, отстающие и ИИ временно объединяют давление, перехваты и жертвенные броски ради остановки лидера.",
    part2Title: "Часть II: Интенсивность формата T20 на двух кубиках",
    part2Subtitle: "Обязательный захват, щиты стеков, Gul or Pass? и таймер Auto-Play",
    part2Body1: "Два кубика каждый ход дают свободу делить шаги или выстраивать засады на открытых клетках.",
    part2Body2: "Безопасные клетки Старт и Звезда, щиты (myCount >= otherCount), правило одиночной фишки и таймер 60/90/120с/Off не дают игре застыть ни на секунду.",
    part3Title: "Часть III: Архитектура поля и 12 правил",
    coreAimTitle: "Цель и шаги маршрута",
    coreAimText: "В 5-Way маршрут состоит из 64 внешних клеток (0–63) + 5 цветных + 1 Центр = 70 шагов. В 4-Way и 2-Way внешний круг 52 клетки (0–50 открытых + 5 цветных + 1 Центр = 57 шагов). Побеждает первый, кто заведёт все 4 фишки на цветной путь.",
    tenRulesTitle: "12 официальных правил",
    rules: [
      { num: 1, title: "Арены 5-Way, 4-Way и 2-Way", desc: "Две игры: 5-Way (5 игроков) и 4-Way (4 игрока + режим 2-Way). 4 фишки на цветном пути (или в центре) приносят мгновенную победу." },
      { num: 2, title: "Два кубика, двойной тап и защита 3 случаев", desc: "Ходите по кубику или сделайте двойной тап по активной фишке (пока оба кубика целы) для общего спринта. Вход в дом и победа одним кубиком блокируются в 3 случаях: одинокая фишка, 4-я внешняя (3 уже внутри) или мёртвый второй кубик." },
      { num: 3, title: "Шестёрки и безлимит 6+6", desc: "Одна 6 выводит 1 фишку на безопасный Старт. Дубль 6+6 даёт бесконечные доп-ходы без штрафа за 3 шестёрки." },
      { num: 4, title: "Захват, переброс и 1x Локальный щит", desc: "На обычной клетке сбивайте при myCount >= otherCount и получайте переброс; в Локальной/ИИ-игре есть 1 реклама-щит за матч для спасения фишки." },
      { num: 5, title: "Безопасные клетки (Старт и Звезда)", desc: "Клетки Старта и Звезды безопасны для всех игроков, как и дом, центр и база." },
      { num: 6, title: "Щиты стеков (2–4 фишки)", desc: "2+ свои фишки на клетке образуют щит — пробить его можно лишь равным или большим числом фишек." },
      { num: 7, title: "Обязательный захват (5-Way) и спасение", desc: "По правилу 5-Way, если возможны 2 последовательных захвата по 1 кубику, обязательны ОБА даже при наличии пары/суммы; иначе 1 (включая захваченные ходы после 1-го кубика). Предупреждение в 1–3 матчах и 2 спасения за рекламу с 4-го матча." },
      { num: 8, title: "Центр (\"Gul or Pass?\")", desc: "Требует точного броска (56 в 4-Way / 69 в 5-Way). Для 1 бегуна открывается выбор GUL (+бонусный ход) или PASS (остаться на дорожке)." },
      { num: 9, title: "Lucky 7", desc: "Работает ТОЛЬКО при 0 фишек на открытом треке и ≥1 в базе: сумма 7 (1+6/2+5/3+4) становится 6+6 + доп-ход." },
      { num: 10, title: "Lucky Wish (4 броска + реклама)", desc: "По желанию (кроме 6+6): установка или смена запускает отсчёт 4 обычных бросков, после чего короткая реклама активирует Звезду ✨ 1 раз за матч." },
      { num: 11, title: "Таймер Auto-Play", desc: "60с, 90с, 120с или Выкл. По истечении система делает законный ход (и ставит PASS в Gul or Pass?)." },
      { num: 12, title: "Жертва, альянс и финиш T20", desc: "Около ~75%–80% соперники и ИИ временно блокируют лидера; при первой победе матч сразу завершается." }
    ],
    part5Title: "Часть IV: Частые вопросы",
    faqs: [
      { q: "Сколько шагов в 5-Way и 4-Way?", a: "В 5-Way: 64 внешние клетки (0–63) + 5 домашних + 1 центр = 70 шагов. В 4-Way / 2-Way: кольцо из 52 клеток (0–50 + 5 домашних + 1 центр = 57 шагов)." },
      { q: "Что есть в голосовом чате, музыке и синтезаторе?", a: "5-Way и 4-Way теперь используют одни и те же 10 MP3-треков + свой файл, 20 WebAudio-голосов и чат на 20 языках; также в 5-Way есть живой WebRTC, а в 4-Way — WAV-заметки (6.5с) и приватный шёпот (Hidden/Transparent)." }
    ],
    tableHeaders: { feature: "Функция", classic: "Обычное Лудо", dethroned: "Ludo Dethroned 5-Way & 4-Way", commentary: "Итог" },
    tableRows: [
      { feature: "Режимы и треки", classic: "Только 4 игрока", dethroned: "5-Way (70 шагов) и 4-Way / 2-Way (57 шагов)", commentary: "От 1v1 дуэли до битвы пяти сторон." },
      { feature: "Кубики и защита", classic: "1 кубик", dethroned: "2 кубика + Старт/Звезда + Щит стека", commentary: "Глубокая тактика и точный вход." },
      { feature: "Голос и аудио", classic: "Базовые звуки", dethroned: "WebRTC / WAV / Шёпот + 10 BGM MP3 + 20 языков", commentary: "Полная голосовая и звуковая система." }
    ],
    dispatch: {
      badge: "Письмо создателя • Выпуск #01",
      title: "Зачем я создал Ludo Dethroned: остановить оторвавшегося лидера",
      teaser: "«Не дай победителю выиграть матч» — почему скучное ожидание шестёрки надоело и как два кубика вернули азарт за стол.",
      greeting: "Друзья,",
      body1: "Я делал Ludo Dethroned не ради ещё одного обычного симулятора кубиков. Мне просто надоело, как старое Лудо медленно убивает живой азарт за столом.",
      body2: "Мы все играли в такие партии: ждёшь своей очереди, выпрашиваешь у экрана шестёрку, а один везунчик спокойно уходит в отрыв и доходит до финиша без всякой борьбы.",
      body3: "Саадат Хасан Манто честно писал о настоящей человеческой натуре — за игровой доской дежурные улыбки слетают мгновенно, и у каждого в голове звучит одна искренняя мысль:",
      quote: "«Jeetne wale ko match mat jeetne do.»",
      quoteSub: "Не давай лидеру спокойно забрать победу.",
      body4: "Поэтому в 5-Way и 4-Way (включая 2-Way 1v1) каждый ход летят два кубика, захват обязателен, работают щиты стеков, Lucky 7 и живые голосовые комнаты со шёпотом.",
      signoff: "Бросайте смело, следите за лидером и не отдавайте корону без боя — Шахбаз Явар Хан"
    }
  },

  zh: {
    part1Title: "第一部分：不是虚构，而是赤裸的人性本能：“绝不让领先者赢下比赛”",
    part1Subtitle: "Ludo Dethroned 5-Way 与 4-Way 双骰策略版的哲学解析与 12 条核心规则",
    part1Body1: "有人说飞行棋/Ludo 只是儿童游戏。这完全错了。直到你在棋盘上看着玩家在终点前合力拉下领先的朋友，你才真正看懂胜负本能。",
    part1Body2: "传统单骰 Ludo 只能祈求运气，连掷三个六还会被没收回合，让人昏昏欲睡。",
    part1Body3: "Ludo Dethroned 融合了两大模式：5-Way（5人战区）与 4-Way（4人竞技场，内置 2-Way 1v1 选项）。最高法则只有一条：DON'T LET THE WINNER WIN THE MATCH！",
    part1Body4: "一旦有人推进至 ~75%–80% 且有 2+ 枚棋子逼近终点，其余玩家与 AI 会临时协同施压、包抄截杀，将领跑者拉回基地。",
    part2Title: "第二部分：双骰驱动的 T20 快节奏对抗",
    part2Subtitle: "起始点与星格安全、堆叠护盾、Gul or Pass? 与智能自动托管",
    part2Body1: "传统版本一旦有人领先便无悬念。双骰机制让每回合的攻击、分拆走位与反杀几率翻倍。",
    part2Body2: "结合强制吃子惩罚、幸运 7（Lucky 7）、幸运许愿（Lucky Wish）以及 60/90/120 秒或关闭的自动计时器，第一名集齐 4 枚棋子回家的瞬间比赛立即结束。",
    part3Title: "第三部分：赛道步数结构与 12 条官方规则",
    coreAimTitle: "核心目标与步数结构",
    coreAimText: "5-Way 拥有 64 格开放外圈（0–63）+ 5 格彩色通道 + 1 格中心终点 = 70 步；4-Way 与 2-Way 共用 52 格环形外圈（0–50 开放步 + 5 格彩色通道 + 1 格中心 = 57 步）。首位将全部 4 枚棋子送入己方彩色回家通道即刻获胜。",
    tenRulesTitle: "12 条核心规则详解",
    rules: [
      { num: 1, title: "5-Way、4-Way 与 2-Way 战场", desc: "两大游戏模式：5-Way（5人）与 4-Way（4人，含内置 2-Way 对决）。率先将 4 枚棋子送入己方彩色回家道即刻胜利。" },
      { num: 2, title: "双骰、双击冲刺与三类满骰保护", desc: "每回合掷双骰：分步走子或在双骰均未使用时双击场上棋子直接合并冲刺。在三类情况（仅余1子、3子已进且第4子在外如6+4/6+2、或另骰无合法步）下，禁止仅用单骰进入回家道或获胜。" },
      { num: 3, title: "六点出击与无限双六", desc: "单个 6 出动 1 枚棋子至安全起点（无额外回合）。双 6（6+6）无限次奖励额外回合，取消三六作废惩罚。" },
      { num: 4, title: "吃子、重掷与单人1次护盾", desc: "非安全格满足 myCount >= otherCount 即可击退对手并获 1 次重掷；仅在本地/对阵AI模式中，被吃时每局可看 1 次激励广告保护棋子。" },
      { num: 5, title: "安全格（起点与星格）", desc: "外圈的起点格与星格对所有玩家完全安全，彩色通道、中心点与基地同样免疫攻击。" },
      { num: 6, title: "堆叠护盾（2–4枚棋子）", desc: "非安全格上 2+ 枚同色棋子组成护盾，对手需集齐等于或多于你的棋子数方可击破。" },
      { num: 7, title: "强制吃子（5-Way顺吃优先）与第4局挽救", desc: "遵循 5-Way 规则：若能连续两枚单骰各吃一次，即使另有合走或成对吃子也必须吃满 2 次；第一骰后新解锁的吃子同样必吃。第1–3局有提示，第4局起每局可看2次广告挽救惩罚。" },
      { num: 8, title: "中心终点 (\"Gul or Pass?\")", desc: "需精准点数抵达（4-Way 为 56 / 5-Way 为 69）。仅余 1 枚活跃棋子凭总和到达时，可选择 GUL（进入并获奖励回合）或 PASS（安全留在彩色通道并过牌）。" },
      { num: 9, title: "Lucky 7 反击机制", desc: "仅当开放赛道上 0 枚棋子且基地内至少剩 1 枚棋子时生效：1+6、2+5 或 3+4 立即转为 6+6 并附带额外回合。" },
      { num: 10, title: "Lucky Wish 许愿金星（4回合冷却+广告）", desc: "赛前或赛中可选点数（6+6 除外）：设定或修改后需经历 4 次正常掷骰冷却，之后看一段短广告即可每局激活 1 次金星 ✨。" },
      { num: 11, title: "可选回合计时器与托管", desc: "房主可选 60/90/120 秒或关闭。超时自动执行合法走法（并自动对 Gul or Pass? 选择 PASS）。" },
      { num: 12, title: "牺牲、临时联盟与即时结局", desc: "当领先者逼近 ~75%–80%，其余玩家与 AI 协同阻击；任一人完赛后全场按进度百分比排名。" }
    ],
    part5Title: "第四部分：常见问题解答",
    faqs: [
      { q: "5-Way 与 4-Way 的步数有何区别？", a: "5-Way 外圈 64 格（0–63）+ 5 格回家通道 + 1 中心 = 共 70 步；4-Way 与 2-Way 外环 52 格（0–50 开放步 + 5 回家格 + 1 中心 = 共 57 步）。" },
      { q: "游戏内语音房、私密耳语与音效合成有哪些功能？", a: "5-Way 与 4-Way 现已共享相同的 10 首官方 MP3 配乐加本地上传、20 种角色/动物 WebAudio 合成音效与 20 种语言语音；此外 5-Way 支持 WebRTC 实时通话，4-Way 支持 WAV 语音条（6.5 秒）与私密耳语（Hidden/Transparent）。" }
    ],
    tableHeaders: { feature: "特性", classic: "传统 Ludo", dethroned: "Ludo Dethroned 5-Way & 4-Way", commentary: "点评" },
    tableRows: [
      { feature: "人数与赛道", classic: "仅 4 人", dethroned: "5-Way (70步) & 4-Way / 2-Way (57步)", commentary: "兼顾 1v1 与五方混战。" },
      { feature: "双骰与护盾", classic: "单骰随机", dethroned: "双骰 + 起点星格安全 + 堆叠盾", commentary: "可分拆也可合力破阵。" },
      { feature: "语音与音频", classic: "基础提示音", dethroned: "WebRTC / 私密耳语 / 10 BGM MP3 + 20语种", commentary: "自带压限闪避的专业音频系统。" }
    ],
    dispatch: {
      badge: "开发者来信 • 第 01 期",
      title: "我为什么做 Ludo Dethroned：别让领跑者轻松夺冠",
      teaser: "“绝不让领先者赢下比赛”——告别苦等一点六的无聊，用双骰子、真实同盟与语音房重新点燃桌面激情。",
      greeting: "各位朋友，",
      body1: "我开发 Ludo Dethroned 不是为了再做一个平庸的骰子应用，而是因为看腻了传统 Ludo 把整桌人的热情慢慢耗光。",
      body2: "大家都经历过那种局：苦等半天轮到自己，求着屏幕摇出一个六，而某个运气好的人一路绝尘，别人只能眼睁睁看着他赢。",
      body3: "正如作家曼托笔下最真实的人性：只要胜负与面子摆上桌面，客套很快就会消失，每个人心里其实都有同一个念头：",
      quote: "“Jeetne wale ko match mat jeetne do.”",
      quoteSub: "别让领先的人舒舒服服带走胜利。",
      body4: "于是我们在 5-Way 与 4-Way（含 2-Way 单挑）里改成每回合双骰，加入强制吃子、堆叠护盾、Lucky 7 救援，以及能实时说笑与密谋的语音房。",
      signoff: "大胆去掷，盯紧头名，绝不白白让出王冠——Shahbaz Yawer Khan"
    }
  },

  ja: {
    part1Title: "第1部：フィクションではない人間の本能「勝者を勝たせるな」",
    part1Subtitle: "Ludo Dethroned 5-Way & 4-Way 2ダイス版の哲学と12の公式ルール",
    part1Body1: "ルドーを子供向けのボードゲームと言うのは誤りです。ゴール寸前の仲間を笑顔で引きずり下ろす瞬間にこそ、人間の勝負本能が表れます。",
    part1Body2: "従来の1ダイス式ルドーでは、3連続の6でペナルティを受け、ただ順番を待つだけの単調な展開になりがちでした。",
    part1Body3: "Ludo Dethroned は 5-Way（5人戦）と 4-Way（4人戦・2-Way 1v1オプション内蔵）の2モードを搭載。「DON'T LET THE WINNER WIN THE MATCH!」が絶対の鉄則です。",
    part1Body4: "誰かが進行率約75%〜80%に近づくと、他のプレイヤーとAIが一時的に連携して前線の駒を包囲し、ベースへ引き戻します。",
    part2Title: "第2部：2ダイスが生むT20短期決戦の緊張感",
    part2Subtitle: "スタート・スター安全マス、スタック防衛、Gul or Pass? と自動タイマー",
    part2Body1: "毎ターン2つのサイコロを振ることで、駒の分割移動や強固な防御、一斉攻撃など多彩な戦略が生まれます。",
    part2Body2: "強制キャプチャやLucky 7、オプションタイマー（60/90/120秒/Off）により、誰かが4駒をホームパスへ入れた瞬間に決着します。",
    part3Title: "第3部：トラック構成と12の公式ルール",
    coreAimTitle: "目的とトラック歩数",
    coreAimText: "5-Wayは外周64マス（0–63）＋ホームパス5マス＋中央1マス＝全70ステップ。4-Way（および2-Way）は52マス外周リング（0–50＋ホームパス5＋中央1＝全57ステップ）。先に全4駒を自色ホームパスに入れたプレイヤーの即勝利です。",
    tenRulesTitle: "12の公式ルール",
    rules: [
      { num: 1, title: "5-Way・4-Way・2-Wayアリーナ", desc: "5人用5-Wayと4人用4-Way（2-Way内蔵）の2つのゲーム。4駒すべてをホームパス（または中央）へ入れた時点で勝利確定。" },
      { num: 2, title: "2ダイス・ダブルタップ疾走＆3種ホーム保護", desc: "1つずつ進めるか、両ダイス未使用時に盤上の駒をダブルタップして合算スプリント可能。単独駒・4つ目の外駒（3駒がホーム内）・残り目が死に目の3ケースでは片方の目だけのホーム進入や勝利は禁止。" },
      { num: 3, title: "6の出目と無制限ダブル6", desc: "単独の6で1駒を安全なスタートマスへ配置（追加ターンなし）。6+6のゾロ目は回数無制限で追加ターン獲得。" },
      { num: 4, title: "捕獲・リロール＆ローカル1回シールド", desc: "通常マスで myCount >= otherCount なら敵駒をベースへ戻し1回リロール。ローカル／VS AI戦限定で1試合1回、動画広告で自駒を守れます。" },
      { num: 5, title: "安全マス（スタート＆スター）", desc: "スタートマスとスターマスは全プレイヤー共通の安全地帯です。" },
      { num: 6, title: "スタック防衛（2〜4駒）", desc: "同じ色の駒が2つ以上重なるとシールドになり、相手も同数以上でなければ崩せません。" },
      { num: 7, title: "強制捕獲（5-Way優先）＆第4戦以降の救済", desc: "5-Wayルール：1投目で捕獲後2投目でも捕獲できる2連続単目捕獲は、ペアや合算があっても2回とも必須（それ以外は1回、1投目後に開いた捕獲も必須）。4戦目以降は各試合2回まで広告救済あり。" },
      { num: 8, title: "中央ホーム (\"Gul or Pass?\")", desc: "4-Wayは56・5-Wayは69へぴったりの目で到達。単独駒のフル合計到達時はGUL（完了＋ボーナス）かPASS（安全待機）を選べます。" },
      { num: 9, title: "Lucky 7 逆転ルール", desc: "外周に0駒かつベースに1駒以上残っている場合のみ、1+6・2+5・3+4が即座に6+6＋追加ターンへ変換されます。" },
      { num: 10, title: "Lucky Wish（4ロール待機＋広告）", desc: "任意設定（6+6不可）：設定または変更すると通常ロール4回の待機カウントが開始し、解除後に短い広告視聴で1試合1回発動できます。" },
      { num: 11, title: "任意ターンタイマー", desc: "60/90/120秒またはOff。時間切れ時は自動で合法手を実行し、Gul or Pass? はPASS処理されます。" },
      { num: 12, title: "犠牲と一時同盟・即決着", desc: "首位が75%〜80%に達すると全員で阻止へ動き、1位が決まると進捗率で順位が決定します。" }
    ],
    part5Title: "第4部：よくある質問",
    faqs: [
      { q: "5-Wayと4-Wayのステップ数の違いは？", a: "5-Wayは全70ステップ（0–63＋5＋1）、4-Way/2-Wayは52マス外周リング（0–50＋5＋1＝全57ステップ）です。" },
      { q: "ボイスルーム、秘密のささやき、BGM・シンセ機能は？", a: "5-Wayと4-Wayの両方が同じ10曲のMP3 BGM＋ローカル曲読み込み、20種WebAudioシンセ、20言語チャットを共有し、5-WayはWebRTCライブ通話、4-WayはWAVボイスノート（6.5秒）＆プライベート・ウィスパー（Hidden/Transparent）を搭載しています。" }
    ],
    tableHeaders: { feature: "機能", classic: "従来のルドー", dethroned: "Ludo Dethroned 5-Way & 4-Way", commentary: "解説" },
    tableRows: [
      { feature: "人数と歩数", classic: "4人のみ", dethroned: "5-Way (70歩) & 4-Way / 2-Way (57歩)", commentary: "1対1から5人乱戦まで対応。" },
      { feature: "ダイスと守り", classic: "1ダイス", dethroned: "2ダイス + スタート/スター安全 + スタック盾", commentary: "高い戦略性と正確なゴール計算。" },
      { feature: "音声と音楽", classic: "簡易SEのみ", dethroned: "WebRTC / ウィスパー / 10曲BGM + 20言語音声", commentary: "ダッキング機能付きオーディオ設計。" }
    ],
    dispatch: {
      badge: "開発者の手紙 • Dispatch #01",
      title: "なぜ Ludo Dethroned を作ったのか：独走を止めるために",
      teaser: "「勝者を勝たせるな」— 6を祈り続ける退屈な展開を終わらせ、2ダイスとボイスルームで盤上の熱気を取り戻した話。",
      greeting: "仲間の皆さんへ、",
      body1: "世の中に普通のサイコロアプリを増やすために Ludo Dethroned を作ったわけではありません。昔ながらのルドーがテーブルの熱を冷ましていくのに飽き飽きしたからです。",
      body2: "誰もがあの退屈を知っています。画面に6を願いながら順番を待ち続け、運のいい一人がそのまま誰にも止められずゴールする展開を。",
      body3: "サアダット・ハサン・マントーが人間の本音を飾らず描いたように、盤面でプライドが懸かれば建前は消え、みんなの胸に同じ本音が浮かびます。",
      quote: "「Jeetne wale ko match mat jeetne do.」",
      quoteSub: "先頭を走る相手を楽にゴールさせるな。",
      body4: "だから 5-Way と 4-Way（2-Way 1v1内蔵）の両方を2ダイス化し、強制捕獲・スタック盾・Lucky 7・ボイスルームで笑いながら駆け引きできる形に作り直しました。",
      signoff: "思いきり振って、トップを狙い撃て。王冠を簡単に渡すな — Shahbaz Yawer Khan"
    }
  },

  tr: {
    part1Title: "Bölüm I: Kurgu Değil, Saf İnsan İçgüdüsü: \"Kazananın Kazanmasına İzin Verme\"",
    part1Subtitle: "Ludo Dethroned 5-Way & 4-Way Çift Zar Felsefesi, Pist Matematiği ve 12 Resmi Kural",
    part1Body1: "Ludo'nun sadece bir çocuk oyunu olduğunu söylerler. Tam bir yalan. En yakın arkadaşını bitiş çizgisine bir adım kala tahttan indirmenin keyfini görmeden insan doğasını tanıyamazsın.",
    part1Body2: "Tek zarlı klasik Ludo'da oyuncular üç altı gelince turlarını kaybeder ve sadece şansa boyun eğer.",
    part1Body3: "Ludo Dethroned iki ayrı arenayı birleştirir: 5-Way (5 oyuncu) ve 4-Way (içinde 2-Way 1v1 seçeneği bulunan 4 oyuncu modu). Tek kural: DON'T LET THE WINNER WIN THE MATCH!",
    part1Body4: "Bir oyuncu ~%75–%80 ilerlemeye ulaştığında gerideki rakipler ve yapay zeka geçici baskı kurup lideri üssüne geri gönderir.",
    part2Title: "Bölüm II: Çift Zar ile T20 Hızında Taktik Savaş",
    part2Subtitle: "Güvenli kareler, Yığın kalkanları, Gul or Pass? ve Auto-Play zamanlayıcı",
    part2Body1: "Her tur iki zar atarak taşları bölüştürebilir, ikili kalkan kurabilir veya lideri tuzağa düşürebilirsin.",
    part2Body2: "Zorunlu yeme cezası, Lucky 7, Lucky Wish ve 60/90/120sn/Kapalı otomatik oynatma ile ilk bitiren anında maçı sonlandırır.",
    part3Title: "Bölüm III: Pist Adımları ve 12 Kanonik Kural",
    coreAimTitle: "Amaç ve Kare Sayıları",
    coreAimText: "5-Way 64 açık dış kare (0–63) + 5 renkli ev yolu + 1 Merkez = 70 adım sunar. 4-Way ve 2-Way 52 karelik dış halkada 0–50 açık adım + 5 ev yolu + 1 Merkez = 57 adımdır. 4 taşını renkli yoluna sokan ilk oyuncu anında kazanır.",
    tenRulesTitle: "12 Resmi Kural",
    rules: [
      { num: 1, title: "5-Way, 4-Way ve 2-Way Arenaları", desc: "5-Way (5 oyuncu) ve 4-Way (4 oyuncu + dahili 2-Way 1v1 seçeneği). 4 taşı renkli eve ulaştıran ilk kişi kazanır." },
      { num: 2, title: "Çift Zar, Çift Dokunuş ve 3 Durum Koruması", desc: "Zarları bölün veya iki zar da duruyorken aktif taşa çift dokunarak toplam depar atın. Diğer zar boşta kalıyorsa tek zarla renkli yola/merkeze girmek veya kazanmak 3 durumda yasaktır: Tek Taş, 3'ü içerideyken 4. Dış Taş veya ölü kalan zar." },
      { num: 3, title: "Altı, Başlangıç ve Sınırsız 6+6", desc: "Tek 6, 1 taşı güvenli Başlangıca çıkarır. Çift 6 (6+6) sınırsız ekstra tur verir; 3 altı iptali yoktur." },
      { num: 4, title: "Yeme, Yeniden Atış ve 1x Yerel Kalkan", desc: "Güvensiz karede myCount >= otherCount ise rakip taşları üsse gönderip 1 ek atış kazanırsın; Yerel / AI maçlarında saldırıya uğrayan taşı 1x reklamla koruyabilirsin." },
      { num: 5, title: "Güvenli Yerler (Başlangıç & Yıldız)", desc: "Başlangıç kareleri ve Yıldız kareleri tüm oyuncular için güvenlidir." },
      { num: 6, title: "Yığın Kalkanları (2–4 taş)", desc: "Aynı renkten 2+ taş kalkan oluşturur; kırılması için en az aynı sayıda taşla saldırı gerekir." },
      { num: 7, title: "Zorunlu Yeme (5-Way) & 4. Maç Kurtarma", desc: "5-Way kuralı: 2 ardışık tek-zar yeme mümkünse toplam/çift seçenek olsa bile İKİSİ de zorunludur; değilse 1 (ilk zardan sonra açılan yemeler dahil). İlk 3 maç uyarı, 4. maçtan itibaren maç başı 2x reklamla kurtarma vardır." },
      { num: 8, title: "Merkez Ev (\"Gul or Pass?\")", desc: "Tam atış gerekir (4-Way 56 / 5-Way 69). Tek taş tam toplamla vardığında GUL (bitir + ek tur) veya PASS (yolda kal) seçilir." },
      { num: 9, title: "Lucky 7", desc: "Açık pistte 0 taş ve üste en az 1 taş varken 1+6, 2+5 veya 3+4 gelirse anında 6+6 + Ekstra Tur olur." },
      { num: 10, title: "Lucky Wish (4 Atış Bekleme + Reklam)", desc: "İsteğe bağlı (6+6 hariç): belirlemek veya değiştirmek 4 normal atış bekleme başlatır; ardından kısa reklamla Altın Yıldız ✨ maçta 1 kez kullanılır." },
      { num: 11, title: "İsteğe Bağlı Zamanlayıcı (Auto-Play)", desc: "60/90/120sn veya Kapalı. Süre bitince yasal hamle otomatik oynanır (Gul or Pass? PASS geçilir)." },
      { num: 12, title: "Fedakarlık, İttifak ve T20 Bitiş", desc: "%75–%80 civarında takipçiler ve yapay zeka lideri durdurmak için baskı kurar." }
    ],
    part5Title: "Bölüm IV: Sıkça Sorulan Sorular",
    faqs: [
      { q: "5-Way ile 4-Way adım farkı nedir?", a: "5-Way 70 adımdır (0–63 açık + 5 ev + 1 merkez); 4-Way ve 2-Way 52 kare dış halkada 57 adımdır (0–50 açık + 5 ev + 1 merkez)." },
      { q: "Sesli oda, fısıltı, müzik ve sentezleyici nasıl çalışır?", a: "Hem 5-Way hem de 4-Way aynı 10 BGM MP3 parçasını + özel müzik yüklemeyi, 20 WebAudio sentezini ve 20 dili paylaşır; ayrıca 5-Way'de canlı WebRTC oda, 4-Way'de WAV notları (6.5sn) ve Hidden/Transparent fısıltı bulunur." }
    ],
    tableHeaders: { feature: "Özellik", classic: "Klasik Ludo", dethroned: "Ludo Dethroned 5-Way & 4-Way", commentary: "Yorum" },
    tableRows: [
      { feature: "Modlar ve Adımlar", classic: "Yalnız 4 Oyuncu", dethroned: "5-Way (70 Adım) & 4-Way / 2-Way (57 Adım)", commentary: "1v1'den 5'li kaosa tam taktik." },
      { feature: "Zar ve Kalkan", classic: "Tek Zar", dethroned: "Çift Zar + Başlangıç/Yıldız + Yığın", commentary: "Sayısal üstünlük temelli savaş." },
      { feature: "Ses ve Müzik", classic: "Temel Efektler", dethroned: "WebRTC / WAV / Gizli Fısıltı + 10 BGM MP3 + 20 Dil", commentary: "Ses bastırmalı profesyonel motor." }
    ],
    dispatch: {
      badge: "Geliştiriciden Mektup • Bülten #01",
      title: "Ludo Dethroned'u Neden Yaptım: Kaçan Lideri Durdurmak İçin",
      teaser: "\"Kazananın kazanmasına izin verme\" — Boşuna altı bekleme devrini kapatıp çift zar, ittifaklar ve sesli odalarla oyunu nasıl canlandırdık.",
      greeting: "Dostlarım,",
      body1: "Ludo Dethroned'u internete sıradan bir zar uygulaması daha koymak için yapmadım. Eski Ludo oyunlarının masadaki heyecanı yavaşça söndürmesinden sıkıldığım için yaptım.",
      body2: "Hepimiz o sıkıcı maçları oynadık: sıranı bekleyip ekrandan bir altı dilenirken şanslı bir oyuncunun elini kolunu sallayarak bitişe yürümesini izlemek zorunda kalırsın.",
      body3: "Saadat Hasan Manto'nun insan doğasını filtresiz anlattığı gibi, oyun masasında gurur işin içine girince kibarlık hemen biter ve herkes içinden aynı şeyi söyler:",
      quote: "\"Jeetne wale ko match mat jeetne do.\"",
      quoteSub: "Önde gidenin maçı kolayca kapatmasına izin verme.",
      body4: "Bu yüzden hem 5-Way hem 4-Way (içindeki 2-Way 1v1 ile) modlarını çift zara çevirdik; zorunlu yeme, Lucky 7 ve sesli odalarla gerçek masa rekabetini geri getirdik.",
      signoff: "Cesur at, lideri gözden kaçırma ve kimseye bedava taç verme — Shahbaz Yawer Khan"
    }
  },

  fa: {
    part1Title: "بخش اول: نه افسانه، بلکه غریزه خالص انسان: «نگذارید برنده مسابقه را ببرد»",
    part1Subtitle: "فلسفه، ساختار مسیرها (۷۰ و ۵۷ گام) و ۱۲ قانون رسمی بازی Ludo Dethroned",
    part1Body1: "می‌گویند منچ/لودو فقط بازی کودکان است؛ دروغی محض. تا زمانی که کسی را در آستانه پیروزی به عقب نکشیده باشید، طبیعت انسان را نشناخته‌اید.",
    part1Body2: "لودوی سنتی با یک تاس و سوختن جفتِ شش سوم، بازی را به انتظار کسل‌کننده تبدیل می‌کند.",
    part1Body3: "Ludo Dethroned دو میدان نبرد دارد: 5-Way (۵ نفره) و 4-Way (۴ نفره همراه با گزینه داخلی 2-Way دو نفره). قانون اصلی یکی است: DON'T LET THE WINNER WIN THE MATCH!",
    part1Body4: "هرگاه بازیکنی به حدود ۷۵ تا ۸۰ درصد پیشرفت برسد، رقبا و هوش مصنوعی فشار موقت و شکارهای تاکتیکی را برای توقف او هماهنگ می‌کنند.",
    part2Title: "بخش دوم: هیجان سریع T20 با دو تاس",
    part2Subtitle: "سپرهای چندتایی، انتخاب Gul or Pass? و تایمر خودکار",
    part2Body1: "با دو تاس در هر نوبت، آزادی تقسیم حرکت یا شکستن سپرهای حریف در دستان شماست.",
    part2Body2: "خانه‌های امن شروع و ستاره، شکار اجباری، شانس ۷ و تایمرهای ۶۰/۹۰/۱۲۰ ثانیه بازی را تا آخرین لحظه داغ نگه می‌دارند.",
    part3Title: "بخش سوم: معماری مسیر و ۱۲ قانون رسمی",
    coreAimTitle: "هدف اصلی و تعداد خانه‌ها",
    coreAimText: "در نسخه 5-Way مسیر ۶۴ خانه بیرونی (۰ تا ۶۳) + ۵ خانه رنگی + ۱ مرکز = ۷۰ گام است. در نسخه 4-Way و 2-Way حلقه بیرونی ۵۲ خانه است (۰ تا ۵۰ گام باز + ۵ خانه رنگی + ۱ مرکز = ۵۷ گام). اولین نفری که هر ۴ مهره را به مسیر رنگی برساند فوراً برنده می‌شود.",
    tenRulesTitle: "۱۲ قانون اصلی Ludo Dethroned",
    rules: [
      { num: 1, title: "میدان‌های 5-Way، 4-Way و 2-Way", desc: "دو بازی کامل: ۵ نفره و ۴ نفره (با حالت ۲ نفره). رساندن ۴ مهره به مسیر رنگی پیروزی فوری می‌آورد." },
      { num: 2, title: "دو تاس، دو ضربه و محافظت ۳ حالته", desc: "مهره‌ها را جدا حرکت دهید یا با دو بار لمس مهره فعال (وقتی هر دو تاس مانده) با مجموع حرکت کنید. ورود یا برد با تک‌تاس در ۳ حالت مسدود است: تک‌مهره، مهره چهارم بیرونی (با ۳ مهره در خانه)، یا تاس دوم بلااستفاده." },
      { num: 3, title: "شش آوردن و جفت شش نامحدود", desc: "تک شش ۱ مهره را روی خانه امن شروع می‌گذارد. جفت شش (۶+۶) نوبت اضافی نامحدود می‌دهد." },
      { num: 4, title: "شکار، پرتاب دوباره و سپر ۱ بار محلی", desc: "در خانه غیر امن با myCount >= otherCount همه مهره‌های حریف برمی‌گردند و ۱ پرتاب جایزه می‌گیرید؛ در بازی آفلاین / AI یک بار تبلیغ سپر برای نجات مهره فعال است." },
      { num: 5, title: "خانه‌های امن (شروع و ستاره)", desc: "همه خانه‌های شروع و ستاره برای تمام بازیکنان امن هستند." },
      { num: 6, title: "سپر دسته‌ای (۲ تا ۴ مهره)", desc: "۲ یا چند مهره هم‌رنگ سپر می‌سازند و فقط با تعداد برابر یا بیشتر شکسته می‌شوند." },
      { num: 7, title: "شکار اجباری (قانون 5-Way) و نجات", desc: "قانون 5-Way: اگر ۲ شکار پیاپی با تک‌تاس ممکن باشد هر ۲ اجباری است؛ وگرنه ۱ شکار (از جمله شکار بازشده پس از تاس اول). فرار به مسیر رنگی هم باعث جریمه است؛ ۳ بازی اول هشدار و از بازی ۴ به بعد ۲ بار نجات با تبلیغ دارد." },
      { num: 8, title: "خانه مرکزی (\"Gul or Pass?\")", desc: "نیازمند عدد دقیق (۵۶ در 4-Way / ۶۹ در 5-Way). برای تک‌مهره می‌توانید GUL (ورود + جایزه) یا PASS (ماندن امن در مسیر) را بزنید." },
      { num: 9, title: "شانس ۷ (Lucky 7)", desc: "فقط وقتی ۰ مهره در مسیر باز و حداقل ۱ مهره در پایگاه دارید، جمع ۷ (۱+۶، ۲+۵، ۳+۴) به ۶+۶ + نوبت اضافی تبدیل می‌شود." },
      { num: 10, title: "آرزوی شانس (۴ نوبت انتظار + تبلیغ)", desc: "اختیاری (به‌جز ۶+۶): تنظیم یا تغییر آن شمارش ۴ پرتاب عادی را شروع می‌کند و سپس با یک تبلیغ کوتاه ستاره طلایی ✨ یک بار فعال می‌شود." },
      { num: 11, title: "تایمر اختیاری و Auto-Play", desc: "۶۰، ۹۰، ۱۲۰ ثانیه یا خاموش؛ در پایان زمان بازی به‌طور خودکار حرکت قانونی را انجام می‌دهد." },
      { num: 12, title: "فداکاری، اتحاد موقت و پایان T20", desc: "در پیشرفت ~۷۵٪–۸۰٪، حریفان و هوش مصنوعی برای توقف پیشتاز متحد می‌شوند." }
    ],
    part5Title: "بخش چهارم: پرسش‌های متداول",
    faqs: [
      { q: "تفاوت گام‌های 5-Way و 4-Way چیست؟", a: "5-Way دارای ۷۰ گام (۶۴ باز + ۵ خانه + ۱ مرکز) و 4-Way / 2-Way دارای ۵۷ گام (حلقه ۵۲ تایی ۰–۵۰ + ۵ خانه + ۱ مرکز) است." },
      { q: "اتاق صوتی، نجوای خصوصی و موسیقی بازی چگونه است؟", a: "هر دو نسخه 5-Way و 4-Way اکنون همان ۱۰ آهنگ MP3 + آپلود آهنگ شخصی، سینت سایزر ۲۰ شخصیت و چت ۲۰ زبانه را دارند؛ همچنین 5-Way تماس زنده WebRTC و 4-Way پیام صوتی WAV و نجوای خصوصی (Hidden/Transparent) ارائه می‌دهد." }
    ],
    tableHeaders: { feature: "ویژگی", classic: "لودوی سنتی", dethroned: "Ludo Dethroned 5-Way & 4-Way", commentary: "نقد" },
    tableRows: [
      { feature: "حالت‌ها و مسیر", classic: "فقط ۴ نفره", dethroned: "5-Way (۷۰ گام) و 4-Way / 2-Way (۵۷ گام)", commentary: "از دوئل ۱ به ۱ تا نبرد ۵ امپراتوری." },
      { feature: "تاس و دفاع", classic: "یک تاس", dethroned: "دو تاس + سپر دسته‌ای", commentary: "تاکتیک عمیق و ورود دقیق." },
      { feature: "صدا و چت", classic: "ساده", dethroned: "WebRTC / نجوای خصوصی / ۱۰ آهنگ MP3 + ۲۰ زبان", commentary: "سیستم صوتی پیشرفته با کنترل هر صندلی." }
    ],
    dispatch: {
      badge: "نامه سازنده • شماره ۰۱",
      title: "چرا Ludo Dethroned را ساختم: برای متوقف کردن نفر اول",
      teaser: "«نگذارید برنده مسابقه را ببرد» — پایان انتظار کسل‌کننده برای شش، با دو تاس، اتحادهای واقعی و اتاق‌های صوتی.",
      greeting: "دوستان من،",
      body1: "من Ludo Dethroned را فقط برای ساختن یک اپلیکیشن تکراری دیگر نساختم؛ چون از اینکه می‌دیدم بازی‌های قدیمی هیجان جمع را می‌کشند خسته شده بودم.",
      body2: "همه ما آن دست‌های خسته‌کننده را دیده‌ایم که منتظر شش می‌مانید و یک نفر با شانس جلو می‌افتد و کسی زورش به متوقف کردنش نمی‌رسد.",
      body3: "همانطور که سعادت حسن منتو بی‌پرده از غریزه واقعی آدم‌ها می‌نوشت، سر میز بازی تعارف‌ها خیلی زود کنار می‌رود و همه در دل یک جمله را تکرار می‌کنند:",
      quote: "«Jeetne wale ko match mat jeetne do.»",
      quoteSub: "نگذارید نفر پیشتاز به راحتی برنده شود.",
      body4: "به همین خاطر در هر دو بازی 5-Way و 4-Way (با حالت 2-Way)، دو تاس، شکار اجباری، شانس ۷ و اتاق‌های صوتی زنده را کنار هم گذاشتیم.",
      signoff: "با جرات تاس بریزید، حواستان به نفر اول باشد و تاج را مفت ندهید — شهباز یاور خان"
    }
  },

  bn: {
    part1Title: "প্রথম অংশ: কল্পনা নয়, মানুষের আসল প্রবৃত্তি: \"বিজয়ীকে ম্যাচ জিততে দিও না\"",
    part1Subtitle: "Ludo Dethroned 5-Way ও 4-Way ডাবল ডাইস সংস্করণের দর্শন ও ১২টি নিয়ম",
    part1Body1: "লোকে বলে লুডু নাকি শুধুই বাচ্চাদের খেলা। ডাহা মিথ্যে কথা! বন্ধুকে জয়ের ঠিক আগে বেসে ফেরত পাঠানোর আনন্দ না দেখলে মানুষের মন বোঝা যায় না।",
    part1Body2: "প্রথাগত এক-ডাইস লুডুতে তিন ছক্কা পড়লে চাল বাতিল হয় এবং পুরো খেলা ভাগ্যের ওপর ঝুলে থাকে।",
    part1Body3: "Ludo Dethroned-এ দুটি গেম রয়েছে: 5-Way (৫ জন) এবং 4-Way (৪ জন, যার ভেতরে 2-Way 1v1 অপশন আছে)। মূল মন্ত্র একটিই: DON'T LET THE WINNER WIN THE MATCH!",
    part1Body4: "কেউ ~৭৫%–৮০% অগ্রগতির কাছে পৌঁছালেই বাকি খেলোয়াড় ও AI মিলে সাময়িক চাপ ও শিকারের মাধ্যমে লিডারকে থামায়।",
    part2Title: "দ্বিতীয় অংশ: ডাবল ডাইসে T20 গতির লড়াই",
    part2Subtitle: "নিরাপদ স্টার্ট ও স্টার ঘর, স্ট্যাক শিল্ড এবং অটো-প্লে টাইমার",
    part2Body1: "প্রতি চালে দুটি ছক্কা থাকায় চাল ভাগ করা, জোড়া দেয়াল তৈরি এবং শত্রুকে ধরা সহজ হয়।",
    part2Body2: "বাধ্যতামূলক কাটার শাস্তি, লাকি ৭, লাকি উইশ ও ৬০/৯০/১২০ সেকেন্ড টাইমার পুরো ম্যাচকে শেষ মুহূর্ত পর্যন্ত উত্তেজনাপূর্ণ রাখে।",
    part3Title: "তৃতীয় অংশ: ট্র্যাকের হিসাব ও ১২টি নিয়ম",
    coreAimTitle: "মূল লক্ষ্য ও ধাপ",
    coreAimText: "5-Way লুডুতে ৬৪টি বাইরের ঘর (০–৬৩) + ৫টি রঙিন হোম + ১টি কেন্দ্র = ৭০ ধাপ। 4-Way ও 2-Way লুডুতে ৫২ ঘরের বাইরের রিং (০–৫০ খোলা ধাপ + ৫টি রঙিন হোম + ১টি কেন্দ্র = ৫৭ ধাপ)। প্রথমে ৪টি গুটি রঙিন হোম পাথে তুললেই তাৎক্ষণিক জয়।",
    tenRulesTitle: "১২টি মূল নিয়ম",
    rules: [
      { num: 1, title: "5-Way, 4-Way ও 2-Way ময়দান", desc: "৫ জন ও ৪ জনের দুটি গেম (সাথে ২ জনের অপশন)। ৪টি গুটি হোম পাথে তুললেই ম্যাচ শেষ ও জয় নিশ্চিত।" },
      { num: 2, title: "দুটি ডাইস, ডাবল-ট্যাপ স্প্রিন্ট ও ৩-কেস গার্ড", desc: "আলাদা ডাইসে চলুন অথবা উভয় ডাইস বাকি থাকলে সক্রিয় গুটিতে ডাবল-ট্যাপ করে মোট যোগফলে এগোন। তবে অন্য ডাইস অব্যবহৃত থাকলে ৩ ক্ষেত্রে ১ ডাইস দিয়ে হোম প্রবেশ/জয় বন্ধ: একা রানার, ৩টি ভেতরে থাকা অবস্থায় ৪র্থ বাইরের গুটি, বা অচল অবশিষ্ট ডাইস।" },
      { num: 3, title: "ছক্কা ও অসীম ডাবল-৬", desc: "একটি ৬ নিরাপদ স্টার্টে গুটি নামায়। ডাবল ৬ (৬+৬) সীমাহীন বোনাস চাল দেয়।" },
      { num: 4, title: "শিকার, রি-রোল ও ১x লোকাল শিল্ড", desc: "নন-সেফ ঘরে myCount >= otherCount হলে বিপক্ষের সব গুটি বেসে ফেরে ও ১টি বোনাস চাল মেলে; অফলাইন/AI ম্যাচে আক্রান্ত গুটি বাঁচাতে ম্যাচে ১ বার বিজ্ঞাপন শিল্ড পাওয়া যায়।" },
      { num: 5, title: "নিরাপদ স্থান (স্টার্ট ও স্টার)", desc: "সব স্টার্ট ও স্টার ঘর সবার জন্য নিরাপদ, পাশাপাশি নিজের হোম পাথ, কেন্দ্র ও বেস।" },
      { num: 6, title: "স্ট্যাক শিল্ড (২–৪ গুটি)", desc: "একই রঙের ২+ গুটি ঢাল বানায়; ভাঙতে হলে সমান বা বেশি গুটি নিয়ে আক্রমণ করতে হবে।" },
      { num: 7, title: "বাধ্যতামূলক শিকার (5-Way নিয়ম) ও সেভ", desc: "5-Way নিয়ম: পরপর ২টি সিঙ্গেল-ডাইস শিকার সম্ভব হলে পেয়ার/মোট অপশন থাকলেও ২টিই বাধ্যতামূলক; নতুবা ১টি (ডাইস ১-এর পর খোলা নতুন শিকারসহ)। প্রথম ৩ ম্যাচে সতর্কবার্তা এবং ম্যাচ ৪+ থেকে ২ বার বিজ্ঞাপনে সেভ অপশন থাকে।" },
      { num: 8, title: "সেন্টার হোম (\"Gul or Pass?\")", desc: "সঠিক সংখ্যা (4-Way-তে ৫৬ / 5-Way-তে ৬৯) দরকার। একা গুটি পূর্ণ যোগফলে পৌঁছালে GUL বা PASS বেছে নেওয়া যায়।" },
      { num: 9, title: "লাকি ৭", desc: "খোলা ট্র্যাকে ০ গুটি এবং বেসে অন্তত ১টি গুটি থাকলেই ১+৬, ২+৫ বা ৩+৪ সঙ্গে সঙ্গে ৬+৬ ও অতিরিক্ত চালে বদলে যায়।" },
      { num: 10, title: "লাকি উইশ (৪ রোল অপেক্ষা + বিজ্ঞাপন)", desc: "ঐচ্ছিক (৬+৬ বাদে): সেট বা পরিবর্তন করলে ৪টি সাধারণ রোলের কাউন্টডাউন চলে, এরপর ছোট বিজ্ঞাপন দেখে গোল্ডেন স্টার ✨ ম্যাচে ১ বার ব্যবহার করা যায়।" },
      { num: 11, title: "ঐচ্ছিক টাইমার ও অটো-প্লে", desc: "৬০/৯০/১২০ সেকেন্ড বা অফ; সময় ০ হলে বৈধ চাল নিজেই চলে ও Gul or Pass? অটো-PASS হয়।" },
      { num: 12, title: "স্যাক্রিফাইস ও তাৎক্ষণিক ফলাফল", desc: "~৭৫%–৮০% অগ্রগতিতে সবাই মিলে লিডারকে আটকায়; ১ জন জিতলেই বাকিদের অগ্রগতি % অনুযায়ী র‍্যাঙ্ক হয়।" }
    ],
    part5Title: "চতুর্থ অংশ: সাধারণ প্রশ্নোত্তর",
    faqs: [
      { q: "5-Way ও 4-Way ট্র্যাকের পার্থক্য কী?", a: "5-Way ৭০ ধাপের (৬৪টি খোলা + ৫ হোম + ১ কেন্দ্র) এবং 4-Way / 2-Way ৫৭ ধাপের (৫২ ঘরের লুপে ০–৫০ খোলা + ৫ হোম + ১ কেন্দ্র)।" },
      { q: "ভয়েস রুম, হুইসপার, মিউজিক ও সিন্থেসাইজার কী কী আছে?", a: "5-Way ও 4-Way উভয় গেমেই এখন একই ১০টি MP3 ট্র্যাক + কাস্টম গান আপলোড, ২০টি চরিত্র/প্রাণীর WebAudio সিন্থ এবং ২০ ভাষা রয়েছে; সাথে 5-Way-তে লাইভ WebRTC কল ও 4-Way-তে WAV ভয়েস নোট (৬.৫সে) ও প্রাইভেট হুইসপার (Hidden/Transparent) আছে।" }
    ],
    tableHeaders: { feature: "বৈশিষ্ট্য", classic: "সাধারণ লুডু", dethroned: "Ludo Dethroned 5-Way & 4-Way", commentary: "মন্তব্য" },
    tableRows: [
      { feature: "মোড ও ট্র্যাক", classic: "শুধু ৪ জন", dethroned: "5-Way (৭০ ধাপ) ও 4-Way / 2-Way (৫৭ ধাপ)", commentary: "১v১ থেকে ৫ জনের রণাঙ্গন।" },
      { feature: "ডাইস ও শিল্ড", classic: "১ ডাইস", dethroned: "২ ডাইস + স্ট্যাক শিল্ড", commentary: "কৌশলগত বিভাজন ও সমষ্টি।" },
      { feature: "ভয়েস ও অডিও", classic: "সাধারণ সাউন্ড", dethroned: "WebRTC / হুইসপার / ১০ BGM MP3 + ২০ ভাষা", commentary: "ভয়েস-ডাকিং সহ সম্পূর্ণ অডিও ইঞ্জিন।" }
    ],
    dispatch: {
      badge: "নির্মাতার চিঠি • ডিসপ্যাচ #০১",
      title: "কেন আমি Ludo Dethroned বানিয়েছি: একতরফা জয় থামাতে",
      teaser: "\"বিজয়ীকে ম্যাচ জিততে দিও না\" — ছক্কার বিরক্তিকর অপেক্ষা বাদ দিয়ে দুই ডাইস ও ভয়েস রুমের আসল উত্তেজনা।",
      greeting: "বন্ধুরা,",
      body1: "আরও একটা সাধারণ লুডু অ্যাপ দেওয়ার জন্য আমি Ludo Dethroned বানাইনি। বানিয়েছি কারণ পুরোনো লুডু আড্ডার প্রাণ ধীরে ধীরে মেরে ফেলছিল।",
      body2: "আমরা সবাই সেই বিরক্তিকর ম্যাচ দেখেছি—একটা ছক্কার আশায় অপেক্ষা করতে করতে দেখা যায় একজন এগিয়ে গিয়ে বিনা বাধায় জিতে গেল।",
      body3: "সাদাত হাসান মান্টো যেমন অকপটে মানুষের আসল স্বভাব লিখেছেন, বোর্ডের সামনে বসলে ভদ্রতার মুখোশ মুহূর্তেই খুলে যায় এবং সবার মনে একটাই কথা ঘোরে:",
      quote: "\"Jeetne wale ko match mat jeetne do.\"",
      quoteSub: "যে এগিয়ে যাচ্ছে, তাকে সহজে জিততে দিও না।",
      body4: "তাই 5-Way আর 4-Way (ভেতরে 2-Way সহ) দুটোতেই দুই ডাইস, বাধ্যতামূলক শিকার, Lucky 7 এবং বন্ধুদের সাথে কথা বলার ভয়েস রুম যোগ করেছি।",
      signoff: "সাহস নিয়ে চাল দিন, লিডারকে নজরে রাখুন—বোর্ডে দেখা হবে — শাহবাজ ইয়াওয়ার খান"
    }
  },

  id: {
    part1Title: "Bagian I: Bukan Fiksi, Melainkan Naluri Manusia: \"Jangan Biarkan Pemenang Menang\"",
    part1Subtitle: "Filosofi, Matematika Lintasan, dan 12 Aturan Resmi Ludo Dethroned 5-Way & 4-Way",
    part1Body1: "Orang bilang Ludo hanyalah permainan anak-anak. Itu bohong. Anda baru mengerti sifat manusia saat melihat teman sendiri menjatuhkan pemimpin tepat di depan garis akhir.",
    part1Body2: "Ludo klasik dengan satu dadu dan hukuman tiga angka enam hanya membuang giliran.",
    part1Body3: "Ludo Dethroned memadukan dua arena: 5-Way (5 pemain) dan 4-Way (4 pemain, termasuk opsi 2-Way 1v1 di dalamnya). Satu hukum utama: DON'T LET THE WINNER WIN THE MATCH!",
    part1Body4: "Begitu ada pemain mendekati ~75%–80% progres dengan 2+ bidak maju, pemain lain dan AI berkoordinasi menekan serta memburu sang pemimpin kembali ke markas.",
    part2Title: "Bagian II: Intensitas T20 dengan Dua Dadu",
    part2Subtitle: "Kotak Aman Start & Bintang, Perisai Tumpukan, Gul or Pass? dan Auto-Play",
    part2Body1: "Dengan dua dadu setiap giliran, Anda bisa membagi langkah, membangun benteng tumpukan, atau mengejar target.",
    part2Body2: "Aturan makan wajib, Lucky 7, Lucky Wish, dan timer 60/90/120 detik langsung mengakhiri pertandingan saat pemenang pertama memasukkan 4 bidak.",
    part3Title: "Bagian III: Arsitektur Lintasan & 12 Aturan Resmi",
    coreAimTitle: "Tujuan & Jumlah Langkah",
    coreAimText: "5-Way memiliki 64 kotak luar (0–63) + 5 jalur rumah + 1 Pusat = 70 langkah. 4-Way & 2-Way memakai lingkaran 52 kotak (0–50 terbuka + 5 jalur rumah + 1 Pusat = 57 langkah). Pemain pertama yang membawa 4 bidak ke jalur rumah langsung menang.",
    tenRulesTitle: "12 Aturan Resmi",
    rules: [
      { num: 1, title: "Arena 5-Way, 4-Way & Opsi 2-Way", desc: "Dua game lengkap: 5-Way (5 pemain) dan 4-Way (4 pemain + mode 2-Way). 4 bidak di jalur rumah memenangkan laga seketika." },
      { num: 2, title: "Dua Dadu, Ketuk Ganda & Aturan 3 Kasus", desc: "Bagi dadu atau ketuk ganda bidak aktif (saat 2 dadu masih ada) untuk maju sesuai total. Masuk jalur rumah atau menang dengan 1 dadu diblokir dalam 3 kasus: Bidak Tunggal, pelari ke-4 terakhir di luar (3 sudah di dalam), atau sisa dadu buntu." },
      { num: 3, title: "Angka 6 & Dobel 6 Tanpa Batas", desc: "Satu angka 6 mengeluarkan 1 bidak ke Start aman tanpa bonus. Dobel 6 (6+6) memberi giliran ekstra tanpa batas 3 kali." },
      { num: 4, title: "Makan Lawan, Lempar Ulang & Perisai 1x Lokal", desc: "Di kotak terbuka non-aman, samai atau ungguli jumlah bidak lawan (myCount >= otherCount) untuk memulangkan semuanya dan dapat 1 lempar ulang; di mode Lokal/AI tersedia 1x perisai iklan per laga." },
      { num: 5, title: "Tempat Aman (Start & Bintang)", desc: "Semua kotak Start dan Bintang aman bagi semua pemain, begitu juga jalur rumah, pusat, dan markas." },
      { num: 6, title: "Perisai Tumpukan (2–4 bidak)", desc: "2+ bidak sewarna membentuk perisai yang hanya bisa dikalahkan jumlah minimal setara." },
      { num: 7, title: "Makan Wajib (5-Way) & Perlindungan Penalti", desc: "Aturan 5-Way: jika 2 tangkapan dadu tunggal berurutan tersedia, keduanya wajib meski ada opsi pasangan/gabungan; selain itu wajib 1 (termasuk tangkapan yang terbuka setelah dadu ke-1). Peringatan di 3 laga awal, dan mulai laga ke-4+ tersedia 2x perlindungan iklan." },
      { num: 8, title: "Pusat (\"Gul or Pass?\")", desc: "Butuh angka pas (56 di 4-Way / 69 di 5-Way). Jika 1 pelari tiba dengan total penuh, pilih GUL (+giliran bonus) atau PASS (tetap aman di jalur)." },
      { num: 9, title: "Lucky 7", desc: "Aktif HANYA jika 0 bidak di jalur terbuka dan ≥1 di markas: 1+6, 2+5, atau 3+4 langsung jadi 6+6 + giliran ekstra." },
      { num: 10, title: "Lucky Wish (4 Lemparan + Iklan)", desc: "Opsional (kecuali 6+6): memilih atau mengganti angka memulai hitung mundur 4 lemparan normal sebelum menonton iklan singkat untuk mengaktifkan Bintang Emas ✨ 1x per laga." },
      { num: 11, title: "Timer Opsional (Auto-Play)", desc: "60/90/120 detik atau Off; jika habis, langkah sah dijalankan otomatis (dan Gul or Pass? otomatis PASS)." },
      { num: 12, title: "Pengorbanan & Aliansi T20", desc: "Sekitar ~75%–80%, pemain lain dan AI bekerja sama menahan pemimpin." }
    ],
    part5Title: "Bagian IV: Tanya Jawab",
    faqs: [
      { q: "Berapa panjang langkah di 5-Way dan 4-Way?", a: "5-Way punya 70 langkah (64 luar + 5 jalur + 1 pusat), sedangkan 4-Way & 2-Way punya 57 langkah (lingkaran 52 kotak: 0–50 + 5 jalur + 1 pusat)." },
      { q: "Apa fitur Ruang Suara, Bisikan Pribadi, dan Audio Synth?", a: "5-Way dan 4-Way kini berbagi 10 trek MP3 yang sama + unggah lagu lokal, synth WebAudio 20 karakter & hewan, dan 20 bahasa; ditambah panggilan WebRTC live di 5-Way serta Catatan WAV (6,5 dtk) & Bisikan Pribadi (Hidden/Transparent) di 4-Way." }
    ],
    tableHeaders: { feature: "Fitur", classic: "Ludo Tradisional", dethroned: "Ludo Dethroned 5-Way & 4-Way", commentary: "Catatan" },
    tableRows: [
      { feature: "Mode & Langkah", classic: "Hanya 4 Pemain", dethroned: "5-Way (70 Langkah) & 4-Way / 2-Way (57 Langkah)", commentary: "Duel 1v1 hingga perang 5 sisi." },
      { feature: "Dadu & Pertahanan", classic: "1 Dadu", dethroned: "2 Dadu + Perisai Tumpukan", commentary: "Taktik angka & tangkapan wajib." },
      { feature: "Suara & Musik", classic: "Efek dasar", dethroned: "WebRTC / Bisikan / 10 BGM MP3 + 20 Bahasa", commentary: "Lengkap dengan kompresor & peredam otomatis." }
    ],
    dispatch: {
      badge: "Surat Kreator • Edisi #01",
      title: "Kenapa Saya Membuat Ludo Dethroned: Menghentikan Pemimpin yang Kabur",
      teaser: "\"Jangan biarkan pemenang menang mudah\" — Mengganti penantian angka enam yang membosankan dengan dua dadu, aliansi, dan ruang suara.",
      greeting: "Teman-teman,",
      body1: "Saya tidak membuat Ludo Dethroned sekadar untuk menambah aplikasi dadu biasa. Saya membuatnya karena bosan melihat Ludo lama perlahan membunuh keseruan di meja.",
      body2: "Kita semua pernah mengalami laga seperti itu: menunggu giliran sambil memohon angka enam, sementara satu orang yang beruntung melaju mulus tanpa bisa disentuh.",
      body3: "Seperti tulisan jujur Saadat Hasan Manto tentang sifat asli manusia, di atas papan permainan basa-basi langsung hilang begitu harga diri dipertaruhkan:",
      quote: "\"Jeetne wale ko match mat jeetne do.\"",
      quoteSub: "Jangan biarkan yang terdepan menang tanpa perlawanan.",
      body4: "Karena itu baik 5-Way maupun 4-Way (termasuk opsi 2-Way) kini memakai dua dadu, tangkapan wajib, Lucky 7, dan Voice Room agar serunya terasa nyata.",
      signoff: "Lempar dengan berani, awasi pemimpin, dan jangan beri mahkota gratis — Shahbaz Yawer Khan"
    }
  },

  vi: {
    part1Title: "Phần I: Bản năng thật sự: \"Đừng để người dẫn đầu thắng trận\"",
    part1Subtitle: "Triết lý đối kháng, toán học đường đua và 12 luật chính thức của Ludo Dethroned",
    part1Body1: "Người ta bảo cờ cá ngựa Ludo chỉ là trò trẻ con. Sai hoàn toàn. Bạn chỉ hiểu bản chất con người khi chứng kiến bạn bè hợp lực kéo kẻ dẫn đầu về lại chuồng ngay sát đích.",
    part1Body2: "Ludo truyền thống chỉ có 1 viên xí ngầu và phạt mất lượt khi tung ba con 6 liên tiếp khiến nhịp trận đấu chậm chạp.",
    part1Body3: "Ludo Dethroned kết hợp 2 chế độ: 5-Way (5 người) và 4-Way (4 người, tích hợp tùy chọn 2-Way 1v1). Luật tối thượng: DON'T LET THE WINNER WIN THE MATCH!",
    part1Body4: "Khi có người chạm mốc ~75%–80% tiến độ với 2+ quân tiến lên, các đối thủ và AI tạm thời liên kết gây áp lực để lật đổ người dẫn đầu.",
    part2Title: "Phần II: Nhịp độ T20 kịch tính với Hai Viên Xí Ngầu",
    part2Subtitle: "Ô an toàn Start & Ngôi sao, Khiên chồng quân, Gul or Pass? và Auto-Play",
    part2Body1: "Với hai xí ngầu mỗi lượt, bạn có thể tách nước đi hoặc dồn tổng lực để phá khiên và truy đuổi.",
    part2Body2: "Luật bắt quân bắt buộc, Lucky 7, Lucky Wish cùng đồng hồ 60/90/120s/Off khép lại trận đấu ngay giây đầu tiên có người đưa đủ 4 quân về đích màu.",
    part3Title: "Phần III: Cấu trúc đường đua & 12 Luật Chuẩn",
    coreAimTitle: "Mục tiêu & Số bước",
    coreAimText: "5-Way gồm 64 ô vòng ngoài (0–63) + 5 ô nhà màu + 1 Tâm = 70 bước. 4-Way & 2-Way dùng vòng ngoài 52 ô (0–50 bước mở + 5 ô nhà màu + 1 Tâm = 57 bước). Ai đưa đủ 4 quân vào đường nhà màu trước thắng ngay lập tức.",
    tenRulesTitle: "12 Luật Chính Thức",
    rules: [
      { num: 1, title: "Đấu trường 5-Way, 4-Way & 2-Way", desc: "5 người (5-Way) hoặc 4 người (4-Way kèm chế độ 2-Way 1v1). Đưa 4 quân vào đường về màu của bạn để thắng ngay." },
      { num: 2, title: "Hai Xí Ngầu, Chạm Đúp & Luật 3 Trường Hợp", desc: "Đi từng viên hoặc chạm đúp quân đang chạy (khi còn cả 2 viên) để bứt tốc tổng. Cấm dùng 1 viên để vào đường màu hay thắng khi viên còn lại không thể đi trong 3 trường hợp: Quân đơn, Quân thứ 4 bên ngoài (3 đã vào), hoặc Viên dư chết." },
      { num: 3, title: "Số 6 & Đôi 6 Không Giới Hạn", desc: "Một số 6 ra 1 quân lên ô Start an toàn (không thêm lượt). Đôi 6 (6+6) thưởng lượt mới không giới hạn." },
      { num: 4, title: "Bắt Quân, Tung Lại & Khiên 1x Nội Bộ", desc: "Tại ô mở không an toàn, đạt myCount >= otherCount để bắt hết quân màu đó và tung lại 1 lần; chế độ Offline/Đấu AI có 1x quảng cáo giữ quân mỗi trận." },
      { num: 5, title: "Ô An Toàn (Start & Ngôi Sao)", desc: "Mọi ô Start và ô Ngôi sao trên đường chung đều an toàn tuyệt đối cho tất cả người chơi." },
      { num: 6, title: "Khiên Chồng Quân (2–4 quân)", desc: "2+ quân cùng màu tạo khiên chỉ bị phá nếu đối phương gom đủ số quân bằng hoặc nhiều hơn." },
      { num: 7, title: "Bắt Quân Bắt Buộc (Luật 5-Way) & Cứu Phạt", desc: "Theo luật 5-Way, nếu bắt được 2 lần liên tiếp bằng từng viên thì BẮT BUỘC đủ 2 dù có tùy chọn tổng/đôi; ngược lại bắt buộc 1 (kể cả cơ hội mới mở sau viên 1). Trận 1–3 có cảnh báo, từ trận 4 có 2x quảng cáo cứu phạt." },
      { num: 8, title: "Tâm Bàn Cờ (\"Gul or Pass?\")", desc: "Cần điểm chính xác (56 ở 4-Way / 69 ở 5-Way). Với 1 quân chạy đơn bằng tổng hai viên, chọn GUL (+lượt thưởng) hoặc PASS (giữ an toàn trên đường màu)." },
      { num: 9, title: "Lucky 7", desc: "Chỉ kích hoạt khi có 0 quân trên đường mở và ≥1 quân trong chuồng: tổng 7 (1+6, 2+5, 3+4) biến ngay thành 6+6 + Lượt thêm." },
      { num: 10, title: "Lucky Wish (Chờ 4 Lượt + Quảng Cáo)", desc: "Tùy chọn (trừ 6+6): đặt hoặc đổi sẽ đếm ngược 4 lượt tung thường, sau đó xem quảng cáo ngắn để kích hoạt Ngôi Sao Vàng ✨ 1 lần mỗi trận." },
      { num: 11, title: "Đồng Hồ Tự Động (Auto-Play)", desc: "60/90/120 giây hoặc Tắt. Hết giờ hệ thống tự đi nước hợp lệ và chọn PASS nếu mở hộp Gul or Pass?." },
      { num: 12, title: "Hy Sinh, Liên Minh & Kết Thúc T20", desc: "Ở mốc ~75%–80%, các đối thủ và AI phối hợp chặn người dẫn đầu; trận kết thúc ngay khi có nhà vô địch." }
    ],
    part5Title: "Phần IV: Hỏi Đáp Nhanh",
    faqs: [
      { q: "Số bước giữa 5-Way và 4-Way khác nhau thế nào?", a: "5-Way dài 70 bước (64 ô ngoài 0–63 + 5 ô màu + 1 tâm); 4-Way và 2-Way đi vòng 52 ô (0–50 mở + 5 ô màu + 1 tâm = 57 bước)." },
      { q: "Hệ thống phòng thoại, thì thầm riêng và âm thanh hoạt động ra sao?", a: "Cả 5-Way và 4-Way đều dùng chung 10 bản nhạc MP3 + tải nhạc cá nhân, tổng hợp âm thanh WebAudio 20 nhân vật/thú và 20 ngôn ngữ; kèm gọi thoại WebRTC ở 5-Way và tin nhắn WAV (6.5s) + thì thầm riêng (Hidden/Transparent) ở 4-Way." }
    ],
    tableHeaders: { feature: "Tính năng", classic: "Ludo Cổ Điển", dethroned: "Ludo Dethroned 5-Way & 4-Way", commentary: "Nhận xét" },
    tableRows: [
      { feature: "Chế độ & Đường đua", classic: "Chỉ 4 người", dethroned: "5-Way (70 bước) & 4-Way / 2-Way (57 bước)", commentary: "Từ solo 1v1 đến đại chiến 5 phe." },
      { feature: "Xí ngầu & Khiên", classic: "1 viên", dethroned: "2 viên + Start/Sao an toàn + Khiên chồng", commentary: "Chiến thuật chia điểm và ép bắt." },
      { feature: "Thoại & Âm nhạc", classic: "Âm thanh cơ bản", dethroned: "WebRTC / Thì thầm / 10 BGM MP3 + 20 ngôn ngữ", commentary: "Tự động nén & giảm nền khi có giọng nói." }
    ],
    dispatch: {
      badge: "Thư Tác Giả • Số #01",
      title: "Lý do tôi tạo Ludo Dethroned: Chặn đứng kẻ dẫn đầu",
      teaser: "\"Đừng để người dẫn đầu thắng trận\" — Thay cảnh chờ đợi số 6 nhàm chán bằng hai xí ngầu, liên minh thực thụ và phòng thoại sống động.",
      greeting: "Các bạn thân mến,",
      body1: "Tôi không làm Ludo Dethroned chỉ để có thêm một app tung xí ngầu bình thường. Tôi làm vì quá ngán cảnh Ludo kiểu cũ làm cả bàn chơi chán ngắt.",
      body2: "Ai cũng từng ngồi chờ mòn mỏi xin một con 6 trong khi một người may mắn cứ thế băng băng về đích chẳng ai cản nổi.",
      body3: "Như nhà văn Saadat Hasan Manto từng viết thẳng thắn về bản tính con người: khi danh dự lên bàn cân, sự khách sáo biến mất và ai cũng nghĩ chung một điều:",
      quote: "\"Jeetne wale ko match mat jeetne do.\"",
      quoteSub: "Đừng để người đi đầu ung dung về đích.",
      body4: "Vì thế cả 5-Way lẫn 4-Way (có sẵn 2-Way 1v1) đều dùng hai xí ngầu, bắt quân bắt buộc, Lucky 7 và phòng thoại cười nói rôm rả.",
      signoff: "Tung hết mình, canh chừng người dẫn đầu và đừng nhường vương miện — Shahbaz Yawer Khan"
    }
  },

  ko: {
    part1Title: "1부: 허구가 아닌 인간의 본능: \"선두가 승리하게 두지 마라\"",
    part1Subtitle: "Ludo Dethroned 5-Way & 4-Way 더블 다이스 철학, 트랙 구조 및 12가지 공식 규칙",
    part1Body1: "루도가 단순한 어린이 게임이라는 말은 거짓입니다. 결승선 코앞에서 친구의 말을 기쁨에 차서 기지로 돌려보내는 순간, 인간의 승부욕을 보게 됩니다.",
    part1Body2: "주사위 1개를 쓰고 연속 6이 세 번 나오면 턴이 몰수되는 기존 루도는 운에만 의존하는 지루한 게임이었습니다.",
    part1Body3: "Ludo Dethroned는 5-Way(5인)와 4-Way(4인, 내장 2-Way 1v1 옵션 포함) 두 모드를 제공합니다. 핵심 원칙은 단 하나: DON'T LET THE WINNER WIN THE MATCH!",
    part1Body4: "선두 주자가 약 75%~80% 진행률에 도달하면 나머지 플레이어와 AI가 일시적 압박과 전술적 포획으로 선두를 저지합니다.",
    part2Title: "2부: 두 개의 주사위로 펼치는 T20 속도의 전술전",
    part2Subtitle: "출발·별 안전 칸, 스택 방패, Gul or Pass? 및 자동 플레이 타이머",
    part2Body1: "매 턴 주사위 2개를 굴려 말을 나누어 움직이거나 합산 이동, 스택 파괴를 노릴 수 있습니다.",
    part2Body2: "필수 포획 페널티, 럭키 7, 럭키 위시, 60/90/120초 타이머 덕분에 첫 우승자가 4말을 채우는 순간 즉시 경기가 종료됩니다.",
    part3Title: "3부: 트랙 계산 및 12가지 공식 규칙",
    coreAimTitle: "목표와 트랙 스텝",
    coreAimText: "5-Way는 64개 외부 칸(0–63) + 5개 홈 경로 + 중앙 1칸 = 총 70스텝입니다. 4-Way와 2-Way는 52칸 외부 순환 트랙(0–50 오픈 스텝 + 5개 홈 경로 + 중앙 1칸 = 총 57스텝)입니다. 먼저 4개 말을 자기 색 홈 경로에 올리면 즉시 승리합니다.",
    tenRulesTitle: "12가지 핵심 규칙",
    rules: [
      { num: 1, title: "5-Way, 4-Way 및 2-Way 경기장", desc: "5-Way(5인)와 4-Way(4인 + 2-Way 1v1 옵션) 두 가지 모드 지원. 4말을 색 홈 경로에 먼저 안착시키면 즉시 승리." },
      { num: 2, title: "주사위 2개, 더블탭 질주 & 3대 진입 제한", desc: "주사위를 나눠 쓰거나 둘 다 남았을 때 활성 말을 더블탭해 합산 질주할 수 있습니다. 단독 말, 3개 진입 후 4번째 외부 말, 남은 주사위 사용 불가 시에는 단일 주사위 홈 진입 및 승리가 제한됩니다." },
      { num: 3, title: "6 눈과 무제한 더블 6", desc: "6 하나는 안전한 출발 칸에 1말을 배치(보너스 턴 없음). 더블 6(6+6)은 3연속 몰수 없이 무제한 추가 턴 제공." },
      { num: 4, title: "포획, 리롤 & 로컬 1회 보호막", desc: "비안전 칸에서 myCount >= otherCount이면 상대 말을 기지로 보내고 1회 리롤하며, 로컬/AI 대전에서는 판당 1회 광고 보호막을 사용할 수 있습니다." },
      { num: 5, title: "안전 지대 (출발 & 별 칸)", desc: "공용 트랙의 출발 칸과 별 칸은 모든 플레이어에게 안전합니다." },
      { num: 6, title: "스택 방패 (2–4개)", desc: "같은 색 2개 이상 모이면 방패를 형성하며, 동수 이상으로 공격해야 깨집니다." },
      { num: 7, title: "필수 포획 (5-Way 기준) & 페널티 구제", desc: "5-Way 규칙: 연속 2회 단눈 포획이 가능하면 합산·쌍 옵션이 있어도 2회 모두 필수(그 외 1회, 1번째 눈 이동 후 열린 포획 포함). 첫 3판 경고, 4판째부터 판당 2회 광고 구제가 제공됩니다." },
      { num: 8, title: "중앙 홈 (\"Gul or Pass?\")", desc: "정확한 숫자 필요(4-Way 56 / 5-Way 69). 단독 말이 합산으로 도착 시 GUL(완료+보너스) 또는 PASS(안전 대기) 선택." },
      { num: 9, title: "럭키 7", desc: "오픈 트랙에 0말이고 기지에 ≥1말이 남았을 때만 1+6, 2+5, 3+4가 즉시 6+6 + 추가 턴으로 변환." },
      { num: 10, title: "럭키 위시 (4롤 대기 + 광고)", desc: "선택 사항(6+6 제외): 설정/변경 시 일반 굴림 4회 대기 후 짧은 광고 시청으로 판당 1회 골든 스타 ✨를 발동합니다." },
      { num: 11, title: "선택형 타이머 (Auto-Play)", desc: "60/90/120초 또는 끔. 시간 종료 시 자동 합법 수 실행 및 Gul or Pass? 자동 PASS 처리." },
      { num: 12, title: "희생, 임시 동맹 및 T20 종료", desc: "~75%–80% 지점에서 후발 주자와 AI가 선두를 견제하며, 우승자가 나오면 진행률 순으로 마감." }
    ],
    part5Title: "4부: 자주 묻는 질문",
    faqs: [
      { q: "5-Way와 4-Way의 트랙 길이는 어떻게 다른가요?", a: "5-Way는 총 70스텝(0–63 + 5 + 1), 4-Way 및 2-Way는 52칸 외부 루프 기반 총 57스텝(0–50 + 5 + 1)입니다." },
      { q: "음성 룸, 비밀 귓속말, 음악 및 신스 엔진은 어떤 기능인가요?", a: "5-Way와 4-Way 모두 동일한 10곡의 MP3 + 내 기기 음악 업로드, 20종 캐릭터/동물 WebAudio 신스, 20개 언어 채팅을 공유하며 5-Way는 실시간 WebRTC, 4-Way는 WAV 음성 메모(6.5초) 및 Hidden/Transparent 귓속말을 지원합니다." }
    ],
    tableHeaders: { feature: "항목", classic: "기존 루도", dethroned: "Ludo Dethroned 5-Way & 4-Way", commentary: "비교" },
    tableRows: [
      { feature: "모드 및 스텝", classic: "4인 전용", dethroned: "5-Way (70스텝) & 4-Way / 2-Way (57스텝)", commentary: "1v1 대결부터 5인 난전까지." },
      { feature: "주사위 및 방어", classic: "1주사위", dethroned: "2주사위 + 출발/별 안전 + 스택 방패", commentary: "정밀 계산과 전술 분배." },
      { feature: "음성 및 사운드", classic: "기본 효과음", dethroned: "WebRTC / 귓속말 / 10곡 MP3 + 20개 언어", commentary: "음성 덕킹이 적용된 오디오 시스템." }
    ],
    dispatch: {
      badge: "개발자의 편지 • 디스패치 #01",
      title: "왜 Ludo Dethroned를 만들었는가: 독주하는 1등을 막기 위해",
      teaser: "\"선두가 승리하게 두지 마라\" — 하염없이 6만 기다리던 지루함을 두 개의 주사위와 음성 룸으로 바꾼 이야기.",
      greeting: "여러분께,",
      body1: "평범한 주사위 앱 하나를 더 보태려고 Ludo Dethroned를 만든 게 아닙니다. 오래된 루도가 테이블의 열기를 서서히 식혀버리는 게 답답해서 만들었습니다.",
      body2: "누구나 겪어봤을 겁니다. 화면에 6만 빌며 차례를 기다리는 사이, 운 좋은 한 명이 아무 방해 없이 유유히 결승선을 밟는 허탈한 판을요.",
      body3: "사다트 하산 만토가 인간의 본성을 꾸밈없이 적었듯, 자존심이 걸린 보드 위에서는 겉치레가 사라지고 모두가 속으로 똑같은 생각을 합니다.",
      quote: "\"Jeetne wale ko match mat jeetne do.\"",
      quoteSub: "앞서 나가는 사람이 손쉽게 이기게 두지 마라.",
      body4: "그래서 5-Way와 4-Way(내장 2-Way 포함) 모두 매 턴 주사위 두 개를 굴리고, 필수 포획·스택 방패·Lucky 7과 음성 방으로 진짜 승부를 살려냈습니다.",
      signoff: "과감하게 굴리고 1등을 주시하세요. 보드 위에서 만납시다 — Shahbaz Yawer Khan"
    }
  },

  it: {
    part1Title: "Parte I: Puro Istinto Umano: \"Non Lasciare che il Vincitore Vinca la Partita\"",
    part1Subtitle: "Filosofia, architettura dei tracciati (70 e 57 passi) e le 12 regole ufficiali",
    part1Body1: "Dicono che il Ludo sia solo un gioco per bambini. Una menzogna. Non conosci la natura umana finché non detronizzi il tuo migliore amico a un passo dalla vittoria.",
    part1Body2: "Il Ludo tradizionale con un solo dado e l'annullamento del terzo sei consecutivo trasforma la sfida in attesa passiva.",
    part1Body3: "Ludo Dethroned unisce due arene: 5-Way (5 giocatori) e 4-Way (4 giocatori, con opzione 2-Way 1v1 integrata). La nostra legge è una sola: DON'T LET THE WINNER WIN THE MATCH!",
    part1Body4: "Quando un giocatore raggiunge circa il ~75%–80% di progresso, gli avversari e l'IA coordinano pressione temporanea e catture mirate per fermare il leader.",
    part2Title: "Parte II: Intensità T20 con Due Dadi",
    part2Subtitle: "Caselle sicure Partenza & Stella, Scudi impilati, Gul or Pass? e Auto-Play",
    part2Body1: "Con due dadi a ogni turno puoi dividere le mosse, costruire scudi difensivi o tendere imboscate.",
    part2Body2: "Cattura obbligatoria, Lucky 7, Lucky Wish e timer opzionali (60/90/120s/Off) garantiscono ritmo serrato fino alla vittoria istantanea.",
    part3Title: "Parte III: Geometria dei Tracciati e 12 Regole Canoniche",
    coreAimTitle: "Obiettivo e Passi del Tabellone",
    coreAimText: "5-Way ha 64 caselle esterne (0–63) + 5 caselle casa + 1 Centro = 70 passi totali. 4-Way e 2-Way usano un anello da 52 caselle (0–50 aperti + 5 caselle casa + 1 Centro = 57 passi totali). Vince subito chi porta tutte e 4 le pedine sul proprio percorso colorato.",
    tenRulesTitle: "Le 12 Regole Ufficiali",
    rules: [
      { num: 1, title: "Arene 5-Way, 4-Way e Opzione 2-Way", desc: "Due giochi completi: 5-Way (5 giocatori) e 4-Way (4 giocatori + opzione 2-Way 1v1). 4 pedine sul percorso colorato (o centro) danno vittoria immediata." },
      { num: 2, title: "Due Dadi, Doppio Tocco e Guardia 3 Casi", desc: "Dividi i dadi o fai doppio tocco su una pedina attiva (con entrambi i dadi liberi) per lo sprint combinato. Entrare o vincere con 1 dado è bloccato in 3 casi: Pedina Unica, 4ª pedina esterna (3 già dentro), o dado residuo inutilizzabile." },
      { num: 3, title: "Sei, Partenza Sicura e 6+6 Illimitati", desc: "Un singolo 6 fa uscire 1 pedina sulla Partenza sicura (nessun turno extra). Doppio 6 (6+6) assegna turni extra illimitati." },
      { num: 4, title: "Cattura, Rilancio e Scudo 1x Locale", desc: "Su caselle aperte non sicure catturi se myCount >= otherCount ottenendo 1 rilancio; in Locale/vs IA hai 1 annuncio scudo a partita per proteggere la pedina." },
      { num: 5, title: "Caselle Sicure (Partenza & Stella)", desc: "Tutte le caselle di Partenza e le Stelle sono sicure per ogni giocatore, oltre al percorso colorato, centro e base." },
      { num: 6, title: "Scudi in Pila (2–4 pedine)", desc: "2+ pedine alleate formano uno scudo che cade solo davanti a forza pari o superiore." },
      { num: 7, title: "Cattura Obbligatoria (5-Way) e Salvataggio", desc: "Regola 5-Way: se sono possibili 2 catture sequenziali a dado singolo, entrambe sono obbligatorie anche con opzione coppia/totale; altrimenti 1 (incluse catture sbloccate dopo il 1° dado). Avviso nei primi 3 match e 2 salvataggi con annuncio dal 4° match." },
      { num: 8, title: "Centro Home (\"Gul or Pass?\")", desc: "Richiede lancio esatto (56 in 4-Way / 69 in 5-Way). Con 1 pedina attiva sul totale pieno scegli GUL (entra + turno bonus) o PASS (resta al sicuro)." },
      { num: 9, title: "Lucky 7", desc: "Attivo SOLO con 0 pedine sul tracciato aperto e ≥1 in base: 1+6, 2+5 o 3+4 diventa 6+6 + Turno Extra." },
      { num: 10, title: "Lucky Wish (4 Lanci + Annuncio)", desc: "Opzionale (escluso 6+6): impostarlo o cambiarlo avvia 4 lanci normali d'attesa prima che un breve annuncio sblocchi la Stella d'Oro ✨ 1x a partita." },
      { num: 11, title: "Timer Opzionale (Auto-Play)", desc: "60/90/120s o Off. Allo scadere esegue la mossa legale automatica (e imposta PASS su Gul or Pass?)." },
      { num: 12, title: "Sacrificio, Alleanza e Finale T20", desc: "Attorno al ~75%–80%, gli inseguitori e l'IA collaborano temporaneamente contro il leader." }
    ],
    part5Title: "Parte IV: Domande Frequenti",
    faqs: [
      { q: "Qual è la differenza di passi tra 5-Way e 4-Way?", a: "5-Way ha 70 passi (64 esterni 0–63 + 5 casa + 1 centro); 4-Way e 2-Way usano un anello da 52 caselle con 57 passi totali (0–50 + 5 + 1)." },
      { q: "Come funzionano stanze vocali, sussurri privati, musica e synth?", a: "5-Way e 4-Way condividono ora le stesse 10 tracce MP3 + file locale, synth WebAudio per 20 personaggi/animali e chat in 20 lingue; in più 5-Way offre chiamate WebRTC live e 4-Way include note WAV (6,5s) e sussurri privati (Hidden/Transparent)." }
    ],
    tableHeaders: { feature: "Caratteristica", classic: "Ludo Classico", dethroned: "Ludo Dethroned 5-Way & 4-Way", commentary: "Analisi" },
    tableRows: [
      { feature: "Arene & Passi", classic: "Solo 4 giocatori", dethroned: "5-Way (70 passi) & 4-Way / 2-Way (57 passi)", commentary: "Dal duello 1v1 alla battaglia a 5." },
      { feature: "Dadi & Difesa", classic: "1 dado", dethroned: "2 dadi + Partenza/Stella + Scudi", commentary: "Massima profondità tattica." },
      { feature: "Voce & Audio", classic: "Suoni base", dethroned: "WebRTC / Sussurri / 10 MP3 BGM + 20 lingue", commentary: "Motore audio con ducking automatico." }
    ],
    dispatch: {
      badge: "Lettera del Creatore • Dispaccio #01",
      title: "Perché ho creato Ludo Dethroned: fermare chi fugge in testa",
      teaser: "\"Non lasciare che il vincitore vinca\" — Basta aspettare un sei per caso: due dadi, alleanze e stanze vocali ridanno vita al tavolo.",
      greeting: "Amici,",
      body1: "Non ho creato Ludo Dethroned per aggiungere un'altra banale app di dadi. L'ho fatto perché ero stanco di vedere il vecchio Ludo spegnere il divertimento al tavolo.",
      body2: "Ci siamo passati tutti: aspetti il tuo turno pregando lo schermo per un sei mentre un giocatore fortunato scappa indisturbato verso il traguardo.",
      body3: "Come scriveva senza filtri Saadat Hasan Manto sulla natura umana, davanti a una scacchiera la falsa cortesia svanisce subito e tutti pensano la stessa cosa:",
      quote: "\"Jeetne wale ko match mat jeetne do.\"",
      quoteSub: "Non lasciare che il primo chiuda la partita in passeggiata.",
      body4: "Così abbiamo ricostruito 5-Way e 4-Way (con l'opzione 2-Way) attorno a due dadi, catture obbligatorie, Lucky 7, \"Gul or Pass?\" e stanze vocali per ridere e sfidarsi dal vivo.",
      signoff: "Tira forte, tieni d'occhio il leader e non regalare corone facili — Shahbaz Yawer Khan"
    }
  },

  ta: {
    part1Title: "பகுதி I: கற்பனை அல்ல, மனித இயல்பு: \"வெற்றியாளரை ஜெயிக்க விடாதே\"",
    part1Subtitle: "Ludo Dethroned 5-Way & 4-Way இரட்டை பகடை தத்துவம், பாதை கணக்கு மற்றும் 12 விதிகள்",
    part1Body1: "லூடோ என்பது குழந்தைகளின் விளையாட்டு என்று கூறுவது பொய். வெற்றியின் விளிம்பில் இருக்கும் நண்பனைத் தடுத்து மீண்டும் தளத்திற்கு அனுப்பும் தருணத்தில்தான் உண்மையான போட்டி பிறக்கிறது.",
    part1Body2: "பழைய ஒரு-பகடை லூடோவில் தொடர்ந்து மூன்று 6 விழுந்தால் வாய்ப்பு பறிபோகும்; ஆட்டம் அதிர்ஷ்டத்தை மட்டுமே நம்பியிருக்கும்.",
    part1Body3: "Ludo Dethroned-இல் இரு விளையாட்டுகள் உள்ளன: 5-Way (5 வீரர்கள்) மற்றும் 4-Way (4 வீரர்கள், உள்ளமைக்கப்பட்ட 2-Way 1v1 வசதியுடன்). முதன்மை விதி: DON'T LET THE WINNER WIN THE MATCH!",
    part1Body4: "ஒருவர் ~75%–80% முன்னேற்றத்தை அடையும்போது, மற்ற வீரர்களும் AI-யும் தற்காலிக கூட்டணி அமைத்து முன்னிலை வீரரைத் தடுப்பார்கள்.",
    part2Title: "பகுதி II: இரட்டைப் பகடையில் T20 வேகப் போர்",
    part2Subtitle: "பாதுகாப்பு கட்டங்கள், அடுக்கு கேடயம், Gul or Pass? மற்றும் Auto-Play",
    part2Body1: "ஒவ்வொரு சுற்றிலும் இரண்டு பகடைகள் இருப்பதால் நகர்வுகளைப் பிரிக்கவும் எதிரிகளைச் சுற்றி வளைக்கவும் முடியும்.",
    part2Body2: "கட்டாயப் பிடிப்பு அபராதம், Lucky 7, Lucky Wish மற்றும் 60/90/120 நொடி டைமர் முதல் வீரர் 4 காய்களைச் சேர்த்தவுடன் ஆட்டத்தை உடனே முடிக்கின்றன.",
    part3Title: "பகுதி III: பாதை கணக்கு & 12 அதிகாரப்பூர்வ விதிகள்",
    coreAimTitle: "நோக்கம் & படிகள்",
    coreAimText: "5-Way-இல் 64 வெளிப்புற கட்டங்கள் (0–63) + 5 வண்ண வீடு + 1 மையம் = 70 படிகள். 4-Way & 2-Way-இல் 52 கட்ட வெளி வளையம் (0–50 திறந்த படிகள் + 5 வண்ண வீடு + 1 மையம் = 57 படிகள்). முதலில் 4 காய்களைத் தங்கள் வண்ணப் பாதையில் சேர்ப்பவர் உடனே வெற்றி பெறுவார்.",
    tenRulesTitle: "12 முக்கிய விதிகள்",
    rules: [
      { num: 1, title: "5-Way, 4-Way & 2-Way அரங்கங்கள்", desc: "5-Way (5 வீரர்கள்) மற்றும் 4-Way (4 வீரர்கள் + 2-Way 1v1). 4 காய்களை வண்ண வீட்டுப் பாதையில் சேர்த்தால் உடனடி வெற்றி." },
      { num: 2, title: "இரட்டைப் பகடை, டபுள்-டேப் & 3-நிலை காப்பு", desc: "தனித்தனியே நகர்த்தவும் அல்லது இரு பகடைகளும் மீதமிருக்கையில் காயை டபுள்-டேப் செய்து கூட்டு விரைவு நகர்வும் செய்யலாம். ஒற்றைக் காய், 3 உள்ளே இருக்க 4வது வெளிக்காய், அல்லது மீதி பகடை பயனற்ற நிலை ஆகிய 3 நிலைகளில் 1 பகடையில் வீடு/வெற்றி அனுமதியில்லை." },
      { num: 3, title: "6 எண் & வரம்பற்ற 6+6", desc: "ஒரு 6 Safe Start-இல் 1 காயை இறக்கும் (கூடுதல் சுற்று இல்லை). இரட்டை 6 (6+6) வரம்பற்ற கூடுதல் சுற்று தரும்." },
      { num: 4, title: "பிடிப்பு, மறுசுற்று & 1x உள்ளூர் கவசம்", desc: "பாதுகாப்பற்ற கட்டத்தில் myCount >= otherCount எனில் 1 மறுசுற்று கிடைக்கும்; Local / AI ஆட்டங்களில் தாக்கப்படும் காயை ஆட்டத்திற்கு 1 முறை விளம்பரக் கவசத்தால் காக்கலாம்." },
      { num: 5, title: "பாதுகாப்பு இடங்கள் (Start & Star)", desc: "Start மற்றும் Star கட்டங்கள் அனைத்து வீரர்களுக்கும் பாதுகாப்பானவை." },
      { num: 6, title: "அடுக்கு கேடயம் (2–4 காய்கள்)", desc: "ஒரே நிறத்தில் 2+ காய்கள் சேர்ந்தால் கேடயம் உருவாகும்; சமமான அல்லது அதிக காய்களால் மட்டுமே அதை உடைக்க முடியும்." },
      { num: 7, title: "கட்டாயப் பிடிப்பு (5-Way விதி) & மீட்பு", desc: "5-Way விதி: அடுத்தடுத்து 2 ஒற்றைப் பகடை பிடிப்பு சாத்தியமானால் இரண்டும் கட்டாயம்; இல்லையெனில் 1 (முதல் பகடைக்குப் பின் திறக்கும் பிடிப்பும் உட்பட). முதல் 3 ஆட்டங்களில் எச்சரிக்கையும் 4வது ஆட்டத்திலிருந்து 2x விளம்பர மீட்பும் உண்டு." },
      { num: 8, title: "மைய வீடு (\"Gul or Pass?\")", desc: "சரியான எண் தேவை (4-Way 56 / 5-Way 69). ஒற்றைக் காய் முழுத் தொகையில் வந்தால் GUL (+போனஸ் சுற்று) அல்லது PASS தேர்வு செய்யலாம்." },
      { num: 9, title: "Lucky 7", desc: "திறந்த பாதையில் 0 காய்கள் மற்றும் தளத்தில் ≥1 காய் இருக்கும்போது மட்டும் 1+6, 2+5, 3+4 என்பது 6+6 + கூடுதல் சுற்றாக மாறும்." },
      { num: 10, title: "Lucky Wish (4 உருட்டல் + விளம்பரம்)", desc: "விருப்பத் தேர்வு (6+6 தவிர): அமைத்தால்/மாற்றினால் 4 சாதாரண உருட்டல் காத்திருப்பு தொடங்கும்; பின் குறு விளம்பரம் மூலம் Golden Star ✨ 1 முறை இயங்கும்." },
      { num: 11, title: "விருப்ப டைமர் (Auto-Play)", desc: "60/90/120 நொடிகள் அல்லது Off. நேரம் முடிந்தால் Auto-Play சட்டப்பூர்வ நகர்வைச் செய்யும்." },
      { num: 12, title: "தியாகம், கூட்டணி & T20 முடிவு", desc: "~75%–80% கட்டத்தில் மற்றவர்களும் AI-யும் முன்னிலை வீரரைத் தடுக்க இணைவார்கள்." }
    ],
    part5Title: "பகுதி IV: அடிக்கடி கேட்கப்படும் கேள்விகள்",
    faqs: [
      { q: "5-Way மற்றும் 4-Way படிகளுக்கு என்ன வித்தியாசம்?", a: "5-Way-இல் மொத்தம் 70 படிகள் (0–63 + 5 + 1); 4-Way & 2-Way-இல் 52 கட்ட வெளி வளையத்தில் மொத்தம் 57 படிகள் (0–50 + 5 + 1)." },
      { q: "குரல் அறை, ரகசிய Whisper மற்றும் இசை வசதிகள் என்ன?", a: "5-Way மற்றும் 4-Way இரண்டிலும் இப்போது ஒரே மாதிரியான 10 MP3 பாடல்கள் + சொந்தப் பாடல் பதிவேற்றம், 20 WebAudio சின்த் மற்றும் 20 மொழிகள் உள்ளன; மேலும் 5-Way-இல் நேரடி WebRTC அழைப்பும், 4-Way-இல் WAV குரல் குறிப்புகளும் Hidden/Transparent ரகசிய Whisper-உம் உள்ளன." }
    ],
    tableHeaders: { feature: "அம்சம்", classic: "பழைய லூடோ", dethroned: "Ludo Dethroned 5-Way & 4-Way", commentary: "விளக்கம்" },
    tableRows: [
      { feature: "முறை & படிகள்", classic: "4 வீரர்கள் மட்டும்", dethroned: "5-Way (70 படிகள்) & 4-Way / 2-Way (57 படிகள்)", commentary: "1v1 முதல் 5-திசைப் போர் வரை." },
      { feature: "பகடை & கேடயம்", classic: "1 பகடை", dethroned: "2 பகடை + Start/Star + அடுக்கு கேடயம்", commentary: "எண்ணிக்கை அடிப்படையிலான தந்திரம்." },
      { feature: "குரல் & இசை", classic: "எளிய ஒலி", dethroned: "WebRTC / Whisper / 10 BGM MP3 + 20 மொழிகள்", commentary: "தெளிவான குரல் டக்கிங் அமைப்பு." }
    ],
    dispatch: {
      badge: "படைப்பாளியின் கடிதம் • #01",
      title: "நான் ஏன் Ludo Dethroned உருவாக்கினேன்: முன்னிலை வீரரைத் தடுக்க",
      teaser: "\"வெற்றியாளரை ஜெயிக்க விடாதே\" — 6-க்குக் காத்திருக்கும் சலிப்பை முடித்து இரட்டைப் பகடையும் குரல் அறைகளும் சேர்த்த கதை.",
      greeting: "நண்பர்களே,",
      body1: "மற்றொரு சாதாரண பகடை ஆப் செய்ய நான் Ludo Dethroned உருவாக்கவில்லை; பழைய லூடோ விளையாட்டு மேசையின் உற்சாகத்தைக் குறைப்பதைப் பார்த்து சலித்துத்தான் இதை உருவாக்கினேன்.",
      body2: "ஒரே ஒரு 6 வராதா எனக் காத்திருக்கும்போது, அதிர்ஷ்டம் உள்ள ஒருவர் யாரும் தடுக்க முடியாமல் எளிதாக ஜெயித்துச் செல்வதை நாம் அனைவரும் பார்த்திருக்கிறோம்.",
      body3: "சஆதத் ஹசன் மண்டோ மனித இயல்பை ஒளிவுமறைவின்றி எழுதியது போல, பலகை முன் கௌரவம் வரும்போது அனைவர் மனதிலும் ஒரே எண்ணம்தான் ஓடும்:",
      quote: "\"Jeetne wale ko match mat jeetne do.\"",
      quoteSub: "முன்னால் ஓடுபவரை எளிதாகக் கோப்பை வெல்ல விடாதீர்கள்.",
      body4: "அதனால்தான் 5-Way மற்றும் 4-Way (2-Way உட்பட) இரண்டிலும் இரட்டைப் பகடை, கட்டாயப் பிடிப்பு, Lucky 7 மற்றும் நேரடி குரல் அறைகளை அமைத்தோம்.",
      signoff: "தைரியமாக உருட்டுங்கள், தலைவரைக் கவனியுங்கள் — Shahbaz Yawer Khan"
    }
  },

  te: {
    part1Title: "భాగం I: కల్పన కాదు, అసలైన మానవ నైజం: \"విజేతను గెలవనీయకండి\"",
    part1Subtitle: "Ludo Dethroned 5-Way & 4-Way డబుల్ డైస్ తత్వశాస్త్రం, ట్రాక్ గణితం & 12 నియమాలు",
    part1Body1: "లూడో కేవలం పిల్లల ఆట అని అనడం అబద్ధం. గెలుపు అంచున ఉన్న స్నేహితుడిని సరదాగా వెనక్కి లాగి బేస్‌కు పంపినప్పుడే అసలు ఆట తెలుస్తుంది.",
    part1Body2: "పాత ఒక్క డైస్ లూడోలో వరుసగా మూడు 6లు వస్తే వంతు పోతుంది—పూర్తిగా అదృష్టంపై ఆధారపడే ఆట.",
    part1Body3: "Ludo Dethroned లో రెండు ఆటలు ఉన్నాయి: 5-Way (5 ఆటగాళ్లు) మరియు 4-Way (4 ఆటగాళ్లు, లోపల 2-Way 1v1 ఆప్షన్‌తో). ప్రధాన సూత్రం: DON'T LET THE WINNER WIN THE MATCH!",
    part1Body4: "ఎవరైనా ~75%–80% పురోగతికి చేరుకోగానే, మిగిలిన ఆటగాళ్లు మరియు AI తాత్కాలిక ఒత్తిడితో లీడర్‌ను అడ్డుకుంటాయి.",
    part2Title: "భాగం II: రెండు పాచికలతో T20 వేగవంతమైన పోరాటం",
    part2Subtitle: "సేఫ్ Start & Star గడులు, స్టాక్ షీల్డ్స్, Gul or Pass? మరియు Auto-Play",
    part2Body1: "ప్రతి వంతుకు రెండు డైస్ ఉండటంతో కాయిన్లను విడదీసి నడపవచ్చు లేదా బలమైన రక్షణ నిర్మించవచ్చు.",
    part2Body2: "తప్పనిసరి క్యాప్చర్, Lucky 7, Lucky Wish మరియు 60/90/120 సెకన్ల టైమర్ మొదటి ఆటగాడు గెలిచిన క్షణమే మ్యాచ్‌ను ముగిస్తాయి.",
    part3Title: "భాగం III: ట్రాక్ అడుగులు & 12 అధికారిక నియమాలు",
    coreAimTitle: "లక్ష్యం & ట్రాక్ లెక్క",
    coreAimText: "5-Way లో 64 బయటి గడులు (0–63) + 5 రంగు హోమ్ + 1 సెంటర్ = 70 అడుగులు. 4-Way & 2-Way లో 52 గడుల బయటి వలయం (0–50 ఓపెన్ అడుగులు + 5 రంగు హోమ్ + 1 సెంటర్ = 57 అడుగులు). ముందుగా 4 కాయిన్లను రంగు హోమ్ పాత్‌కు చేర్చినవారే తక్షణ విజేత.",
    tenRulesTitle: "12 ప్రధాన నియమాలు",
    rules: [
      { num: 1, title: "5-Way, 4-Way & 2-Way మైదానాలు", desc: "5-Way (5 ఆటగాళ్లు) మరియు 4-Way (4 ఆటగాళ్లు + 2-Way 1v1 ఆప్షన్). 4 కాయిన్లు రంగు మార్గంలో చేరగానే వెంటనే గెలుపు." },
      { num: 2, title: "రెండు డైస్, డబుల్-ట్యాప్ & 3-కేస్ రక్షణ", desc: "విడివిడిగా నడపండి లేదా రెండు డైస్ మిగిలి ఉన్నప్పుడు యాక్టివ్ కాయిన్‌పై డబుల్-ట్యాప్ చేసి మొత్తం దూరం వెళ్లండి. ఒంటరి కాయిన్, 3 లోపల ఉన్నప్పుడు 4వ బయటి కాయిన్, లేదా మిగిలిన డైస్ వాడలేని 3 స్థితుల్లో 1 డైస్‌తో హోమ్ ప్రవేశం/గెలుపు నిషిద్ధం." },
      { num: 3, title: "6 అంకె & అపరిమిత 6+6", desc: "ఒక్క 6తో 1 కాయిన్ సేఫ్ స్టార్ట్‌కు వస్తుంది (అదనపు వంతు లేదు). డబుల్ 6 (6+6) పరిమితి లేని అదనపు వంతులు ఇస్తుంది." },
      { num: 4, title: "క్యాప్చర్, రీరోల్ & 1x లోకల్ షీల్డ్", desc: "సేఫ్ కాని గడిలో myCount >= otherCount అయితే 1 రీరోల్ వస్తుంది; లోకల్/AI ఆటల్లో దాడికి గురైన కాయిన్‌ను మ్యాచ్‌లో 1 సారి యాడ్ షీల్డ్‌తో రక్షించుకోవచ్చు." },
      { num: 5, title: "సురక్షిత గడులు (Start & Star)", desc: "అన్ని Start మరియు Star గడులు ప్రతి ఆటగాడికి సురక్షితం." },
      { num: 6, title: "స్టాక్ షీల్డ్ (2–4 కాయిన్లు)", desc: "ఒకే రంగు 2+ కాయిన్లు షీల్డ్‌గా ఉంటాయి; వాటిని పడగొట్టాలంటే కనీసం సమాన సంఖ్యతో దాడి చేయాలి." },
      { num: 7, title: "తప్పనిసరి క్యాప్చర్ (5-Way నియమం) & సేవ్", desc: "5-Way నియమం: వరుసగా 2 సింగిల్-డై క్యాప్చర్లు వీలైతే రెండూ తప్పనిసరి; లేకపోతే 1 (మొదటి డై తర్వాత తెరుచుకున్నవీ సహా). మొదటి 3 మ్యాచ్‌లలో వార్నింగ్, 4వ మ్యాచ్ నుండి 2x యాడ్ సేవ్ ఉంటుంది." },
      { num: 8, title: "సెంటర్ హోమ్ (\"Gul or Pass?\")", desc: "సరైన సంఖ్య అవసరం (4-Way 56 / 5-Way 69). ఒక్క కాయిన్ పూర్తి మొత్తంపై చేరినప్పుడు GUL (+బోనస్) లేదా PASS ఎంచుకోవచ్చు." },
      { num: 9, title: "Lucky 7", desc: "ఓపెన్ ట్రాక్‌పై 0 కాయిన్లు ఉండి బేస్‌లో ≥1 ఉన్నప్పుడే 1+6, 2+5, 3+4 వెంటనే 6+6 + అదనపు వంతుగా మారుతుంది." },
      { num: 10, title: "Lucky Wish (4 రోల్స్ + యాడ్)", desc: "ఐచ్ఛికం (6+6 తప్ప): సెట్/మార్పు చేస్తే 4 సాధారణ రోల్స్ వేచి ఆపై చిన్న యాడ్ చూసి గోల్డెన్ స్టార్ ✨ మ్యాచ్‌లో 1 సారి వాడవచ్చు." },
      { num: 11, title: "ఐచ్ఛిక టైమర్ (Auto-Play)", desc: "60/90/120 సెకన్లు లేదా ఆఫ్; టైమ్ సున్నా అయితే ఆటోమేటిక్‌గా చట్టపరమైన కదలిక జరుగుతుంది." },
      { num: 12, title: "త్యాగం, కూటమి & T20 ముగింపు", desc: "~75%–80% వద్ద మిగిలినవారు మరియు AI లీడర్‌ను అడ్డుకుంటారు; గెలుపుతో మ్యాచ్ వెంటనే ముగుస్తుంది." }
    ],
    part5Title: "భాగం IV: తరచుగా అడిగే ప్రశ్నలు",
    faqs: [
      { q: "5-Way మరియు 4-Way ట్రాక్ అడుగుల తేడా ఏమిటి?", a: "5-Way మొత్తం 70 అడుగులు (0–63 + 5 + 1); 4-Way & 2-Way 52 గడుల బయటి వలయంతో మొత్తం 57 అడుగులు (0–50 + 5 + 1)." },
      { q: "వాయిస్ రూమ్, ప్రైవేట్ విస్పర్ & ఆడియో సింథ్ ఎలా పనిచేస్తాయి?", a: "5-Way మరియు 4-Way రెండింటిలోనూ ఇప్పుడు ఒకే 10 MP3 ట్రాక్లు + కస్టమ్ పాట అప్‌లోడ్, 20 WebAudio సింథ్ మరియు 20 భాషలు ఉన్నాయి; అదనంగా 5-Way లో WebRTC లైవ్ కాల్ మరియు 4-Way లో WAV వాయిస్ నోట్స్ & Hidden/Transparent ప్రైవేట్ విస్పర్స్ ఉన్నాయి." }
    ],
    tableHeaders: { feature: "లక్షణం", classic: "సాధారణ లూడో", dethroned: "Ludo Dethroned 5-Way & 4-Way", commentary: "వివరణ" },
    tableRows: [
      { feature: "మోడ్ & అడుగులు", classic: "4 ఆటగాళ్లు మాత్రమే", dethroned: "5-Way (70 అడుగులు) & 4-Way / 2-Way (57 అడుగులు)", commentary: "1v1 నుండి 5-దిక్కుల పోరాటం." },
      { feature: "డైస్ & రక్షణ", classic: "1 డైస్", dethroned: "2 డైస్ + Start/Star + స్టాక్ షీల్డ్", commentary: "లోతైన వ్యూహాత్మక ఎంపికలు." },
      { feature: "వాయిస్ & సంగీతం", classic: "సాధారణ శబ్దాలు", dethroned: "WebRTC / విస్పర్ / 10 MP3 BGM + 20 భాషలు", commentary: "ఆటో-డకింగ్ ఆడియో ఇంజిన్." }
    ],
    dispatch: {
      badge: "రూపకర్త లేఖ • నం. #01",
      title: "నేను Ludo Dethroned ఎందుకు తయారు చేశాను: ముందున్నవారిని ఆపడానికి",
      teaser: "\"విజేతను గెలవనీయకండి\" — ఒక్క 6 కోసం విసుగ్గా ఎదురుచూడటం ఆపి, రెండు పాచికలు & వాయిస్ రూమ్స్ తెచ్చిన కథ.",
      greeting: "మిత్రులారా,",
      body1: "మరో సాధారణ డైస్ యాప్ పెట్టాలని నేను Ludo Dethroned చేయలేదు. పాత లూడో ఆట టేబుల్ మీద ఉత్సాహాన్ని నెమ్మదిగా చంపేయడం చూసి విసిగిపోయి దీన్ని నిర్మించాను.",
      body2: "మనమంతా ఆ బోర్ మ్యాచ్‌లు చూశాం—ఒక్క 6 కోసం ఎదురుచూస్తుంటే అదృష్టం ఉన్న ఒకరు ఎవరూ ఆపలేకుండా సులభంగా గెలిచేస్తారు.",
      body3: "సఆదత్ హసన్ మంటో మనిషి అసలు స్వభావాన్ని నిక్కచ్చిగా రాసినట్లే, ఆటలో పరువు పణంగా ఉన్నప్పుడు మర్యాదలు పోయి అందరి మనసులో ఒకే మాట వస్తుంది:",
      quote: "\"Jeetne wale ko match mat jeetne do.\"",
      quoteSub: "ముందున్నవారిని తేలికగా గెలవనివ్వకండి.",
      body4: "అందుకే 5-Way మరియు 4-Way (2-Way తో సహా) రెండింటినీ రెండు డైస్, తప్పనిసరి క్యాప్చర్, Lucky 7 మరియు లైవ్ వాయిస్ రూమ్స్‌తో మళ్లీ నిర్మించాము.",
      signoff: "ధైర్యంగా వేయండి, లీడర్‌ను గమనించండి — Shahbaz Yawer Khan"
    }
  }
};
