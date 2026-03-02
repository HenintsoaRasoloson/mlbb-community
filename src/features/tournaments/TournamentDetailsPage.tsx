import React from 'react';
import {
  Alert,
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
import { ChevronLeft, ExternalLink, Trophy } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { tournaments } from './tournamentsData';

const TournamentDetailsPage: React.FC = () => {
  const { tournamentId } = useParams();
  const tournament = tournaments.find((item) => item.id === tournamentId);

  if (!tournament) {
    return (
      <Container maxWidth="lg">
        <Stack spacing={2}>
          <Typography variant="h3">Tournoi introuvable</Typography>
          <Alert severity="warning">Cette fiche de tournoi n’existe pas dans les archives.</Alert>
          <Button component={Link} to="/tournaments" variant="contained" color="primary" sx={{ width: 'fit-content', cursor: 'pointer' }}>
            Retour aux tournois
          </Button>
        </Stack>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl">
      <Stack spacing={2} sx={{ mb: 2.3 }}>
        <Button
          component={Link}
          to="/tournaments"
          startIcon={<ChevronLeft size={16} />}
          variant="outlined"
          color="secondary"
          sx={{ width: 'fit-content', cursor: 'pointer' }}
        >
          Retour à la liste
        </Button>
        <Typography variant="h3">{tournament.name}</Typography>
        <Typography color="text.secondary">
          {tournament.date} • {tournament.location} • {tournament.format}
        </Typography>
      </Stack>

      <Card>
        <CardMedia component="img" image={tournament.image} alt={tournament.name} sx={{ height: { xs: 180, sm: 280 } }} />
        <CardContent>
          <Stack spacing={1.2}>
            <Typography variant="body1" color="text.secondary">
              {tournament.description}
            </Typography>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={1} sx={{ alignItems: { xs: 'stretch', md: 'center' } }}>
              <Chip label={`Prize: ${tournament.prize}`} color="secondary" />
              <Chip label={`Deadline: ${tournament.registrationDeadline}`} color="primary" variant="outlined" />
              <Button
                component="a"
                href={tournament.streamLink}
                target="_blank"
                rel="noreferrer"
                startIcon={<ExternalLink size={15} />}
                color="secondary"
                sx={{ width: { xs: '100%', sm: 'fit-content' }, cursor: 'pointer' }}
              >
                Lien stream
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      <Grid container spacing={2.2} sx={{ mt: 0.6 }}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack spacing={0.8}>
                <Typography variant="h6">Informations importantes</Typography>
                {tournament.keyInfo.map((item) => (
                  <Typography key={item} variant="body2" color="text.secondary">
                    • {item}
                  </Typography>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack spacing={0.8}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Trophy size={17} color="#E7CF95" />
                  <Typography variant="h6">Résultats</Typography>
                </Stack>
                {tournament.status === 'upcoming' ? (
                  <Alert severity="info">Résultats disponibles après la fin du tournoi.</Alert>
                ) : (
                  tournament.results.map((result) => (
                    <Typography key={`${result.position}-${result.team}`} variant="body2" color="text.secondary">
                      {result.position} • {result.team} — {result.note}
                    </Typography>
                  ))
                )}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ mt: 2.2 }}>
        <Typography variant="h5" sx={{ mb: 1.1 }}>
          Galerie
        </Typography>
        <Grid container spacing={1.8}>
          {tournament.gallery.map((image) => (
            <Grid key={image} size={{ xs: 12, md: 4 }}>
              <Card>
                <CardMedia component="img" image={image} alt={`Galerie ${tournament.name}`} sx={{ height: { xs: 170, sm: 190 } }} />
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
};

export default TournamentDetailsPage;
