export type TournamentResult = {
  position: string;
  team: string;
  note: string;
};

export type Tournament = {
  id: string;
  name: string;
  date: string;
  format: string;
  prize: string;
  registrationDeadline: string;
  status: 'upcoming' | 'past';
  image: string;
  location: string;
  description: string;
  streamLink: string;
  keyInfo: string[];
  results: TournamentResult[];
  gallery: string[];
};

export const tournaments: Tournament[] = [
  {
    id: 'spring-showdown-2026',
    name: 'MLBB Spring Showdown 2026',
    date: 'March 15, 2026',
    format: '5v5, Single Elimination',
    prize: '$500 + in-game rewards',
    registrationDeadline: 'March 10, 2026',
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80',
    location: 'Antananarivo Arena, Madagascar',
    description:
      'Le tournoi phare du split de printemps avec les meilleures équipes de la communauté MLBB Madagascar.',
    streamLink: 'https://example.com/spring-showdown-2026',
    keyInfo: ['Check-in 09:00', 'Draft mode officiel', 'BO3 jusqu’en demi-finales, BO5 en finale'],
    results: [],
    gallery: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1548686304-89d188a80029?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'winter-clash-2025',
    name: 'MLBB Winter Clash 2025',
    date: 'December 10, 2025',
    format: '5v5, Double Elimination',
    prize: '$300 + skins',
    registrationDeadline: 'December 1, 2025',
    status: 'past',
    image: 'https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=1200&q=80',
    location: 'Toamasina Esports Hall, Madagascar',
    description:
      'Edition hivernale très disputée, connue pour ses finales intenses et son niveau macro élevé.',
    streamLink: 'https://example.com/winter-clash-2025',
    keyInfo: ['32 équipes qualifiées', 'Finale en BO5', 'Diffusion multicanal Discord + Facebook Live'],
    results: [
      { position: '🥇 1er', team: 'Baobab Elite', note: 'Victoire 3-2 en grande finale' },
      { position: '🥈 2e', team: 'Island Titans', note: 'Parcours losers bracket remarquable' },
      { position: '🥉 3e', team: 'Lemur Legion', note: 'MVP match: Blitz' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'charity-cup-2025',
    name: 'MLBB Charity Cup 2025',
    date: 'August 20, 2025',
    format: '5v5, Single Elimination',
    prize: 'Donations to charity',
    registrationDeadline: 'August 10, 2025',
    status: 'past',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80',
    location: 'Mahajanga Gaming Center, Madagascar',
    description:
      'Tournoi caritatif de la communauté avec collecte solidaire et événements offline.',
    streamLink: 'https://example.com/charity-cup-2025',
    keyInfo: ['24 équipes participantes', 'Objectif caritatif atteint à 127%', 'Animations communautaires après finale'],
    results: [
      { position: '🥇 1er', team: 'Island Titans', note: 'Run parfait sans défaite' },
      { position: '🥈 2e', team: 'Baobab Elite', note: 'Finale très serrée en BO3' },
      { position: '🥉 3e', team: 'Red Zebu', note: 'Révélation du tournoi' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=1200&q=80',
    ],
  },
];
