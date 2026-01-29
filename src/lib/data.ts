
import type { Game, Player } from './types';
import { PlaceHolderImages } from './placeholder-images';

// Helper to create slug from game name
const toSlug = (name: string) => name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

const gameNames = [
  "Lucky Spin 777",
  "Super Ace Star",
  "Crazy Hunter",
  "Pharaoh Gems",
  "Golden Empire Quest",
  "Lucky Coming",
  "Jungle Spin",
  "Money Rush",
  "Roma X Adventure",
  "Fortune Coins",
  "Pirate Queen's Gold",
  "Sweet Magic",
  "Viking's Fury",
  "Space Odyssey",
  "Dragon's Hoard",
  "Wild West Gold",
  "Mystic Forest",
  "Ocean's Treasure",
  "Aztec Riches",
  "Neon City Nights",
];

export const games: Game[] = PlaceHolderImages
  .filter(p => p.id.startsWith('game-'))
  .map((placeholder) => {
    const gameIndex = parseInt(placeholder.id.replace('game-', ''), 10) - 1;
    const gameName = gameNames[gameIndex] || `Game ${placeholder.id}`;
    return {
      id: placeholder.id,
      name: gameName,
      slug: toSlug(gameName),
      image: placeholder.imageUrl,
      imageHint: placeholder.imageHint,
    };
});

export const players: Player[] = [
  { id: '1', name: 'AcePlayer', avatar: 'https://picsum.photos/seed/p1/40/40', score: 1250000 },
  { id: '2', name: 'SlotQueen', avatar: 'https://picsum.photos/seed/p2/40/40', score: 1100500 },
  { id: '3', name: 'JackpotJoe', avatar: 'https://picsum.photos/seed/p3/40/40', score: 980000 },
  { id: '4', name: 'SpinMaster', avatar: 'https://picsum.photos/seed/p4/40/40', score: 850230 },
  { id: '5', name: 'LadyLuck', avatar: 'https://picsum.photos/seed/p5/40/40', score: 760110 },
];
