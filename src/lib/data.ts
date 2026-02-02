
import type { Game, Player } from './types';
import { PlaceHolderImages } from './placeholder-images';

// Helper to create slug from game name
const toSlug = (name: string) => name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

const gameThemes = {
  classic: ['🍒', '🔔', '⭐', '💎', '7'],
  egyptian: ['🏺', '🐍', '👁️', '🪲', '👑'],
  jungle: ['🐒', '🌴', '🍌', '🦁', '🦜'],
  money: ['💰', '💵', '🪙', '💲', '🤑'],
  roman: ['🏛️', '🛡️', '⚔️', '🍇', '🔱'],
  pirate: ['🏴‍☠️', '🦜', '🧭', '⚓', '💎'],
  magic: ['🍬', '🍭', '🪄', '🧙', '✨'],
  viking: ['🪓', '🛡️', '⛵', '👑', '🍺'],
  space: ['🚀', '🪐', '👽', '☄️', '🌌'],
  dragon: ['🐲', '🔥', '🥚', '🏰', '👑'],
  wildwest: ['🤠', '🐴', '🌵', '💰', '🔫'],
  mystic: ['🌳', '🍄', '🦋', '🌕', '✨'],
  ocean: ['🐙', '🐠', '🦀', '🐬', '⚓'],
  aztec: ['🗿', '☀️', '🌽', '🐆', '💎'],
  neon: ['🎰', '🌃', '🍸', '💲', '♦️'],
  poker: ['♠️', '♥️', '♦️', '♣️', '🃏'],
  blackjack: ['A', 'K', 'Q', 'J', '10'],
  roulette: ['⚫', '🔴', '0', '7', '🍀'],
};

const gameNamesAndSymbols = [
  { name: "Lucky Spin 777", symbols: gameThemes.classic },
  { name: "Super Ace Star", symbols: ['🃏', '♠️', '♥️', '♦️', '♣️'] },
  { name: "Crazy Hunter", symbols: gameThemes.jungle },
  { name: "Pharaoh Gems", symbols: gameThemes.egyptian },
  { name: "Golden Empire Quest", symbols: gameThemes.aztec },
  { name: "Lucky Coming", symbols: ['🍀', '🐞', '🪙', '🌈', '💎'] },
  { name: "Jungle Spin", symbols: gameThemes.jungle },
  { name: "Money Rush", symbols: gameThemes.money },
  { name: "Roma X Adventure", symbols: gameThemes.roman },
  { name: "Fortune Coins", symbols: gameThemes.money },
  { name: "Pirate Queen's Gold", symbols: gameThemes.pirate },
  { name: "Sweet Magic", symbols: gameThemes.magic },
  { name: "Viking's Fury", symbols: gameThemes.viking },
  { name: "Space Odyssey", symbols: gameThemes.space },
  { name: "Dragon's Hoard", symbols: gameThemes.dragon },
  { name: "Wild West Gold", symbols: gameThemes.wildwest },
  { name: "Mystic Forest", symbols: gameThemes.mystic },
  { name: "Ocean's Treasure", symbols: gameThemes.ocean },
  { name: "Aztec Riches", symbols: gameThemes.aztec },
  { name: "Neon City Nights", symbols: gameThemes.neon },
  { name: "Aviator Crash", symbols: ['✈️', '📈', '💥', '💰', '💸'] },
  { name: "Texas Hold'em Poker", symbols: gameThemes.poker },
  { name: "Classic Blackjack", symbols: gameThemes.blackjack },
  { name: "European Roulette", symbols: gameThemes.roulette },
];


export const games: Game[] = PlaceHolderImages
  .filter(p => p.id.startsWith('game-'))
  .map((placeholder) => {
    const gameIndex = parseInt(placeholder.id.replace('game-', ''), 10) - 1;
    const gameInfo = gameNamesAndSymbols[gameIndex] || { name: `Game ${placeholder.id}`, symbols: gameThemes.classic };
    return {
      id: placeholder.id,
      name: gameInfo.name,
      slug: toSlug(gameInfo.name),
      image: placeholder.imageUrl,
      imageHint: placeholder.imageHint,
      symbols: gameInfo.symbols,
    };
});

export const players: Player[] = [
  { id: '1', name: 'AcePlayer', avatar: 'https://picsum.photos/seed/p1/40/40', score: 1250000 },
  { id: '2', name: 'SlotQueen', avatar: 'https://picsum.photos/seed/p2/40/40', score: 1100500 },
  { id: '3', name: 'JackpotJoe', avatar: 'https://picsum.photos/seed/p3/40/40', score: 980000 },
  { id: '4', name: 'SpinMaster', avatar: 'https://picsum.photos/seed/p4/40/40', score: 850230 },
  { id: '5', name: 'LadyLuck', avatar: 'https://picsum.photos/seed/p5/40/40', score: 760110 },
];

    
