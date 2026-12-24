export interface CuisineMeta {
  id: string;
  name: string;
  emoji: string;
}

export const CUISINES: CuisineMeta[] = [
  { id: "italian", name: "Итальянская", emoji: "🍝" },
  { id: "russian", name: "Русская", emoji: "🥟" },
  { id: "japanese", name: "Японская", emoji: "🍣" },
  { id: "georgian", name: "Грузинская", emoji: "🥘" },
  { id: "french", name: "Французская", emoji: "🥐" },
  { id: "mexican", name: "Мексиканская", emoji: "🌮" },
  { id: "indian", name: "Индийская", emoji: "🍛" },
  { id: "mediterranean", name: "Средиземноморская", emoji: "🫒" },
];
