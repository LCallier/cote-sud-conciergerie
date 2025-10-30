export interface Property {
  id: string;
  nom: string;
  lieu: string;
  personnes: number;
  chambres: number;
  sdb: number;
  pictos: string[];
  note: number;
  image: string;
  description: string;
}

export const properties: Property[] = [
  {
    id: "1",
    nom: "Villa des Pins",
    lieu: "Cavalaire-sur-Mer",
    personnes: 8,
    chambres: 4,
    sdb: 3,
    pictos: ["Piscine à débordement", "Vue mer", "Piano", "Babyfoot"],
    note: 4.9,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=800&fit=crop",
    description: "Villa d'exception avec vue panoramique sur la Méditerranée. Piscine à débordement, grand salon lumineux avec piano, et espace détente avec babyfoot. Idéale pour des vacances en famille dans un cadre privilégié."
  },
  {
    id: "2",
    nom: "Maison L'Olivade",
    lieu: "Ramatuelle",
    personnes: 6,
    chambres: 3,
    sdb: 2,
    pictos: ["Piscine chauffée", "Vélos sur place", "Animaux admis", "Jeux de société"],
    note: 5.0,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&h=800&fit=crop",
    description: "Charmante maison provençale au cœur des vignobles de Ramatuelle. Piscine chauffée, vélos à disposition pour explorer la région. Accueille les animaux de compagnie. Parfaite pour une escapade authentique."
  },
  {
    id: "3",
    nom: "Le Mas de Jade",
    lieu: "Gassin",
    personnes: 10,
    chambres: 5,
    sdb: 4,
    pictos: ["Piscine", "Terrain de pétanque", "Piano", "Climatisation"],
    note: 4.8,
    image: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=1200&h=800&fit=crop",
    description: "Magnifique mas avec vue sur le village perché de Gassin. Vaste propriété avec piscine, terrain de pétanque, et salon de musique avec piano. Climatisation dans toutes les pièces. Idéal pour grandes tablées et réunions familiales."
  }
];
