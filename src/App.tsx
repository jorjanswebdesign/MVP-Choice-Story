import { useMemo, useState } from "react";
import {
  Menu, X, Play, Heart, Star, BookOpen, Flame, Sparkles, Home, Library,
  Trophy, Settings, LogOut, ChevronRight, Sword, Shield, Wand2, Scale,
  RotateCcw, Search, Crown, Clock3, Check, ArrowLeft, Bookmark,
} from "lucide-react";
import throneImg from "/assets/f335f3ba082ece92-image_782b683c1fca.webp";
import battleImg from "/assets/2754c45329d906c1-image_a656ff5f8789.webp";
import strategyImg from "/assets/9ffe3cd40d6ab72a-image_25f396d9c5d4.webp";
import victoryImg from "/assets/559eba38fa5cb06f-image_2c98881996d5.webp";

type Stats = { power: number; army: number; magic: number; karma: number };
type Choice = { label: string; detail: string; effects: Partial<Stats>; next: string; consequence: string };
type Node = { id: string; chapter: string; title: string; image: string; text: string; choices: Choice[]; ending?: string };
type Story = {
  id: string; title: string; genre: string; chapters: number; rating: number; minutes: number;
  tag: "Popular" | "New"; cover: string; blurb: string; start: string; nodes: Record<string, Node>;
  source?: { label: string; url: string };
};

const STORIES: Story[] = [
  {
    id: "nazarick-war", title: "Nazarick War", genre: "Overlord Â· Vol. 16 Epilogue", chapters: 4, rating: 5.0, minutes: 14,
    tag: "New", cover: throneImg, start: "return",
    source: { label: "Watch Vol. 16 Epilogue on YouTube", url: "https://www.youtube.com/watch?v=C9gRN3BEdM0&list=PLBzp9rhGE5rWYQiHo-XxtuFu0Pwa5W_gt&index=35" },
    blurb: "Ainz returns from the Elf Country to find Nazarick already moving. The Slane Theocracy has crossed a line â€” decide how total the coming war will be.",
    nodes: {
      return: {
        id: "return", chapter: "Chapter 1", title: "Return from the Elf Country", image: throneImg,
        text: "The teleportation light fades and the cold halls of Nazarick close around you once more. The Elf Country is behind you, but the reports waiting on your desk are not: while you were away, the Slane Theocracy made its move, and your guardians have not been idle.",
        choices: [
          { label: "Read every report yourself", detail: "No decision until you know exactly what happened.", effects: { magic: 10, power: 6 }, next: "frozen", consequence: "Page after page, the picture sharpens. By the last report, your skeletal fingers are drumming the desk â€” the Theocracy has given you the perfect excuse." },
          { label: "Summon the guardians at once", detail: "War waits for no one, not even its king.", effects: { power: 14, army: 8, karma: -6 }, next: "council", consequence: "Messengers scatter through the tomb. Within the hour, every floor guardian kneels before the throne, hungry for orders." },
          { label: "Inspect Nazarick's defenses first", detail: "Make sure the tomb is ready for anything.", effects: { army: 14, magic: 6 }, next: "frozen", consequence: "Traps armed, undead legions ranked, vaults sealed. Nazarick could withstand the world itself. Now it may get the chance to prove it." },
          { label: "Keep your return secret", detail: "Let the Theocracy think you are still away.", effects: { magic: 14, karma: -4 }, next: "frozen", consequence: "No announcements, no processions. As far as the outside world knows, the Sorcerer King is still abroad â€” exactly the mistake you want them to keep making." },
        ],
      },
      frozen: {
        id: "frozen", chapter: "Chapter 2", title: "The Frozen Prison", image: strategyImg,
        text: "Albedo is waiting for you in the Frozen Prison, composed as ever, her preparations already complete. She reports, bows, and returns to her work in your quarters â€” Nazarick's machine never stopped turning while you were gone. Now it waits for a direction.",
        choices: [
          { label: "Praise her vigilance", detail: "Loyalty this perfect deserves to be named.", effects: { karma: 12, power: 4 }, next: "council", consequence: "Her composure cracks for exactly one heartbeat. \"Everything is for you, Lord Ainz.\" The guardians who hear of it work twice as hard that night." },
          { label: "Ask what the Theocracy fears most", detail: "Strike where it will hurt them longest.", effects: { magic: 12, power: 8 }, next: "council", consequence: "Albedo's smile turns thin and pleased. She unrolls a second map â€” not of armies, but of shrines, relics, and the faith that holds their nation together." },
          { label: "Order full mobilization prepared", detail: "Every floor, every legion, ready to move.", effects: { army: 16, karma: -8 }, next: "council", consequence: "Deep below, crypt doors grind open. Death knights take up their swords in the dark, ten thousand at a time." },
          { label: "Ask if war can still be avoided", detail: "Even an overlord counts the cost first.", effects: { karma: 14, power: -6 }, next: "council", consequence: "Albedo answers without hesitation: the Theocracy chose this. But she notes the question down â€” mercy from you is a weapon too, if aimed well." },
        ],
      },
      council: {
        id: "council", chapter: "Chapter 3", title: "The War Council", image: strategyImg,
        text: "The guardians gather around the map of the Slane Theocracy. Demiurge's plan is elegant, Albedo's is thorough, and both end the same way: annihilation. The only question left is what you are willing to stop, spend, and sacrifice to make it certain.",
        choices: [
          { label: "Halt all Sorcerer Kingdom operations", detail: "Every resource turns toward the war.", effects: { army: 18, power: 10, karma: -10 }, next: "mobilization", consequence: "Trade freezes, projects stop, officials stare at the sealed order in disbelief. The whole kingdom holds its breath â€” Nazarick is going to war." },
          { label: "Strike their border forces first", detail: "A warning written in their own blood.", effects: { power: 16, army: -8, karma: -6 }, next: "mobilization", consequence: "The border garrisons vanish in a single night. No survivors, no message â€” the silence itself is the message." },
          { label: "Send shadows before soldiers", detail: "Spies, doppelgÃ¤ngers, and quiet knives.", effects: { magic: 16, power: 6 }, next: "ending-shadow", consequence: "By the time the Theocracy's cardinals meet to discuss the threat, half the people in the room already work for you." },
          { label: "Demand their surrender", detail: "One chance. Publicly. On your terms.", effects: { karma: 16, power: 8 }, next: "mobilization", consequence: "Your ultimatum is read aloud in their capital. The cardinals laugh â€” and every neighboring kingdom quietly notes that you offered, and they refused." },
        ],
      },
      mobilization: {
        id: "mobilization", chapter: "Chapter 4", title: "Full Mobilization", image: battleImg,
        text: "Nazarick stands ready: legions ranked, guardians armed, the Sorcerer Kingdom stilled to a single purpose. Across the border, the Slane Theocracy prays to gods who are not answering. The final order is yours alone.",
        choices: [
          { label: "Declare total war", detail: "The Theocracy will cease to exist.", effects: { power: 20, army: 12, karma: -18 }, next: "ending-total-war", consequence: "You rise from the throne and give the order. Below you, the greatest army in the world begins to move â€” and does not stop." },
          { label: "Crush their military, spare the cities", detail: "Break their power, not their people.", effects: { karma: 18, power: 10, army: -6 }, next: "ending-measured", consequence: "Their armies and scriptures burn; their farmers and children live to tell of the king who could have done worse. Fear and gratitude make strong chains." },
          { label: "Wait â€” let them strike first", detail: "Make them the aggressors before the world.", effects: { magic: 14, karma: 10, power: -4 }, next: "ending-shadow", consequence: "You wait, perfectly still, perfectly ready. When their desperate first strike comes, it lands exactly where Demiurge predicted â€” and the world sees who started this war." },
        ],
      },
      "ending-total-war": {
        id: "ending-total-war", chapter: "Ending", title: "Nazarick at War", image: battleImg, ending: "Nazarick at War",
        text: "The epilogue ends where the next volume begins: with Nazarick fully mobilized and the Slane Theocracy's days numbered. Whatever the cardinals planned, they planned it for a king who was away. He is home now.",
        choices: [],
      },
      "ending-measured": {
        id: "ending-measured", chapter: "Ending", title: "The Measured Overlord", image: victoryImg, ending: "Measured Overlord",
        text: "The Theocracy falls, but its people survive under a peace they never expected from the undead king. In Nazarick, Albedo files the outcome under a new heading: conquest, with the kingdom intact and owing you everything.",
        choices: [],
      },
      "ending-shadow": {
        id: "ending-shadow", chapter: "Ending", title: "War in the Shadows", image: strategyImg, ending: "War in the Shadows",
        text: "No banners cross the border â€” yet. The Theocracy rots from inside while Nazarick watches, patient and prepared. When the real war begins, it will already be half won. Demiurge could not be prouder.",
        choices: [],
      },
    },
  },
  {
    id: "lich-king", title: "Rise of the Lich King", genre: "Dark Fantasy", chapters: 12, rating: 4.9, minutes: 18,
    tag: "Popular", cover: throneImg, start: "awakening",
    blurb: "You wake on a frozen throne with an army of the dead kneeling below. The living kingdoms have already sent their heroes.",
    nodes: {
      awakening: {
        id: "awakening", chapter: "Chapter 1", title: "The Frozen Throne", image: throneImg,
        text: "Frost cracks along the arm of your throne. Below the dais, ten thousand hollow eyes wait for a single word. Beyond the mountains, the capital of Valmere rings its war bells â€” they have heard you are awake.",
        choices: [
          { label: "Raise the fallen legion", detail: "Wake every soldier buried beneath the ice.", effects: { army: 18, magic: 8, karma: -10 }, next: "council", consequence: "The glacier groans. Rank after rank of the ancient dead climb into the pale light and kneel. Your army doubles before dawn." },
          { label: "March on the capital now", detail: "Strike before Valmere can gather its allies.", effects: { power: 14, army: 6, karma: -6 }, next: "battle", consequence: "You do not wait for omens or councils. By nightfall your banners stand on the ridge above a burning horizon." },
          { label: "Send wraiths to spy", detail: "Learn the capital's defenses first.", effects: { magic: 14, power: 4 }, next: "council", consequence: "Your wraiths slip through chimneys and keyholes. By morning you know every gate, guard rotation, and secret tunnel in Valmere." },
          { label: "Spare the border villages", detail: "Let the living see you are not a monster.", effects: { karma: 16, power: -6 }, next: "council", consequence: "You order your legions around the villages. A child leaves bread at the roadside. For the first time in a century, someone thanks the Lich King." },
        ],
      },
      council: {
        id: "council", chapter: "Chapter 2", title: "The War Council", image: strategyImg,
        text: "Your demon strategist unrolls a map inked in ash. \"Three roads to the capital, my king. The river road is fast, the mountain pass is hidden, and the old king's roadâ€¦ is exactly where they expect you.\"",
        choices: [
          { label: "Take the hidden mountain pass", detail: "Arrive unseen, but the climb will cost you.", effects: { army: -8, power: 12 }, next: "battle", consequence: "A hundred skeletons shatter on the ice â€” but at dawn your army pours over the ridge where no sentry was watching." },
          { label: "Freeze the river and cross", detail: "A show of magic the capital will never forget.", effects: { magic: 16, karma: -8 }, next: "battle", consequence: "The river stops mid-current, boats locked in glass. Your legion crosses in silence while the city watches from its walls." },
          { label: "Send an envoy with terms", detail: "Offer Valmere peace â€” on your conditions.", effects: { karma: 12, power: 6 }, next: "envoy", consequence: "Your envoy rides out under a white banner. The gates open just wide enough to let him inâ€¦ and the bells stop ringing." },
          { label: "Take the old king's road", detail: "Let them see you coming. Let them fear.", effects: { power: 16, army: -10 }, next: "battle", consequence: "You walk the road of kings in full view of their archers. Arrows fall like rain. None of them reach you." },
        ],
      },
      envoy: {
        id: "envoy", chapter: "Chapter 3", title: "Terms of Peace", image: strategyImg,
        text: "The envoy returns at dusk, carrying the queen's seal. Valmere will open its gates and crown you protector of the realm â€” if you swear never to raise its dead.",
        choices: [
          { label: "Swear the oath", detail: "Rule the living, not just the dead.", effects: { karma: 20, magic: -6 }, next: "ending-merciful", consequence: "You speak the oath before both armies. The queen herself places the crown of Valmere in your cold hands." },
          { label: "Accept â€” then break it later", detail: "A crown first. Power after.", effects: { power: 14, karma: -16 }, next: "ending-conqueror", consequence: "The gates open. The city cheers. And deep beneath the cathedral, the royal crypt begins to stir." },
          { label: "Refuse and attack at dawn", detail: "No conditions. No mercy.", effects: { power: 10, karma: -12 }, next: "battle", consequence: "You burn the queen's letter in green fire. By dawn, the sky over Valmere is already orange." },
        ],
      },
      battle: {
        id: "battle", chapter: "Chapter 3", title: "The Burning Capital", image: battleImg,
        text: "Valmere burns. Your undead legions clash with the queen's knights in streets of fire, and on the cathedral steps the last hero of the realm raises a sword of sunlight. \"Face me, Lich King!\"",
        choices: [
          { label: "Duel the hero yourself", detail: "One king against one legend.", effects: { power: 18, karma: 6 }, next: "ending-conqueror", consequence: "Sunlight meets frost. When the steam clears, the hero kneels â€” beaten, breathing, and astonished to still be alive." },
          { label: "Raise the fallen knights", detail: "Turn their own dead against them.", effects: { army: 20, karma: -20 }, next: "ending-dread", consequence: "The knights who fell an hour ago stand back up, eyes burning blue. The living army breaks and runs from its own brothers." },
          { label: "Call a ceasefire", detail: "You came for a crown, not ashes.", effects: { karma: 18, power: -4 }, next: "ending-merciful", consequence: "Your legions halt mid-strike. In the sudden quiet, the queen walks through the fire to meet you, crown in hand." },
          { label: "Unleash the frost storm", detail: "End the battle in a single spell.", effects: { magic: 20, army: -12 }, next: "ending-dread", consequence: "Winter falls on Valmere in one heartbeat. When it lifts, the battle is over â€” and so is much of the city." },
        ],
      },
      "ending-conqueror": {
        id: "ending-conqueror", chapter: "Ending", title: "The Conqueror King", image: victoryImg, ending: "Conqueror King",
        text: "From the highest tower of Valmere you look over a kingdom that is finally, entirely yours. The dead guard the walls. The living bow in the streets. Somewhere below, a bard is already writing the song â€” and getting your name wrong.",
        choices: [],
      },
      "ending-merciful": {
        id: "ending-merciful", chapter: "Ending", title: "The Merciful King", image: victoryImg, ending: "Merciful King",
        text: "They still call you the Lich King, but now the border villages leave lanterns lit for your patrols. The queen rules beside you, the dead rest undisturbed, and for the first time in a thousand years, the throne feels almost warm.",
        choices: [],
      },
      "ending-dread": {
        id: "ending-dread", chapter: "Ending", title: "The Dread Sovereign", image: battleImg, ending: "Dread Sovereign",
        text: "Valmere is yours, and no one left alive will ever say your name above a whisper. The kingdom is silent, obedient, and empty. On the frozen throne, you finally understand what the last Lich King tried to warn you about.",
        choices: [],
      },
    },
  },
  {
    id: "burning-capital", title: "Ashes of the Capital", genre: "War Drama", chapters: 8, rating: 4.7, minutes: 12,
    tag: "Popular", cover: battleImg, start: "walls",
    blurb: "You are the last captain of Valmere's guard on the night the dead arrive. Hold the city, or save its people â€” you cannot do both.",
    nodes: {
      walls: {
        id: "walls", chapter: "Chapter 1", title: "Bells at Midnight", image: battleImg,
        text: "The bells start at midnight. From the wall you can see them â€” a sea of blue-eyed dead flowing toward the gates, and behind them, a crowned figure on a horse of bone.",
        choices: [
          { label: "Hold the main gate", detail: "Your best soldiers, at the weakest point.", effects: { power: 12, army: -8 }, next: "streets", consequence: "The gate holds for three hours. Three hours is enough for half the city to reach the harbor." },
          { label: "Evacuate the lower city", detail: "People before walls.", effects: { karma: 16, power: -6 }, next: "streets", consequence: "You abandon the outer wall and spend the night carrying children through smoke. The dead take empty streets." },
          { label: "Burn the granaries", detail: "Deny the enemy â€” and starve your own.", effects: { power: 8, karma: -12 }, next: "streets", consequence: "The fires light the whole valley. Whatever happens tonight, no army will winter in Valmere." },
        ],
      },
      streets: {
        id: "streets", chapter: "Chapter 2", title: "Streets of Fire", image: battleImg,
        text: "Dawn is an hour away. The queen's messenger finds you in the cathedral square: \"Her Majesty will negotiate â€” but only if someone buys her the time.\"",
        choices: [
          { label: "Lead a last charge", detail: "Buy the queen her hour with steel.", effects: { power: 16, army: -14 }, next: "ending-hero", consequence: "Forty riders follow you into the fire. The bells ring once more â€” for the negotiation, and for you." },
          { label: "Guard the harbor escape", detail: "Get the last ships out.", effects: { karma: 14, army: -6 }, next: "ending-savior", consequence: "You hold the dock until the final ship clears the harbor, then cut the moorings and swim for it." },
          { label: "Surrender the square", detail: "End the dying now.", effects: { karma: 8, power: -10 }, next: "ending-savior", consequence: "You lay down your sword. The dead stop. In the quiet, you hear the queen's herald begin to speak." },
        ],
      },
      "ending-hero": { id: "ending-hero", chapter: "Ending", title: "The Last Captain", image: victoryImg, ending: "Last Captain", text: "Valmere survives, and your name is carved above the rebuilt gate. Children who were not born that night will grow up hearing how the captain bought the dawn.", choices: [] },
      "ending-savior": { id: "ending-savior", chapter: "Ending", title: "Savior of the Harbor", image: victoryImg, ending: "Savior of the Harbor", text: "The city falls, but its people live â€” and a people, unlike a wall, can rebuild. Years later, the new Valmere across the bay names its first street after you.", choices: [] },
    },
  },
  {
    id: "demon-strategist", title: "The Demon Strategist", genre: "Intrigue", chapters: 10, rating: 4.8, minutes: 15,
    tag: "New", cover: strategyImg, start: "map",
    blurb: "Every king wants your war map. Every assassin wants your head. Out-plan them all in a court where the pieces move back.",
    nodes: {
      map: {
        id: "map", chapter: "Chapter 1", title: "The Map of Ash", image: strategyImg,
        text: "Three letters arrive with breakfast: the Lich King offers gold, the queen offers a title, and someone unsigned offers a warning â€” leave the capital tonight, or don't wake up.",
        choices: [
          { label: "Serve the Lich King", detail: "Gold, and an army that never sleeps.", effects: { power: 12, karma: -8 }, next: "court", consequence: "By noon you are drawing invasion routes in ash while skeleton scribes take notes." },
          { label: "Serve the queen", detail: "A title, and a court full of knives.", effects: { power: 8, karma: 8 }, next: "court", consequence: "The queen makes you Lord Strategist before the whole court. Half of them applaud. Half start plotting." },
          { label: "Sell plans to both sides", detail: "Double gold, double danger.", effects: { magic: 10, karma: -14 }, next: "court", consequence: "Two maps leave your study that night. Only one of them is true. You keep a third for yourself." },
        ],
      },
      court: {
        id: "court", chapter: "Chapter 2", title: "Pieces That Move Back", image: strategyImg,
        text: "On the eve of battle, you discover the truth: whichever side wins, the survivor plans to execute you as a loose end. Your move, strategist.",
        choices: [
          { label: "Arrange a stalemate", detail: "A war nobody wins keeps you necessary.", effects: { magic: 16, power: 6 }, next: "ending-puppet", consequence: "Both armies arrive at the same bridge, at the same hour, equally exhausted. The truce writes itself." },
          { label: "Betray your employer first", detail: "Strike the winning blow yourself.", effects: { power: 16, karma: -12 }, next: "ending-puppet", consequence: "Your secret third map ends the war in a day â€” and puts your own banner over the capital." },
          { label: "Vanish before dawn", detail: "The best move is leaving the board.", effects: { karma: 10, power: -6 }, next: "ending-ghost", consequence: "They find your study empty, the map burned, and a single chess piece left standing. A pawn, promoted." },
        ],
      },
      "ending-puppet": { id: "ending-puppet", chapter: "Ending", title: "Master of the Board", image: victoryImg, ending: "Master of the Board", text: "Kings rise and fall, but the hand that draws the map endures. In time, they stop calling you strategist. They call you the power behind every throne.", choices: [] },
      "ending-ghost": { id: "ending-ghost", chapter: "Ending", title: "The Ghost Strategist", image: strategyImg, ending: "Ghost Strategist", text: "Somewhere across the sea, a quiet scholar sells chess problems in a market stall. Every few years, a king receives an unsigned letter â€” and changes his plans.", choices: [] },
    },
  },
  {
    id: "crown-of-ashes", title: "Crown of Ashes", genre: "Romance / Fantasy", chapters: 9, rating: 4.6, minutes: 11,
    tag: "New", cover: victoryImg, start: "coronation",
    blurb: "The war is over and the crown is yours â€” but the queen you defeated now lives in your palace, and she is planning something.",
    nodes: {
      coronation: {
        id: "coronation", chapter: "Chapter 1", title: "The Day After Victory", image: victoryImg,
        text: "The conquered kingdom kneels in the courtyard. Among them, head high, stands Queen Elira â€” the only person here who is not afraid of you.",
        choices: [
          { label: "Offer her a seat beside you", detail: "Rule together, or not at all.", effects: { karma: 14, power: 4 }, next: "palace", consequence: "\"Careful,\" she says, taking the seat. \"People will talk.\" She is smiling when she says it." },
          { label: "Keep her under guard", detail: "Trust is earned, not given.", effects: { power: 10, karma: -6 }, next: "palace", consequence: "She thanks the guards by name within a week. By the second week, they are bringing her books." },
          { label: "Ask what she would do", detail: "She ruled this land. You only took it.", effects: { magic: 8, karma: 10 }, next: "palace", consequence: "She studies you for a long moment. \"Feed the south first,\" she says. \"Then we'll talk about the rest.\"" },
        ],
      },
      palace: {
        id: "palace", chapter: "Chapter 2", title: "What She Was Planning", image: victoryImg,
        text: "A month later she shows you the letters: her loyalists were ready to rise â€” until she told them to stand down. \"I chose this kingdom over my crown,\" she says. \"Now choose.\"",
        choices: [
          { label: "Marry her and unite the realm", detail: "Two crowns, one kingdom.", effects: { karma: 18, power: 10 }, next: "ending-united", consequence: "The wedding bells ring in a city that burned a season ago. This time, nobody is afraid of the sound." },
          { label: "Give her back her crown", detail: "An ally is worth more than a province.", effects: { karma: 16, power: -8 }, next: "ending-allies", consequence: "You place the crown on her head yourself. Her first decree as queen again: an alliance, sealed in front of both courts." },
          { label: "Rule alone, as planned", detail: "Sentiment is a weakness.", effects: { power: 14, karma: -14 }, next: "ending-alone", consequence: "She bows, perfectly polite, and leaves for exile. The palace is very quiet after that. It stays quiet for years." },
        ],
      },
      "ending-united": { id: "ending-united", chapter: "Ending", title: "Two Crowns", image: victoryImg, ending: "Two Crowns", text: "Historians will argue about who truly ruled. The kingdom does not care â€” it has never been richer, safer, or more at peace.", choices: [] },
      "ending-allies": { id: "ending-allies", chapter: "Ending", title: "The Alliance", image: victoryImg, ending: "The Alliance", text: "Two kingdoms, two crowns, one unbreakable alliance. And every spring, a letter arrives from Queen Elira that is not about politics at all.", choices: [] },
      "ending-alone": { id: "ending-alone", chapter: "Ending", title: "The Quiet Palace", image: throneImg, ending: "Quiet Palace", text: "You kept the crown, the kingdom, and the plan. Some nights, on the throne, you wonder what the other story would have felt like.", choices: [] },
    },
  },
];

type Screen = "home" | "stories" | "favorites" | "endings" | "continue" | "settings" | "play";
type Progress = { storyId: string; nodeId: string; stats: Stats; steps: number };

const STAT_META: { key: keyof Stats; label: string; icon: typeof Sword }[] = [
  { key: "power", label: "Power", icon: Sword },
  { key: "army", label: "Army", icon: Shield },
  { key: "magic", label: "Magic", icon: Wand2 },
  { key: "karma", label: "Karma", icon: Scale },
];
const LETTERS = ["A", "B", "C", "D"];
const clamp = (n: number) => Math.max(0, Math.min(100, n));

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [drawer, setDrawer] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [filter, setFilter] = useState<"All" | "Popular" | "New">("All");
  const [query, setQuery] = useState("");
  const [progress, setProgress] = useState<Progress | null>(null);
  const [pending, setPending] = useState<{ choice: Choice } | null>(null);
  const [endings, setEndings] = useState<{ storyId: string; title: string }[]>([]);
  const [textSize, setTextSize] = useState<"S" | "M" | "L">("M");
  const [accent, setAccent] = useState<"gold" | "violet" | "crimson">("gold");

  const accentColor = accent === "gold" ? "#c9a227" : accent === "violet" ? "#9d7bff" : "#e0455a";
  const story = progress ? STORIES.find((s) => s.id === progress.storyId)! : null;
  const node = story && progress ? story.nodes[progress.nodeId] : null;

  const visibleStories = useMemo(() => {
    let list = STORIES;
    if (screen === "favorites") list = list.filter((s) => favorites.includes(s.id));
    else if (filter !== "All") list = list.filter((s) => s.tag === filter);
    const q = query.trim().toLowerCase();
    if (q) list = list.filter((s) => `${s.title} ${s.genre}`.toLowerCase().includes(q));
    return list;
  }, [screen, filter, favorites, query]);

  function go(next: Screen) { setScreen(next); setDrawer(false); window.scrollTo({ top: 0 }); }

  function startStory(id: string) {
    const s = STORIES.find((x) => x.id === id)!;
    setProgress({ storyId: id, nodeId: s.start, stats: { power: 50, army: 50, magic: 50, karma: 50 }, steps: 0 });
    setPending(null);
    go("play");
  }

  function choose(choice: Choice) {
    if (!progress) return;
    const stats = { ...progress.stats };
    (Object.keys(choice.effects) as (keyof Stats)[]).forEach((k) => { stats[k] = clamp(stats[k] + (choice.effects[k] ?? 0)); });
    setProgress({ ...progress, stats });
    setPending({ choice });
  }

  function advance() {
    if (!progress || !pending || !story) return;
    const nextNode = story.nodes[pending.choice.next];
    setProgress({ ...progress, nodeId: pending.choice.next, steps: progress.steps + 1 });
    setPending(null);
    if (nextNode.ending) {
      setEndings((prev) => prev.some((e) => e.storyId === story.id && e.title === nextNode.ending) ? prev : [...prev, { storyId: story.id, title: nextNode.ending! }]);
    }
    window.scrollTo({ top: 0 });
  }

  function toggleFav(id: string) {
    setFavorites((prev) => prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]);
  }

  function doLogin() {
    const name = nameInput.trim() || "Reader";
    const email = emailInput.trim() || "reader@gmail.com";
    setUser({ name, email });
    setLoginOpen(false);
    setDrawer(false);
  }

  const menuItems: { label: string; icon: typeof Home; action: () => void; active: boolean }[] = [
    { label: "Home", icon: Home, action: () => go("home"), active: screen === "home" },
    { label: "All Stories", icon: Library, action: () => { setFilter("All"); go("stories"); }, active: screen === "stories" && filter === "All" },
    { label: "Popular", icon: Flame, action: () => { setFilter("Popular"); go("stories"); }, active: screen === "stories" && filter === "Popular" },
    { label: "New Stories", icon: Sparkles, action: () => { setFilter("New"); go("stories"); }, active: screen === "stories" && filter === "New" },
    { label: "My Favorites", icon: Heart, action: () => go("favorites"), active: screen === "favorites" },
    { label: "Continue Playing", icon: Bookmark, action: () => go("continue"), active: screen === "continue" },
    { label: "My Endings", icon: Trophy, action: () => go("endings"), active: screen === "endings" },
    { label: "Settings", icon: Settings, action: () => go("settings"), active: screen === "settings" },
  ];

  const storyCard = (s: Story) => (
    <article key={s.id} className="overflow-hidden rounded-2xl border bg-[var(--surface)]" style={{ borderColor: "var(--line)" }}>
      <div className="relative">
        <img src={s.cover} alt={s.title} className="h-36 w-full object-cover sm:h-44" />
        <span className="absolute left-2 top-2 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-black" style={{ background: accentColor }}>{s.tag}</span>
        <button aria-label={favorites.includes(s.id) ? `Remove ${s.title} from favorites` : `Add ${s.title} to favorites`}
          onClick={() => toggleFav(s.id)}
          className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white backdrop-blur">
          <Heart size={17} fill={favorites.includes(s.id) ? "#e0455a" : "none"} color={favorites.includes(s.id) ? "#e0455a" : "#fff"} />
        </button>
      </div>
      <div className="p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: accentColor }}>{s.genre}</p>
        <h3 className="font-display mt-1 text-base font-bold leading-snug [overflow-wrap:anywhere]">{s.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--muted)]">{s.blurb}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--muted)]">
          <span className="inline-flex items-center gap-1"><BookOpen size={13} />{s.chapters} chapters</span>
          <span className="inline-flex items-center gap-1"><Star size={13} fill={accentColor} color={accentColor} />{s.rating.toFixed(1)}</span>
          <span className="inline-flex items-center gap-1"><Clock3 size={13} />{s.minutes} min</span>
        </div>
        {s.source && (
          <a href={s.source.url} target="_blank" rel="noopener noreferrer"
            className="mt-3 block text-sm font-semibold underline decoration-dotted underline-offset-4 [overflow-wrap:anywhere]"
            style={{ color: accentColor }}>
            {s.source.label} â†—
          </a>
        )}
        <button onClick={() => startStory(s.id)}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 font-display text-sm font-bold uppercase tracking-wider text-black transition hover:brightness-110"
          style={{ background: accentColor }}>
          <Play size={15} fill="currentColor" /> Play
        </button>
      </div>
    </article>
  );

  const heading = screen === "favorites" ? "My Favorites"
    : screen === "endings" ? "My Endings"
    : screen === "continue" ? "Continue Playing"
    : screen === "settings" ? "Settings"
    : filter === "Popular" ? "Popular Stories"
    : filter === "New" ? "New Stories" : "All Stories";

  return (
    <div data-safe-area-inset-root className="min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--ink)]"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}>

      {/* Header */}
      <header data-safe-area-sticky-top className="sticky z-30 border-b border-[var(--line)] bg-[#07050d]/92 backdrop-blur"
        style={{ top: "var(--safe-area-inset-top)" }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <button aria-label="Open menu" onClick={() => setDrawer(true)} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[var(--line)] bg-[var(--surface)]">
            <Menu size={20} />
          </button>
          <button onClick={() => go("home")} className="font-display min-w-0 text-center text-sm font-bold uppercase tracking-[0.14em] sm:text-base">
            <span style={{ color: accentColor }}>MVP</span> Choice Story
          </button>
          {user ? (
            <button aria-label="Open menu" onClick={() => setDrawer(true)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full font-display text-sm font-bold text-black" style={{ background: accentColor }}>
              {user.name.charAt(0).toUpperCase()}
            </button>
          ) : (
            <button onClick={() => setLoginOpen(true)} className="shrink-0 rounded-xl px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-black" style={{ background: accentColor }}>
              Login
            </button>
          )}
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 pb-16">
        {screen === "home" && (
          <div className="anim-rise">
            {/* Hero */}
            <section className="relative -mx-4 overflow-hidden sm:mx-0 sm:mt-6 sm:rounded-3xl sm:border sm:border-[var(--line)]">
              <img src={throneImg} alt="The Lich King seated on his frozen throne" className="h-[430px] w-full object-cover object-top sm:h-[520px]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07050d] via-[#07050d]/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                <h1 className="font-display max-w-xl text-[clamp(1.7rem,6vw,3.2rem)] font-extrabold leading-[1.08]">
                  Your Choice. Your Story. <span style={{ color: accentColor }}>Your Ending.</span>
                </h1>
                <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[#e6ddcb] sm:text-base">
                  Play interactive light novel stories. Every choice changes your stats, the story, and the ending you unlock.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button onClick={() => startStory("nazarick-war")} className="flex items-center gap-2 rounded-xl px-5 py-3 font-display text-sm font-bold uppercase tracking-wider text-black hover:brightness-110" style={{ background: accentColor }}>
                    <Play size={16} fill="currentColor" /> Start Playing
                  </button>
                  {!user && (
                    <button onClick={() => setLoginOpen(true)} className="flex items-center gap-2 rounded-xl border border-white/40 bg-black/50 px-5 py-3 font-display text-sm font-bold uppercase tracking-wider text-white backdrop-blur hover:bg-black/70">
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-white font-sans text-[11px] font-bold text-[#4285f4]">G</span>
                      Login with Google
                    </button>
                  )}
                </div>
              </div>
            </section>

            {progress && story && node && !node.ending && (
              <button onClick={() => go("play")} className="mt-5 flex w-full items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-3 text-left">
                <img src={node.image} alt={story.title} className="h-14 w-14 shrink-0 rounded-xl object-cover" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: accentColor }}>Continue Â· {node.chapter}</span>
                  <span className="font-display block truncate font-bold">{story.title} â€” {node.title}</span>
                </span>
                <ChevronRight className="shrink-0 text-[var(--muted)]" />
              </button>
            )}

            {/* Featured */}
            <section className="mt-10">
              <div className="flex items-end justify-between gap-3">
                <h2 className="font-display text-xl font-bold sm:text-2xl">Featured Stories</h2>
                <button onClick={() => { setFilter("All"); go("stories"); }} className="shrink-0 text-sm font-semibold" style={{ color: accentColor }}>View all</button>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 lg:grid-cols-4">
                {STORIES.map(storyCard)}
              </div>
            </section>

            {/* How it works */}
            <section className="mt-12">
              <h2 className="font-display text-xl font-bold sm:text-2xl">How It Works</h2>
              <ol className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                  { icon: BookOpen, t: "Read the Scene", d: "Each chapter drops you into a moment that matters." },
                  { icon: Crown, t: "Choose Aâ€“D", d: "Four choices. No take-backs." },
                  { icon: Sword, t: "Stats Change", d: "Power, Army, Magic and Karma rise and fall." },
                  { icon: Trophy, t: "Unlock an Ending", d: "Replay to find every ending in the story." },
                ].map((step, i) => (
                  <li key={step.t} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
                    <step.icon size={22} style={{ color: accentColor }} />
                    <p className="font-display mt-3 text-sm font-bold">{i + 1}. {step.t}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{step.d}</p>
                  </li>
                ))}
              </ol>
            </section>

            <footer className="mt-14 border-t border-[var(--line)] pt-5 text-center text-sm text-[var(--muted)]">
              MVP Choice Story Â© 2026
            </footer>
          </div>
        )}

        {(screen === "stories" || screen === "favorites") && (
          <div className="anim-rise pt-6">
            <h1 className="font-display text-[clamp(1.5rem,5vw,2.2rem)] font-extrabold">{heading}</h1>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="flex flex-1 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5">
                <Search size={17} className="shrink-0 text-[var(--muted)]" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search stories or genres"
                  className="w-full min-w-0 bg-transparent text-[15px] outline-none placeholder:text-[var(--muted)]" />
              </label>
              {screen === "stories" && (
                <div className="flex gap-2" role="group" aria-label="Story filter">
                  {(["All", "Popular", "New"] as const).map((f) => (
                    <button key={f} onClick={() => setFilter(f)}
                      className="rounded-full border px-4 py-2 text-sm font-semibold"
                      style={filter === f
                        ? { background: accentColor, color: "#000", borderColor: accentColor }
                        : { borderColor: "var(--line)", color: "var(--muted)" }}>
                      {f}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {visibleStories.length === 0 ? (
              <p className="mt-10 text-center text-[var(--muted)]">
                {screen === "favorites" ? "No favorites yet â€” tap the heart on any story." : "No stories match that search."}
              </p>
            ) : (
              <div className="mt-5 grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 lg:grid-cols-4">
                {visibleStories.map(storyCard)}
              </div>
            )}
          </div>
        )}

        {screen === "continue" && (
          <div className="anim-rise pt-6">
            <h1 className="font-display text-[clamp(1.5rem,5vw,2.2rem)] font-extrabold">Continue Playing</h1>
            {progress && story && node && !node.ending ? (
              <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] sm:flex">
                <img src={node.image} alt={story.title} className="h-44 w-full object-cover sm:h-auto sm:w-64" />
                <div className="p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: accentColor }}>{node.chapter} Â· {node.title}</p>
                  <h2 className="font-display mt-1 text-xl font-bold">{story.title}</h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">{node.text}</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button onClick={() => go("play")} className="flex items-center gap-2 rounded-xl px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-black" style={{ background: accentColor }}>
                      <Play size={15} fill="currentColor" /> Resume
                    </button>
                    <button onClick={() => startStory(story.id)} className="flex items-center gap-2 rounded-xl border border-[var(--line)] px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider">
                      <RotateCcw size={15} /> Restart
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-8 text-center">
                <p className="text-[var(--muted)]">No story in progress.</p>
                <button onClick={() => { setFilter("All"); go("stories"); }} className="mt-4 rounded-xl px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-black" style={{ background: accentColor }}>
                  Browse Stories
                </button>
              </div>
            )}
          </div>
        )}

        {screen === "endings" && (
          <div className="anim-rise pt-6">
            <h1 className="font-display text-[clamp(1.5rem,5vw,2.2rem)] font-extrabold">My Endings</h1>
            {endings.length === 0 ? (
              <p className="mt-8 text-center text-[var(--muted)]">No endings unlocked yet â€” finish a story to earn your first.</p>
            ) : (
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {endings.map((e) => {
                  const s = STORIES.find((x) => x.id === e.storyId)!;
                  return (
                    <li key={`${e.storyId}-${e.title}`} className="flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-3">
                      <img src={s.cover} alt={s.title} className="h-16 w-16 shrink-0 rounded-xl object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: accentColor }}>
                          <Trophy size={12} /> Ending unlocked
                        </p>
                        <p className="font-display truncate font-bold">{e.title}</p>
                        <p className="truncate text-sm text-[var(--muted)]">{s.title}</p>
                      </div>
                      <button onClick={() => startStory(s.id)} className="shrink-0 rounded-lg border border-[var(--line)] px-3 py-2 text-xs font-bold uppercase tracking-wide">Replay</button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}

        {screen === "settings" && (
          <div className="anim-rise mx-auto max-w-xl pt-6">
            <h1 className="font-display text-[clamp(1.5rem,5vw,2.2rem)] font-extrabold">Settings</h1>
            <div className="mt-5 space-y-4">
              <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <h2 className="font-display font-bold">Story text size</h2>
                <div className="mt-3 flex gap-2" role="group" aria-label="Story text size">
                  {(["S", "M", "L"] as const).map((size) => (
                    <button key={size} onClick={() => setTextSize(size)} aria-pressed={textSize === size}
                      className="flex-1 rounded-xl border py-2.5 font-display font-bold"
                      style={textSize === size ? { background: accentColor, color: "#000", borderColor: accentColor } : { borderColor: "var(--line)" }}>
                      {size === "S" ? "Small" : size === "M" ? "Medium" : "Large"}
                    </button>
                  ))}
                </div>
                <p className={`mt-4 leading-relaxed text-[var(--muted)] ${textSize === "S" ? "text-sm" : textSize === "L" ? "text-xl" : "text-base"}`}>
                  Frost cracks along the arm of your throne. Ten thousand hollow eyes wait for a single word.
                </p>
              </section>
              <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <h2 className="font-display font-bold">Accent color</h2>
                <div className="mt-3 flex gap-3" role="group" aria-label="Accent color">
                  {([["gold", "#c9a227", "Royal Gold"], ["violet", "#9d7bff", "Arcane Violet"], ["crimson", "#e0455a", "Blood Crimson"]] as const).map(([key, color, label]) => (
                    <button key={key} onClick={() => setAccent(key)} aria-pressed={accent === key} aria-label={label}
                      className="grid h-12 w-12 place-items-center rounded-full border-2"
                      style={{ background: color, borderColor: accent === key ? "#fff" : "transparent" }}>
                      {accent === key && <Check size={18} color="#000" />}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-sm text-[var(--muted)]">
                  {accent === "gold" ? "Royal Gold" : accent === "violet" ? "Arcane Violet" : "Blood Crimson"} â€” applied across the app.
                </p>
              </section>
              <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <h2 className="font-display font-bold">Account</h2>
                {user ? (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <p className="min-w-0 text-sm"><span className="font-semibold [overflow-wrap:anywhere]">{user.name}</span><br /><span className="text-[var(--muted)] [overflow-wrap:anywhere]">{user.email}</span></p>
                    <button onClick={() => setUser(null)} className="flex items-center gap-2 rounded-xl border border-[var(--line)] px-4 py-2 text-sm font-semibold"><LogOut size={15} /> Log out</button>
                  </div>
                ) : (
                  <button onClick={() => setLoginOpen(true)} className="mt-3 flex items-center gap-2 rounded-xl px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-black" style={{ background: accentColor }}>
                    Login with Google
                  </button>
                )}
              </section>
            </div>
          </div>
        )}

        {screen === "play" && story && node && progress && (
          <div className="anim-rise mx-auto max-w-[560px] pt-4 sm:pt-6">
            <div className="flex items-center justify-between gap-3">
              <button onClick={() => go("home")} className="flex items-center gap-1.5 text-sm font-semibold text-[var(--muted)]">
                <ArrowLeft size={16} /> Exit
              </button>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: accentColor }}>{node.chapter}</p>
              <button aria-label={favorites.includes(story.id) ? "Remove from favorites" : "Add to favorites"} onClick={() => toggleFav(story.id)}
                className="grid h-9 w-9 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)]">
                <Heart size={16} fill={favorites.includes(story.id) ? "#e0455a" : "none"} color={favorites.includes(story.id) ? "#e0455a" : "#fff"} />
              </button>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--surface2)]" aria-hidden="true">
              <div className="h-full rounded-full transition-all duration-500" style={{ width: `${node.ending ? 100 : Math.min(90, 20 + progress.steps * 25)}%`, background: accentColor }} />
            </div>

            <div key={node.id + String(!!pending)} className="anim-fade mt-4 overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)]">
              <div className="relative">
                <img src={node.image} alt={`${story.title}: ${node.title}`} className="h-60 w-full object-cover object-top sm:h-72" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171126] via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: accentColor }}>{story.title}</p>
                  <h1 className="font-display mt-1 text-[clamp(1.35rem,5vw,1.9rem)] font-extrabold leading-tight">{node.title}</h1>
                </div>
              </div>

              <div className="p-5">
                {pending ? (
                  <div className="anim-rise">
                    <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: accentColor }}>
                      <Sparkles size={14} /> Your choice
                    </p>
                    <p className={`mt-3 leading-relaxed ${textSize === "S" ? "text-[15px]" : textSize === "L" ? "text-xl" : "text-[17px]"}`}>{pending.choice.consequence}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {(Object.keys(pending.choice.effects) as (keyof Stats)[]).map((k) => {
                        const v = pending.choice.effects[k] ?? 0;
                        return (
                          <span key={k} className={`rounded-full px-3 py-1 text-xs font-bold ${v >= 0 ? "bg-emerald-500/15 text-emerald-300" : "bg-rose-500/15 text-rose-300"}`}>
                            {STAT_META.find((m) => m.key === k)!.label} {v >= 0 ? `+${v}` : v}
                          </span>
                        );
                      })}
                    </div>
                    <button onClick={advance} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 font-display text-sm font-bold uppercase tracking-wider text-black hover:brightness-110" style={{ background: accentColor }}>
                      Continue <ChevronRight size={16} />
                    </button>
                  </div>
                ) : node.ending ? (
                  <div>
                    <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: accentColor }}>
                      <Trophy size={14} /> Ending unlocked Â· {node.ending}
                    </p>
                    <p className={`mt-3 leading-relaxed ${textSize === "S" ? "text-[15px]" : textSize === "L" ? "text-xl" : "text-[17px]"}`}>{node.text}</p>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      <button onClick={() => startStory(story.id)} className="flex items-center justify-center gap-2 rounded-xl py-3 font-display text-sm font-bold uppercase tracking-wider text-black" style={{ background: accentColor }}>
                        <RotateCcw size={15} /> Play Again
                      </button>
                      <button onClick={() => go("endings")} className="flex items-center justify-center gap-2 rounded-xl border border-[var(--line)] py-3 font-display text-sm font-bold uppercase tracking-wider">
                        <Trophy size={15} /> My Endings
                      </button>
                    </div>
                    <button onClick={() => { setFilter("All"); go("stories"); }} className="mt-3 w-full py-2 text-sm font-semibold text-[var(--muted)]">
                      Choose another story
                    </button>
                  </div>
                ) : (
                  <div>
                    <p className={`leading-relaxed ${textSize === "S" ? "text-[15px]" : textSize === "L" ? "text-xl" : "text-[17px]"}`}>{node.text}</p>
                    <p className="font-display mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[var(--muted)]">What will you do?</p>
                    <div className="mt-3 space-y-2.5">
                      {node.choices.map((choice, i) => (
                        <button key={choice.label} onClick={() => choose(choice)}
                          className="flex w-full items-start gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface2)] p-3.5 text-left transition hover:border-[var(--gold)] hover:bg-[#281c45]">
                          <span className="font-display grid h-9 w-9 shrink-0 place-items-center rounded-lg text-sm font-extrabold text-black" style={{ background: accentColor }}>{LETTERS[i]}</span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-semibold leading-snug [overflow-wrap:anywhere]">{choice.label}</span>
                            <span className="mt-0.5 block text-sm leading-snug text-[var(--muted)]">{choice.detail}</span>
                            <span className="mt-2 flex flex-wrap gap-1.5">
                              {(Object.keys(choice.effects) as (keyof Stats)[]).map((k) => {
                                const v = choice.effects[k] ?? 0;
                                return (
                                  <span key={k} className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${v >= 0 ? "bg-emerald-500/15 text-emerald-300" : "bg-rose-500/15 text-rose-300"}`}>
                                    {STAT_META.find((m) => m.key === k)!.label} {v >= 0 ? `+${v}` : v}
                                  </span>
                                );
                              })}
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Sticky stats bar */}
            <div className="sticky bottom-3 z-20 mt-4 grid grid-cols-4 gap-2 rounded-2xl border border-[var(--line)] bg-[#120c22]/95 p-3 shadow-2xl backdrop-blur">
              {STAT_META.map(({ key, label, icon: Icon }) => (
                <div key={key} className="min-w-0 text-center">
                  <p className="flex items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                    <Icon size={12} style={{ color: accentColor }} /><span className="truncate">{label}</span>
                  </p>
                  <p className="font-display text-lg font-extrabold leading-tight">{progress.stats[key]}</p>
                  <div className="mx-auto mt-1 h-1 w-full max-w-[64px] overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${progress.stats[key]}%`, background: accentColor }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Hamburger drawer */}
      {drawer && (
        <div className="anim-fade fixed inset-0 z-40 overflow-y-auto bg-black/70 pt-[max(0rem,var(--safe-area-inset-top))]" onClick={() => setDrawer(false)}>
          <aside className="anim-drawer flex min-h-full w-[300px] max-w-[85vw] flex-col border-r border-[var(--line)] bg-[#100a20] p-5"
            onClick={(e) => e.stopPropagation()} aria-label="Menu">
            <div className="flex items-start justify-between gap-3">
              {user ? (
                <div className="flex min-w-0 items-center gap-3">
                  <span className="font-display grid h-12 w-12 shrink-0 place-items-center rounded-full text-lg font-bold text-black" style={{ background: accentColor }}>
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{user.name}</span>
                    <span className="block truncate text-sm text-[var(--muted)]">{user.email}</span>
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[var(--surface2)] font-display text-lg font-bold text-[var(--muted)]">?</span>
                  <span className="font-semibold">Guest</span>
                </div>
              )}
              <button aria-label="Close menu" onClick={() => setDrawer(false)} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[var(--line)]">
                <X size={18} />
              </button>
            </div>

            {!user && (
              <button onClick={() => { setDrawer(false); setLoginOpen(true); }}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-2.5 font-display text-sm font-bold uppercase tracking-wide text-[#1f1f1f]">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-white font-sans text-[11px] font-bold text-[#4285f4] ring-1 ring-black/10">G</span>
                Login with Google
              </button>
            )}

            <nav className="mt-6 space-y-1">
              {menuItems.map((item) => (
                <button key={item.label} onClick={item.action}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left font-medium transition hover:bg-[var(--surface2)]"
                  style={item.active ? { background: "var(--surface2)", color: accentColor } : undefined}>
                  <item.icon size={19} style={{ color: accentColor }} />
                  <span className="flex-1">{item.label}</span>
                  {item.label === "My Favorites" && favorites.length > 0 && <span className="rounded-full px-2 py-0.5 text-xs font-bold text-black" style={{ background: accentColor }}>{favorites.length}</span>}
                  {item.label === "My Endings" && endings.length > 0 && <span className="rounded-full px-2 py-0.5 text-xs font-bold text-black" style={{ background: accentColor }}>{endings.length}</span>}
                </button>
              ))}
            </nav>

            <div className="mt-6 border-t border-[var(--line)] pt-4">
              <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">Stories</p>
              <div className="mt-2 space-y-1">
                {STORIES.map((s) => (
                  <button key={s.id} onClick={() => { setDrawer(false); startStory(s.id); }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left hover:bg-[var(--surface2)]">
                    <img src={s.cover} alt="" className="h-10 w-10 shrink-0 rounded-lg object-cover" />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold">{s.title}</span>
                      <span className="block text-xs text-[var(--muted)]">{s.genre} Â· â˜… {s.rating.toFixed(1)}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {user && (
              <button onClick={() => { setUser(null); setDrawer(false); }}
                className="mt-auto flex w-full items-center gap-3 rounded-xl px-3 py-3 pt-6 text-left font-medium text-rose-300 hover:bg-[var(--surface2)]">
                <LogOut size={19} /> Log out
              </button>
            )}
          </aside>
        </div>
      )}

      {/* Login / signup modal */}
      {loginOpen && (
        <div className="anim-fade fixed inset-0 z-50 overflow-y-auto bg-black/75 px-4 pb-8 pt-[max(1rem,var(--safe-area-inset-top))]"
          onClick={() => setLoginOpen(false)}>
          <div className="flex min-h-full items-center justify-center">
            <div className="anim-rise w-full max-w-sm rounded-3xl border border-[var(--line)] bg-[#120c22] p-6" onClick={(e) => e.stopPropagation()}
              role="dialog" aria-modal="true" aria-label="Login with Google">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-extrabold">Welcome, Reader</h2>
                  <p className="mt-1 text-sm text-[var(--muted)]">Log in or sign up to keep your favorites and endings under your name.</p>
                </div>
                <button aria-label="Close login" onClick={() => setLoginOpen(false)} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[var(--line)]">
                  <X size={18} />
                </button>
              </div>
              <label className="mt-5 block text-sm font-semibold">
                Name
                <input value={nameInput} onChange={(e) => setNameInput(e.target.value)} placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 font-normal outline-none placeholder:text-[var(--muted)] focus:border-[var(--gold)]" />
              </label>
              <label className="mt-3 block text-sm font-semibold">
                Gmail address
                <input value={emailInput} onChange={(e) => setEmailInput(e.target.value)} placeholder="you@gmail.com" type="email"
                  className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 font-normal outline-none placeholder:text-[var(--muted)] focus:border-[var(--gold)]" />
              </label>
              <button onClick={doLogin}
                className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-xl bg-white py-3 font-display text-sm font-bold uppercase tracking-wide text-[#1f1f1f] hover:bg-neutral-100">
                <span className="font-sans text-base font-bold"><span className="text-[#4285f4]">G</span><span className="text-[#ea4335]">o</span><span className="text-[#fbbc05]">o</span><span className="text-[#4285f4]">g</span><span className="text-[#34a853]">l</span><span className="text-[#ea4335]">e</span></span>
                Continue with Google
              </button>
              <button onClick={() => setLoginOpen(false)} className="mt-3 w-full py-2 text-sm font-semibold text-[var(--muted)]">
                Continue as guest
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
