import React from 'react';
import {
  Avatar,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import { ExternalLink, HeartHandshake, Medal, ShieldCheck, Users } from 'lucide-react';

const achievements = [
  {
    title: 'Participation IESF AEC Online Match 2024',
    description:
      'La MMA a porté la représentation de Madagascar sur des matchs en ligne de niveau international.',
  },
  {
    title: 'National Qualifier 2025',
    description:
      'Organisation des qualifications nationales pour le World Esports Championship, avec phase en ligne puis finale en présentiel.',
  },
  {
    title: 'Actions caritatives communautaires',
    description:
      'Mise en place d’initiatives esport solidaires pour soutenir des causes locales et sensibiliser la communauté.',
  },
];

const mmaTeam = [
  {
    name: 'Vats',
    role: 'Joueur compétitif – LoL',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Aina',
    role: 'Joueur compétitif – MLBB',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Equipe MMA',
    role: 'Coordination MOBA nationale',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
  },
];

const MMAPage: React.FC = () => {
  return (
    <Container maxWidth="xl">
      <Stack spacing={2.1} sx={{ mb: 2.4 }}>
        <Chip label="Organisme officiel MOBA à Madagascar" color="secondary" sx={{ width: 'fit-content' }} />
        <Typography variant="h3">Madagascar MOBA Association (MMA)</Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 880 }}>
          La MMA est la structure officielle représentant la discipline MOBA à Madagascar. Elle accompagne le développement de l’esport MOBA,
          coordonne les compétitions nationales et favorise la visibilité des talents malgaches sur la scène internationale.
        </Typography>
      </Stack>

      <Card>
        <CardMedia
          component="img"
          image="https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1400&q=80"
          alt="MMA Madagascar MOBA Association"
          sx={{ height: { xs: 180, sm: 260 } }}
        />
        <CardContent>
          <Stack spacing={1.2}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ flexWrap: 'wrap' }}>
              <ShieldCheck size={18} color="#E7CF95" />
              <Typography variant="h6">Présentation générale</Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              La MMA couvre plusieurs disciplines MOBA (Dota 2, League of Legends, MLBB, Wild Rift, Pokémon Unite) et structure les circuits
              de compétition avec une approche communautaire, compétitive et éducative.
            </Typography>
            <Button
              component="a"
              href="https://mma.madagascar-esports.mg/"
              target="_blank"
              rel="noreferrer"
              endIcon={<ExternalLink size={15} />}
              color="secondary"
              sx={{ width: { xs: '100%', sm: 'fit-content' }, cursor: 'pointer' }}
            >
              Site officiel MMA
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <BoxSection title="Team & Talents MMA" icon={<Users size={18} color="#E7CF95" />}>
        <Grid container spacing={2}>
          {mmaTeam.map((member) => (
            <Grid key={member.name} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card sx={{ height: '100%' }}>
                <CardMedia component="img" image={member.image} alt={member.name} sx={{ height: { xs: 170, sm: 190 } }} />
                <CardContent>
                  <Stack direction="row" spacing={1.2} alignItems="center">
                    <Avatar sx={{ bgcolor: 'primary.main' }}>{member.name.slice(0, 1)}</Avatar>
                    <Stack spacing={0.2}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                        {member.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {member.role}
                      </Typography>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </BoxSection>

      <BoxSection title="Réalisations MMA" icon={<Medal size={18} color="#E7CF95" />}>
        <Grid container spacing={2}>
          {achievements.map((item) => (
            <Grid key={item.title} size={{ xs: 12, md: 4 }}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Stack spacing={0.8}>
                    <Typography variant="h6">{item.title}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.description}
                    </Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </BoxSection>

      <BoxSection title="Contact MMA" icon={<HeartHandshake size={18} color="#E7CF95" />}>
        <Card>
          <CardContent>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.2} alignItems={{ xs: 'stretch', md: 'center' }}>
              <Button
                component="a"
                href="https://www.facebook.com/profile.php?id=100088356558803"
                target="_blank"
                rel="noreferrer"
                variant="outlined"
                color="secondary"
                sx={{ cursor: 'pointer' }}
              >
                Facebook MMA
              </Button>
              <Button
                component="a"
                href="https://www.instagram.com/madagascar_moba_association.mg"
                target="_blank"
                rel="noreferrer"
                variant="outlined"
                color="secondary"
                sx={{ cursor: 'pointer' }}
              >
                Instagram MMA
              </Button>
              <Button
                component="a"
                href="https://x.com/mma_261"
                target="_blank"
                rel="noreferrer"
                variant="contained"
                color="primary"
                sx={{ cursor: 'pointer' }}
              >
                X / Twitter MMA
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </BoxSection>
    </Container>
  );
};

type BoxSectionProps = {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
};

const BoxSection: React.FC<BoxSectionProps> = ({ title, icon, children }) => {
  return (
    <Stack spacing={1.2} sx={{ mt: 2.6 }}>
      <Stack direction="row" spacing={1} alignItems="center">
        {icon}
        <Typography variant="h5">{title}</Typography>
      </Stack>
      {children}
    </Stack>
  );
};

export default MMAPage;
