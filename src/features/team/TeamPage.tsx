import React from 'react';
import { Button, Card, CardContent, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import { Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { communityTeams } from './teamsData';

const TeamPage: React.FC = () => {
  return (
    <Container maxWidth="xl">
      <Stack spacing={2} sx={{ mb: 2.4 }}>
        <Typography variant="h3">Teams de la communauté MLBB Madagascar</Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 760 }}>
          Annuaire des équipes actives de la communauté. La fiche complète (palmarès, joueurs, photos et descriptions)
          est affichée sur une page dédiée pour garder une navigation claire, même avec 30+ teams.
        </Typography>
      </Stack>

      <Grid container spacing={2}>
        {communityTeams.map((team) => (
          <Grid key={team.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Stack spacing={1.2}>
                  <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between" sx={{ flexWrap: 'wrap' }}>
                    <Typography variant="h6">{team.name}</Typography>
                    <Chip label={team.logo} color="primary" size="small" />
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    Ville: {team.city}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {team.description}
                  </Typography>
                  <Button
                    component={Link}
                    to={`/team/${team.id}`}
                    variant="outlined"
                    color="secondary"
                    startIcon={<Shield size={14} />}
                    sx={{ width: { xs: '100%', sm: 'fit-content' }, cursor: 'pointer' }}
                  >
                    Voir détails
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default TeamPage;
