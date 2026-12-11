export interface Extension {
  id: string;
  name: string;
  logo?: string;
  cardCount: {
    total: number;
    official: number;
  };
}
export interface CarteResume {
  id: string;
  localId: string;
  name: string;
  image?: string;
}

export interface ExtensionDetail extends Extension {
  cards: CarteResume[];
}
export interface Attaque {
  name: string;
  cost?: string[];
  damage?: string | number;
  effect?: string;
}

export interface CarteDetail extends CarteResume {
  category: string;
  illustrator?: string;
  rarity?: string;
  hp?: number;
  types?: string[];
  attacks?: Attaque[];
  set: { id: string; name: string };
}

export interface CartePossedee extends CarteResume {
  quantite: number;
}