export type Player = {
  name: string;
  role: string;
  description: string;
  photo: string;
};

export type Team = {
  id: string;
  name: string;
  city: string;
  logo: string;
  banner: string;
  description: string;
  palmares: string[];
  players: Player[];
};

export const communityTeams: Team[] = [
  {
    id: 'baobab-elite',
    name: 'Baobab Elite',
    city: 'Antananarivo',
    logo: 'BE',
    banner: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1400&q=80',
    description:
      'Team orientée macro play et discipline compétitive, active sur les ligues communautaires MLBB Madagascar.',
    palmares: ['Champion Spring Cup 2025', 'Top 2 Winter Clash 2025', 'Champion Arena Night #4'],
    players: [
      {
        name: 'Kira “Pulse”',
        role: 'Jungler',
        description: 'Spécialiste snowball et objectifs neutres, tempo agressif dès le early game.',
        photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Noa “Anchor”',
        role: 'Roamer',
        description: 'Contrôle de vision et front line stable dans les teamfights longs.',
        photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Mia “Nova”',
        role: 'Mid Lane',
        description: 'Shot caller secondaire, très forte sur la rotation et la pression de carte.',
        photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },
  {
    id: 'lemur-legion',
    name: 'Lemur Legion',
    city: 'Toamasina',
    logo: 'LL',
    banner: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1400&q=80',
    description: 'Roster jeune et explosif, reconnu pour son style fast push et ses drafts surprenantes.',
    palmares: ['Champion Coastline Series 2025', 'Top 4 Madagascar Open 2025', 'MVP Team Community Awards 2024'],
    players: [
      {
        name: 'Ryo “Blitz”',
        role: 'Gold Lane',
        description: 'Carry mécanique, excellent positionnement en late game.',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Tsiory “Forge”',
        role: 'Exp Lane',
        description: 'Solide en side lane, timing parfait sur les téléportations de map.',
        photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Lia “Comet”',
        role: 'Support',
        description: 'Gestionnaire d’engagement et peel, grande lecture du fight.',
        photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },
  {
    id: 'island-titans',
    name: 'Island Titans',
    city: 'Mahajanga',
    logo: 'IT',
    banner: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=1400&q=80',
    description: 'Team expérimentée qui mise sur la communication et la constance en BO3/BO5.',
    palmares: ['Champion Community Masters 2024', 'Top 2 Spring Showdown Qualifier 2025', 'Best Draft Team 2025'],
    players: [
      {
        name: 'Ivo “Command”',
        role: 'Coach',
        description: 'Responsable stratégie, adaptation et lecture des métas de patch.',
        photo: 'https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Sara “Glint”',
        role: 'Mid Lane',
        description: 'Très forte sur les picks de contrôle et l’initiation à distance.',
        photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Tovo “Aegis”',
        role: 'Roamer',
        description: 'Tank principal avec gros impact en objective fights.',
        photo: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },
];
