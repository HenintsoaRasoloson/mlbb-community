import React from 'react';
import {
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
import { AlarmClock, CalendarFold, ChevronRight, ShieldCheck, Swords } from 'lucide-react';
import { Link } from 'react-router-dom';
import { tournaments } from './tournamentsData';

const TournamentsPage: React.FC = () => {
  const upcoming = tournaments.filter((t) => t.status === 'upcoming');
  const archives = tournaments.filter((t) => t.status === 'past');

  return (
    <Container maxWidth="xl">
      <Stack spacing={2.2} sx={{ mb: 2.5 }}>
        <Typography variant="h3">Annonces des tournois</Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 860 }}>
          Retrouve les événements à venir, les délais d’inscription et les formats de jeu. L’inscription se fait via un
          compte client pour garantir le suivi des équipes et des joueurs.
        </Typography>
      </Stack>

      <Grid container spacing={2.4}>
        {upcoming.map((t) => (
          <Grid size={{ xs: 12, md: 6 }} key={t.name}>
            <Card sx={{ height: '100%' }}>
              <CardMedia component="img" image={t.image} alt={t.name} sx={{ height: { xs: 170, sm: 210 } }} />
              <CardContent>
                <Stack spacing={1.4}>
                  <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} spacing={0.8}>
                    <Typography variant="h6">{t.name}</Typography>
                    <Chip label="Upcoming" color="secondary" />
                  </Stack>
                  <Stack spacing={0.8} color="text.secondary">
                    <Stack direction="row" spacing={1} alignItems="center">
                      <CalendarFold size={16} />
                      <Typography variant="body2">Date: {t.date}</Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Swords size={16} />
                      <Typography variant="body2">Format: {t.format}</Typography>
                    </Stack>
                    <Typography variant="body2">Prize pool: {t.prize}</Typography>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <AlarmClock size={16} />
                      <Typography variant="body2">Deadline: {t.registrationDeadline}</Typography>
                    </Stack>
                  </Stack>
                  <Button
                    component={Link}
                    to="/account"
                    variant="contained"
                    color="primary"
                    startIcon={<ShieldCheck size={16} />}
                    sx={{ width: 'fit-content', cursor: 'pointer' }}
                  >
                    S’inscrire avec un compte
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 3.2 }}>
        <Typography variant="h5" sx={{ mb: 1.4 }}>
          Archives • Timeline
        </Typography>
        <Stack
          sx={{
            position: 'relative',
            pl: { xs: 2.1, md: 3.2 },
            py: 0.6,
            '&::before': {
              content: '""',
              position: 'absolute',
              left: { xs: 9, md: 13 },
              top: 0,
              bottom: 0,
              width: 2,
              borderRadius: 10,
              background: 'linear-gradient(180deg, rgba(201, 163, 78, 0.25) 0%, rgba(139, 92, 246, 0.6) 45%, rgba(201, 163, 78, 0.2) 100%)',
            },
          }}
          spacing={2}
        >
          <Box
            sx={{
              position: 'absolute',
              left: { xs: 10, md: 13 },
              top: 4,
              bottom: 4,
              width: 2,
              backgroundColor: 'transparent',
            }}
          />
          {archives.map((t, index) => (
            <Box
              key={t.id}
              sx={{
                position: 'relative',
                '& .timeline-marker': {
                  transform: 'scale(1)',
                  boxShadow: '0 0 0 5px rgba(201, 163, 78, 0.13)',
                  transition: 'transform 180ms ease, box-shadow 180ms ease, background-color 180ms ease',
                },
                '@media (hover: hover)': {
                  '&:hover .timeline-marker': {
                    transform: 'scale(1.2)',
                    backgroundColor: 'secondary.light',
                    boxShadow: '0 0 0 7px rgba(231, 207, 149, 0.18)',
                  },
                  '&:hover .timeline-card': {
                    transform: 'translateX(2px) translateY(-2px)',
                  },
                },
              }}
            >
              <Box
                className="timeline-marker"
                sx={{
                  position: 'absolute',
                  left: { xs: -4.5, md: -4 },
                  top: 26,
                  width: 11,
                  height: 11,
                  borderRadius: '50%',
                  backgroundColor: 'secondary.main',
                }}
              />
              <Card
                className="timeline-card"
                component={Link}
                to={`/tournaments/${t.id}`}
                sx={{
                  textDecoration: 'none',
                  display: 'block',
                  cursor: 'pointer',
                  transition: 'transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease',
                }}
              >
                <CardContent>
                  <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.3} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }}>
                    <Stack spacing={0.4}>
                      <Chip
                        label={`Archive #${archives.length - index}`}
                        size="small"
                        variant="outlined"
                        color="secondary"
                        sx={{ width: 'fit-content' }}
                      />
                      <Typography variant="h6">{t.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {t.date} • {t.location}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Format: {t.format} • Prize: {t.prize}
                      </Typography>
                    </Stack>
                    <Button endIcon={<ChevronRight size={15} />} color="secondary" sx={{ cursor: 'pointer', alignSelf: { xs: 'flex-start', md: 'center' } }}>
                      Voir détails
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Stack>
      </Box>
    </Container>
  );
};

export default TournamentsPage;
