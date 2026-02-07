export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    title: 'Playera Angular',
    price: 299,
    image: 'https://picsum.photos/300/200?1'
  },
  {
    id: 2,
    title: 'Hoodie TypeScript',
    price: 599,
    image: 'https://picsum.photos/300/200?2'
  },
  {
    id: 3,
    title: 'Sticker Pack Dev',
    price: 99,
    image: 'https://picsum.photos/300/200?3'
  },
  {
    id: 4,
    title: 'Taza Frontend',
    price: 199,
    image: 'https://picsum.photos/300/200?4'
  }
];
