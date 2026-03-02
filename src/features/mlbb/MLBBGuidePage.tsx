import React from 'react';
import {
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
import { Download, Gamepad2, ShieldCheck, Smartphone } from 'lucide-react';

const quickStart = [
  'Commence avec 2 à 3 héros faciles (tank, mage, marksman) pour comprendre les rôles.',
  'Priorise la mini-map et les objectifs (Tortue, Seigneur, tours) avant les kills.',
  'Joue en équipe de 5 avec communication vocale pour progresser en rank.',
  'Analyse tes replays pour améliorer ton positionnement et ton timing de teamfight.',
];

const minRequirements = [
  {
    platform: 'Android (minimum indicatif)',
    value: 'Android 5.1+, 2 Go RAM, CPU 4 cœurs, ~4 Go stockage libre',
  },
  {
    platform: 'iOS (minimum indicatif)',
    value: 'iOS 11+, iPhone 6s ou plus récent, ~4 Go stockage libre',
  },
  {
    platform: 'Connexion réseau',
    value: '4G stable ou Wi‑Fi 5 GHz recommandé pour limiter le ping/jitter',
  },
];

const recommendedDevices = [
  {
    title: 'Android milieu/haut de gamme récent',
    description: 'Snapdragon 7xx/8xx ou équivalent, 6 à 8 Go RAM, écran 90/120 Hz pour une meilleure fluidité.',
  },
  {
    title: 'iPhone génération récente',
    description: 'iPhone 11+ pour garder une stabilité élevée en graphismes moyens/élevés.',
  },
  {
    title: 'Tablette gaming / productivité',
    description: 'Grand écran pour vision de map, utile en scrim et en review tactique.',
  },
];

const MLBBGuidePage: React.FC = () => {
  return (
    <Container maxWidth="xl">
      <Stack spacing={2.1} sx={{ mb: 2.4 }}>
        <Chip label="Guide Mobile Legends: Bang Bang" color="primary" sx={{ width: 'fit-content' }} />
        <Typography variant="h3">Mobile Legends: Bang Bang (MLBB)</Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 900 }}>
          MLBB est un MOBA 5v5 rapide et compétitif. Deux équipes s’affrontent pour détruire la base adverse via un gameplay stratégique,
          des rotations de lane et des teamfights intenses.
        </Typography>
      </Stack>

      <Card>
        <CardMedia
          component="img"
          image="https://images.unsplash.com/photo-1548686304-89d188a80029?auto=format&fit=crop&w=1400&q=80"
          alt="Mobile Legends Bang Bang gameplay"
          sx={{ height: { xs: 180, sm: 280 } }}
        />
        <CardContent>
          <Stack spacing={1.2}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ flexWrap: 'wrap' }}>
              <Gamepad2 size={18} color="#E7CF95" />
              <Typography variant="h6">Comment bien débuter</Typography>
            </Stack>
            {quickStart.map((step) => (
              <Typography key={step} variant="body2" color="text.secondary">
                • {step}
              </Typography>
            ))}
          </Stack>
        </CardContent>
      </Card>

      <Grid container spacing={2.1} sx={{ mt: 0.8 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack spacing={1}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ flexWrap: 'wrap' }}>
                  <Download size={18} color="#E7CF95" />
                  <Typography variant="h6">Où télécharger MLBB</Typography>
                </Stack>
                <Button
                  component="a"
                  href="https://play.google.com/store/apps/details?id=com.mobile.legends"
                  target="_blank"
                  rel="noreferrer"
                  variant="outlined"
                  color="secondary"
                  sx={{ width: { xs: '100%', sm: 'fit-content' }, cursor: 'pointer' }}
                >
                  Google Play Store
                </Button>
                <Button
                  component="a"
                  href="https://apps.apple.com/"
                  target="_blank"
                  rel="noreferrer"
                  variant="outlined"
                  color="secondary"
                  sx={{ width: { xs: '100%', sm: 'fit-content' }, cursor: 'pointer' }}
                >
                  Apple App Store
                </Button>
                <Typography variant="caption" color="text.secondary">
                  Vérifie toujours les stores officiels pour éviter les APK non fiables.
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack spacing={0.9}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ flexWrap: 'wrap' }}>
                  <ShieldCheck size={18} color="#E7CF95" />
                  <Typography variant="h6">Minimum requirements (indicatif)</Typography>
                </Stack>
                {minRequirements.map((item) => (
                  <Stack key={item.platform} spacing={0.2}>
                    <Typography variant="subtitle2">{item.platform}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.value}
                    </Typography>
                  </Stack>
                ))}
                <Typography variant="caption" color="text.secondary">
                  Les prérequis peuvent évoluer selon les mises à jour du jeu et de l’OS.
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Stack spacing={1.2} sx={{ mt: 2.4 }}>
        <Stack direction="row" spacing={1} alignItems="center">
          <Smartphone size={18} color="#E7CF95" />
          <Typography variant="h5">Devices les plus conseillés</Typography>
        </Stack>
        <Grid container spacing={2}>
          {recommendedDevices.map((device) => (
            <Grid key={device.title} size={{ xs: 12, md: 4 }}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Stack spacing={0.8}>
                    <Typography variant="h6">{device.title}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {device.description}
                    </Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Stack>
    </Container>
  );
};

export default MLBBGuidePage;
