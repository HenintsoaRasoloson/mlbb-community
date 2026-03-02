import React from 'react';
import {
  Card,
  CardContent,
  Container,
  Grid,
  LinearProgress,
  Stack,
  Typography,
} from '@mui/material';
import { Activity, BarChart3, TrendingUp } from 'lucide-react';

const kpis = [
  { label: 'Matchs communautaires mensuels', value: '148' },
  { label: 'Nouveaux membres / mois', value: '930' },
  { label: 'Taux d’engagement Discord', value: '74%' },
  { label: 'Taux de complétion des tournois', value: '92%' },
];

const segmentData = [
  { label: 'Joueurs compétitifs', score: 82 },
  { label: 'Créateurs de contenu', score: 64 },
  { label: 'Viewers / Supporters', score: 71 },
  { label: 'Staff / Organisateurs', score: 58 },
];

const StatsPage: React.FC = () => {
  return (
    <Container maxWidth="xl">
      <Stack spacing={2} sx={{ mb: 2.4 }}>
        <Typography variant="h3">Stats de la communauté</Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 780 }}>
          Une vue globale de la dynamique MLBB : croissance des membres, activité compétitive et engagement global des canaux communautaires.
        </Typography>
      </Stack>

      <Grid container spacing={2}>
        {kpis.map((item) => (
          <Grid key={item.label} size={{ xs: 12, sm: 6, md: 3 }}>
            <Card>
              <CardContent>
                <Stack spacing={0.6}>
                  <Typography variant="body2" color="text.secondary">
                    {item.label}
                  </Typography>
                  <Typography variant="h4">{item.value}</Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2.2} sx={{ mt: 0.8 }}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Card>
            <CardContent>
              <Stack spacing={1.2}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <BarChart3 size={18} color="#A78BFA" />
                  <Typography variant="h6">Répartition par segment</Typography>
                </Stack>
                {segmentData.map((segment) => (
                  <Stack spacing={0.4} key={segment.label}>
                    <Stack direction="row" justifyContent="space-between" spacing={1}>
                      <Typography variant="body2" color="text.secondary">
                        {segment.label}
                      </Typography>
                      <Typography variant="body2">{segment.score}%</Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={segment.score}
                      sx={{ height: 8, borderRadius: 6, backgroundColor: 'rgba(148, 163, 184, 0.18)' }}
                    />
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack spacing={1.2}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <TrendingUp size={18} color="#4ADE80" />
                  <Typography variant="h6">Tendance saisonnière</Typography>
                </Stack>
                <Typography variant="body2" color="text.secondary">
                  Croissance régulière des équipes inscrites, avec un pic sur les périodes de qualification et des sessions communautaires live.
                </Typography>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ flexWrap: 'wrap' }}>
                  <Activity size={16} color="#4ADE80" />
                  <Typography variant="body2">+18% d’activité depuis le dernier split</Typography>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default StatsPage;
