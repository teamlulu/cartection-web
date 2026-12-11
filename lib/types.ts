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