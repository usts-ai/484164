export type BagSize = 'petit' | 'moyen' | 'grand';
export type BagColor = 'noir' | 'cognac' | 'rose' | 'sauge';

export interface BagOption {
  id: string;
  label: string;
  price: number;
}

export const sizes: { id: BagSize; label: string; price: number }[] = [
  { id: 'petit', label: 'Petit', price: 0 },
  { id: 'moyen', label: 'Moyen', price: 40 },
  { id: 'grand', label: 'Grand', price: 80 },
];

export const colors: { id: BagColor; label: string; hex: string; image: string }[] = [
  {
    id: 'noir',
    label: 'Noir profond',
    hex: '#1a1a1a',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&q=80&auto=format&fit=crop',
  },
  {
    id: 'cognac',
    label: 'Cognac',
    hex: '#8B4513',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=900&q=80&auto=format&fit=crop',
  },
  {
    id: 'rose',
    label: 'Rose poudre',
    hex: '#FFC0CB',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900&q=80&auto=format&fit=crop',
  },
  {
    id: 'sauge',
    label: 'Vert sauge',
    hex: '#4CAF50',
    image: 'https://images.unsplash.com/photo-1566150905458-ef608fc46954?w=900&q=80&auto=format&fit=crop',
  },
];

export const options: BagOption[] = [
  { id: 'doublure', label: 'Doublure cuir pleine fleur', price: 35 },
  { id: 'bandouliere', label: 'Bandouliere ajustable', price: 28 },
  { id: 'initiales', label: 'Initiales gravees a la main', price: 45 },
];

export const featuredProducts = [
  {
    id: '1',
    name: 'Sac Cabas Lignee',
    price: 329,
    image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=600&q=80&auto=format&fit=crop',
    tag: 'Best-seller',
  },
  {
    id: '2',
    name: 'Besace Artisanale',
    price: 279,
    image: 'https://images.unsplash.com/photo-1591561954557-26941194b49c?w=600&q=80&auto=format&fit=crop',
    tag: 'Nouveau',
  },
  {
    id: '3',
    name: 'Tote Atelier',
    price: 249,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&q=80&auto=format&fit=crop',
    tag: 'Edition limitee',
  },
  {
    id: '4',
    name: 'Sacoche Urbaine',
    price: 299,
    image: 'https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=600&q=80&auto=format&fit=crop',
    tag: 'Sur mesure',
  },
];

export const BASE_PRICE = 289;
