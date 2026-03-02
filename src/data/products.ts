/**
 * NOTE: This file currently exports static data for the prototype.
 * To integrate with an Excel or CSV file in the future:
 * 1. Use a library like `xlsx` or `papaparse` to read the file.
 * 2. Fetch the file from a server or allow the user to upload it.
 * 3. Map the rows to the Product interface below.
 */

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  chineseName: string;
  priority: string;
  weight: number;
  gallery?: string[];
}

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Plaquettes de frein',
    category: 'Consommable',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1620608745260-2618828b4959?w=500&q=80',
    description: 'Plaquettes de frein haute performance pour une sécurité optimale.',
    chineseName: '摩托车刹车片',
    priority: '★★★★★',
    weight: 0.3
  },
  {
    id: 'p2',
    name: 'Pneus moto',
    category: 'Consommable',
    price: 119.50,
    image: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=500&q=80',
    description: 'Pneus adhérence maximale pour route et circuit.',
    chineseName: '摩托车轮胎',
    priority: '★★★★★',
    weight: 4.0
  },
  {
    id: 'p3',
    name: 'Kit chaîne complet',
    category: 'Consommable',
    price: 89.00,
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=500&q=80',
    description: 'Kit chaîne renforcé pour une durabilité exceptionnelle.',
    chineseName: '摩托车链条套装',
    priority: '★★★★★',
    weight: 2.0
  },
  {
    id: 'p4',
    name: 'Batterie moto',
    category: 'Consommable',
    price: 54.90,
    image: 'https://images.unsplash.com/photo-1621252179027-94459d278660?w=500&q=80',
    description: 'Batterie longue durée avec démarrage à froid garanti.',
    chineseName: '摩托车电池',
    priority: '★★★★★',
    weight: 3.5
  },
  {
    id: 'p5',
    name: 'Bougie d’allumage',
    category: 'Consommable',
    price: 12.50,
    image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=500&q=80',
    description: 'Bougie iridium pour une combustion parfaite.',
    chineseName: '摩托车火花塞',
    priority: '★★★★☆',
    weight: 0.1
  },
  {
    id: 'p6',
    name: 'Filtre à air',
    category: 'Consommable',
    price: 18.00,
    image: 'https://images.unsplash.com/photo-1600861194942-f883de0dfe96?w=500&q=80',
    description: 'Filtre à air haut débit lavable et réutilisable.',
    chineseName: '摩托车空气滤芯',
    priority: '★★★★☆',
    weight: 0.2
  },
  {
    id: 'p7',
    name: 'Ampoules / LED',
    category: 'Consommable',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1554223090-7e482851df45?w=500&q=80',
    description: 'Ampoules LED ultra-lumineuses pour une visibilité accrue.',
    chineseName: '摩托车LED灯泡',
    priority: '★★★★☆',
    weight: 0.15
  },
  {
    id: 'p8',
    name: 'Casque moto',
    category: 'Equipement',
    price: 249.00,
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=500&q=80',
    description: 'Casque intégral homologué avec visière anti-buée.',
    chineseName: '摩托车头盔',
    priority: '★★★★★',
    weight: 1.5
  },
  {
    id: 'p9',
    name: 'Éclairage LED',
    category: 'Equipement',
    price: 79.00,
    image: 'https://images.unsplash.com/photo-1559535332-db9971090158?w=500&q=80',
    description: 'Phare additionnel LED pour conduite nocturne.',
    chineseName: '摩托车LED大灯',
    priority: '★★★★☆',
    weight: 0.6
  },
  {
    id: 'p10',
    name: 'Support téléphone',
    category: 'Equipement',
    price: 34.50,
    image: 'https://images.unsplash.com/photo-1621330396163-451197828f7d?w=500&q=80',
    description: 'Support smartphone anti-vibration avec chargeur USB.',
    chineseName: '摩托车手机支架',
    priority: '★★★★☆',
    weight: 0.3
  },
  {
    id: 'p11',
    name: 'Top case (coffre arrière)',
    category: 'Equipement',
    price: 129.00,
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=500&q=80',
    description: 'Top case 45L étanche avec dosseret passager.',
    chineseName: '摩托车尾箱',
    priority: '★★★★☆',
    weight: 3.0
  }
];
