
import React from 'react';
import {
  Avatar,
  Box,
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
import { CalendarDays, Crown, Newspaper, Shield, Trophy, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const highlights = [
  {
    title: 'Annonces Tournois',
    description: 'Calendrier des compétitions MLBB, patch notes, formats et récompenses mis à jour en temps réel.',
    icon: <CalendarDays size={22} />,
    to: '/tournaments',
  },
  {
    title: 'Inscriptions Compte Client',
    description: 'Crée ton compte joueur, rejoins un roster et inscris ton équipe en quelques clics.',
    icon: <Shield size={22} />,
    to: '/account',
  },
  {
    title: 'Actualités Communauté',
    description: 'Retours de matchs, interviews, highlights et annonces hebdomadaires de la commu.',
    icon: <Newspaper size={22} />,
    to: '/news',
  },
];

const quickStats = [
  { label: 'Membres actifs', value: '12.8K+' },
  { label: 'Teams inscrites', value: '220+' },
  { label: 'Tournois/an', value: '32' },
  { label: 'Vues streaming', value: '1.7M' },
];

const teamPreview = [
  {
    name: 'Alya “MoonShot”',
    role: 'Shot Caller',
  },
  {
    name: 'Rex “SkyDive”',
    role: 'Jungler',
  },
  {
    name: 'Nia “Arcane”',
    role: 'Roamer',
  },
];

const mediaShowcase = [
  {
    title: 'Arena Night - Antananarivo Vibes',
    image:
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Community Watch Party',
    image:
      'https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Competitive Team Room',
    image:
      'https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=1200&q=80',
  },
];

const HomePage: React.FC = () => {
  return (
    <Container maxWidth="xl">
      <Box
        sx={{
          p: { xs: 2, md: 5 },
          borderRadius: 4,
          border: '1px solid rgba(167, 139, 250, 0.25)',
          background:
            'linear-gradient(145deg, rgba(124, 58, 237, 0.22) 0%, rgba(18, 19, 34, 0.96) 48%, rgba(34, 197, 94, 0.12) 100%)',
        }}
      >
        <Grid container spacing={4} alignItems="center">
          <Grid size={{ xs: 12, md: 7 }}>
            <Stack spacing={2}>
              <Chip label="MLBB Madagascar Community Hub" color="primary" sx={{ width: 'fit-content' }} />
              <Typography variant="h1" sx={{ lineHeight: { xs: 1.12, md: 1.05 } }}>
                Le hub premium de la communauté MLBB Madagascar
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 700, pr: { xs: 0, md: 1 } }}>
                Une plateforme luxe gaming pour suivre les annonces des tournois, gérer les inscriptions via compte
                client, découvrir les teams malgaches, analyser les stats de la communauté et rester à jour sur les
                actualités.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                <Button variant="contained" color="primary" component={Link} to="/account" sx={{ cursor: 'pointer' }}>
                  Créer un compte joueur
                </Button>
                <Button variant="outlined" color="secondary" component={Link} to="/tournaments" sx={{ cursor: 'pointer' }}>
                  Voir les tournois
                </Button>
              </Stack>
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <Card>
              <CardMedia
                component="img"
                image="https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80"
                alt="Joueurs esports en compétition"
                sx={{ height: { xs: 170, sm: 210 } }}
              />
              <CardContent>
                <Stack spacing={1.5}>
                  <Typography variant="h6">Live Snapshot</Typography>
                  {quickStats.map((stat) => (
                    <Box
                      key={stat.label}
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        py: 1,
                        borderBottom: '1px solid rgba(167, 139, 250, 0.15)',
                      }}
                    >
                      <Typography color="text.secondary">{stat.label}</Typography>
                      <Typography fontWeight={800}>{stat.value}</Typography>
                    </Box>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      <Grid container spacing={2.5} sx={{ mt: 0.6 }}>
        {highlights.map((item) => (
          <Grid key={item.title} size={{ xs: 12, md: 4 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Stack spacing={1.3}>
                  <Box sx={{ color: 'primary.light' }}>{item.icon}</Box>
                  <Typography variant="h6">{item.title}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.description}
                  </Typography>
                  <Button component={Link} to={item.to} color="secondary" sx={{ width: 'fit-content', cursor: 'pointer' }}>
                    Explorer
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2} sx={{ mt: 0.4 }}>
        {mediaShowcase.map((media) => (
          <Grid key={media.title} size={{ xs: 12, md: 4 }}>
            <Card>
              <CardMedia component="img" image={media.image} alt={media.title} sx={{ height: { xs: 170, sm: 190 } }} />
              <CardContent>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  {media.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card sx={{ mt: 2.5 }}>
        <CardContent>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} spacing={2}>
            <Box>
              <Typography variant="h6" sx={{ mb: 0.6 }}>
                Team Spotlight
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Les visages de la communauté qui portent la compétition et les contenus MLBB.
              </Typography>
            </Box>
            <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap" useFlexGap>
              {teamPreview.map((member) => (
                <Stack key={member.name} alignItems="center" spacing={0.4}>
                  <Avatar sx={{ bgcolor: 'primary.main' }}>{member.name.slice(0, 1)}</Avatar>
                  <Typography variant="caption" sx={{ fontWeight: 700 }}>
                    {member.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {member.role}
                  </Typography>
                </Stack>
              ))}
            </Stack>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ width: { xs: '100%', md: 'auto' } }}>
              <Button variant="outlined" component={Link} to="/team" startIcon={<Users size={16} />} sx={{ cursor: 'pointer' }}>
                Notre team
              </Button>
              <Button variant="contained" color="secondary" component={Link} to="/stats" startIcon={<Trophy size={16} />} sx={{ cursor: 'pointer' }}>
                Stats commu
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      <Card sx={{ mt: 2.5 }}>
        <CardContent>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2} alignItems="center">
            <Stack direction="row" spacing={1} alignItems="center">
              <Crown size={20} color="#A78BFA" />
              <Typography variant="h6">Prêt pour la prochaine saison compétitive ?</Typography>
            </Stack>
            <Button component={Link} to="/news" variant="contained" color="primary" sx={{ cursor: 'pointer' }}>
              Lire les dernières actualités
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Card sx={{ mt: 2.5 }}>
        <CardContent>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2} alignItems={{ xs: 'flex-start', md: 'center' }}>
            <Box>
              <Typography variant="h6" sx={{ mb: 0.5 }}>
                MMA • Madagascar MOBA Association
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Découvre l’organisme officiel représentant les disciplines MOBA à Madagascar: présentation, équipe,
                réalisations et contacts.
              </Typography>
            </Box>
            <Button component={Link} to="/mma" variant="outlined" color="secondary" sx={{ cursor: 'pointer', width: { xs: '100%', sm: 'fit-content' } }}>
              Voir la section MMA
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Card sx={{ mt: 2.5 }}>
        <CardContent>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2} alignItems={{ xs: 'flex-start', md: 'center' }}>
            <Box>
              <Typography variant="h6" sx={{ mb: 0.5 }}>
                Guide complet MLBB
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Retrouve une présentation du jeu, comment y jouer, où le télécharger, les minimum requirements et les
                devices conseillés pour une expérience stable.
              </Typography>
            </Box>
            <Button component={Link} to="/mlbb" variant="contained" color="secondary" sx={{ cursor: 'pointer', width: { xs: '100%', sm: 'fit-content' } }}>
              Ouvrir le guide MLBB
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
};

export default HomePage;
