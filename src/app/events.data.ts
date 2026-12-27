export interface EventItem {
  id: number;
  title: string;
  category: string;
  date: string;
  place: string;
  price: number;
  imageUrl: string;
  description: string;
}

export const EVENTS: EventItem[] = [
  {
    id: 1,
    title: 'Atelier TypeScript',
    category: 'Atelier',
    date: '2027-01-15',
    place: 'Campus, salle A1',
    price: 0,
    imageUrl: 'assets/typescript.jpg',
    description: 'Découverte de TypeScript : types, interfaces et classes, avec des exercices pratiques.',
  },
  {
    id: 2,
    title: 'Atelier Git et GitHub',
    category: 'Atelier',
    date: '2027-01-22',
    place: 'Campus, salle B3',
    price: 10,
    imageUrl: 'assets/git.jpg',
    description: 'Apprendre à versionner son code, créer des branches et publier un dépôt.',
  },
  {
    id: 3,
    title: "Conférence sur l'intelligence artificielle",
    category: 'Conférence',
    date: '2027-02-05',
    place: 'Amphithéâtre principal',
    price: 25,
    imageUrl: 'assets/ia.jpg',
    description: "Des intervenants présentent les usages actuels de l'IA et ses limites.",
  },
  {
    id: 4,
    title: 'Conférence cybersécurité',
    category: 'Conférence',
    date: '2027-02-19',
    place: 'Amphithéâtre principal',
    price: 0,
    imageUrl: 'assets/securite.jpg',
    description: 'Comprendre les menaces courantes et les bons réflexes pour protéger ses données.',
  },
  {
    id: 5,
    title: 'Tournoi de football',
    category: 'Sport',
    date: '2027-03-06',
    place: 'Stade universitaire',
    price: 15,
    imageUrl: 'assets/football.jpg',
    description: 'Tournoi entre classes, par équipes de sept joueurs.',
  },
  {
    id: 6,
    title: 'Course solidaire',
    category: 'Sport',
    date: '2027-04-10',
    place: 'Parc de la ville',
    price: 20,
    imageUrl: 'assets/course.jpg',
    description: "Une course de 5 km ouverte à tous, au profit d'une association.",
  },
];
