import React from 'react';
import { Alert, Box, Button, Card, CardContent, CardMedia, Chip, Container, Divider, Grid, Stack, Typography } from '@mui/material';
import { Award, ChevronLeft, Users } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { communityTeams } from './teamsData';

const TeamDetailsPage: React.FC = () => {
  const { teamId } = useParams();
  const team = communityTeams.find((item) => item.id === teamId);

  if (!team) {
    return (
      <Container maxWidth="lg">
        <Stack spacing={2}>
          <Typography variant="h3">Team introuvable</Typography>
          <Alert severity="warning">Cette équipe n’existe pas ou n’est plus active dans l’annuaire.</Alert>
          <Button component={Link} to="/team" variant="contained" color="primary" sx={{ width: 'fit-content', cursor: 'pointer' }}>
            Retour à la liste des teams
          </Button>
        </Stack>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl">
      <Stack spacing={2} sx={{ mb: 2.2 }}>
        <Button
          component={Link}
          to="/team"
          startIcon={<ChevronLeft size={16} />}
          variant="outlined"
          color="secondary"
          sx={{ width: 'fit-content', cursor: 'pointer' }}
        >
          Retour à la liste
        </Button>
        <Typography variant="h3">{team.name}</Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 820 }}>
          {team.city} • {team.description}
        </Typography>
      </Stack>

      <Card>
        <CardMedia component="img" image={team.banner} alt={team.name} sx={{ height: { xs: 180, sm: 260 } }} />
        <CardContent>
          <Stack spacing={1.5}>
            <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} spacing={1}>
              <Chip label={team.logo} color="primary" />
              <Chip icon={<Users size={14} />} label={`${team.players.length} joueurs`} color="secondary" />
            </Stack>

            <Divider />

            <Stack spacing={0.8}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Award size={17} color="#E7CF95" />
                <Typography variant="h6">Palmarès</Typography>
              </Stack>
              {team.palmares.map((title) => (
                <Typography key={title} variant="body2" color="text.secondary">
                  • {title}
                </Typography>
              ))}
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      <Box sx={{ mt: 2.3 }}>
        <Typography variant="h5" sx={{ mb: 1.3 }}>
          Joueurs
        </Typography>
        <Grid container spacing={1.8}>
          {team.players.map((player) => (
            <Grid key={player.name} size={{ xs: 12, md: 4 }}>
              <Card sx={{ height: '100%' }}>
                <CardMedia component="img" image={player.photo} alt={player.name} sx={{ height: { xs: 180, sm: 190 } }} />
                <CardContent>
                  <Stack spacing={0.7}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      {player.name}
                    </Typography>
                    <Chip label={player.role} size="small" color="primary" sx={{ width: 'fit-content' }} />
                    <Typography variant="body2" color="text.secondary">
                      {player.description}
                    </Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
};

export default TeamDetailsPage;
