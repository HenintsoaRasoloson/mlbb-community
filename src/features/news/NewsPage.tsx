import React from 'react';
import { Button, Card, CardContent, CardMedia, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import { Bell, Flame, Newspaper } from 'lucide-react';

const posts = [
  {
    category: 'Annonce',
    title: 'Ouverture des inscriptions pour le Spring Showdown 2026',
    excerpt: 'Les roster managers peuvent désormais enregistrer leurs équipes via l’espace compte client.',
    image:
      'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Résultats',
    title: 'Finale Winter Clash : match en 5 games intenses',
    excerpt: 'Retour sur la finale, draft analysis et MVP communautaire de la semaine.',
    image:
      'https://images.unsplash.com/photo-1548686304-89d188a80029?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Communauté',
    title: 'Nouveau programme mentorat pour les teams amateurs',
    excerpt: 'Sessions de coaching macro, optimisation de la communication vocale et review de VOD.',
    image:
      'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=1200&q=80',
  },
];

const NewsPage: React.FC = () => {
  return (
    <Container maxWidth="xl">
      <Stack spacing={2} sx={{ mb: 2.4 }}>
        <Typography variant="h3">Actualités de la communauté</Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 800 }}>
          Les dernières news, annonces officielles et contenus compétitifs de la scène Mobile Legends de la communauté.
        </Typography>
      </Stack>

      <Grid container spacing={2}>
        {posts.map((post) => (
          <Grid key={post.title} size={{ xs: 12, md: 4 }}>
            <Card sx={{ height: '100%' }}>
              <CardMedia component="img" image={post.image} alt={post.title} sx={{ height: { xs: 170, sm: 190 } }} />
              <CardContent>
                <Stack spacing={1.2}>
                  <Chip label={post.category} color="primary" variant="outlined" sx={{ width: 'fit-content' }} />
                  <Typography variant="h6">{post.title}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {post.excerpt}
                  </Typography>
                  <Button variant="text" color="secondary" sx={{ width: { xs: '100%', sm: 'fit-content' }, cursor: 'pointer' }}>
                    Lire l’article
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card sx={{ mt: 2.4 }}>
        <CardContent>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5} alignItems={{ xs: 'flex-start', md: 'center' }} justifyContent="space-between">
            <Stack direction="row" spacing={1} alignItems="center" sx={{ flexWrap: 'wrap' }}>
              <Bell size={18} color="#A78BFA" />
              <Typography variant="body2" color="text.secondary">
                Active les notifications pour recevoir en priorité les annonces tournois et les updates patch.
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1.2} alignItems="center">
              <Newspaper size={16} color="#4ADE80" />
              <Flame size={16} color="#4ADE80" />
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
};

export default NewsPage;
