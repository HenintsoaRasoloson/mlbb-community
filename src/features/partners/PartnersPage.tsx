import React from 'react';
import { Avatar, Button, Card, CardContent, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import { Handshake } from 'lucide-react';
import { Link } from 'react-router-dom';

const partners = [
  {
    name: 'Madagascar MOBA Association (MMA)',
    logo: 'MMA',
    desc: 'Organisme officiel représentant la discipline MOBA à Madagascar.',
    official: true,
    to: '/mma',
  },
  {
    name: 'GameBoost',
    logo: 'GB',
    desc: 'Esports platform supporting our tournaments.',
    official: false,
  },
  {
    name: 'Moonton',
    logo: 'MT',
    desc: 'Official Mobile Legends publisher and sponsor.',
    official: false,
  },
  {
    name: 'StreamZone',
    logo: 'SZ',
    desc: 'Streaming partner for all our live events.',
    official: false,
  },
  {
    name: 'Local Gaming Cafe',
    logo: 'LG',
    desc: 'Venue and event supporter.',
    official: false,
  },
];

const PartnersPage: React.FC = () => {
  return (
    <Container maxWidth="xl">
      <Stack spacing={2} sx={{ mb: 2.4 }}>
        <Typography variant="h3">Partenaires & sponsors</Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 760 }}>
          Les organisations qui soutiennent les événements, le streaming et la croissance de la communauté MLBB.
        </Typography>
      </Stack>

      <Grid container spacing={2}>
        {partners.map((partner) => (
          <Grid key={partner.name} size={{ xs: 12, sm: 6, md: partner.official ? 6 : 3 }}>
            <Card sx={{ height: '100%', borderColor: partner.official ? 'secondary.main' : undefined }}>
              <CardContent>
                <Stack spacing={1.1} alignItems="flex-start">
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ flexWrap: 'wrap' }}>
                    <Avatar sx={{ bgcolor: 'primary.main' }}>{partner.logo}</Avatar>
                    {partner.official && <Chip label="Officiel" color="secondary" size="small" />}
                  </Stack>
                  <Typography variant="h6">{partner.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {partner.desc}
                  </Typography>
                  {partner.official && partner.to && (
                    <Button
                      component={Link}
                      to={partner.to}
                      variant="outlined"
                      color="secondary"
                      sx={{ width: { xs: '100%', sm: 'fit-content' }, cursor: 'pointer' }}
                    >
                      Voir la section MMA
                    </Button>
                  )}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card sx={{ mt: 2.4 }}>
        <CardContent>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} alignItems={{ xs: 'flex-start', sm: 'center' }}>
            <Handshake size={18} color="#4ADE80" />
            <Typography variant="body2" color="text.secondary">
              Espace prêt pour ajouter kits média, paliers sponsoring et formulaires de partenariat.
            </Typography>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
};

export default PartnersPage;
