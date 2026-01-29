
export interface Game {
  id: string;
  name: string;
  slug: string;
  image: string;
  imageHint: string;
  symbols: string[];
}

export interface Player {
  id: string;
  name:string;
  avatar: string;
  score: number;
}
