import React from 'react';
import { Button, Card, CardContent, Container, Grid, Stack, TextField, Typography } from '@mui/material';
import { Mail, MessageCircle, Phone } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <Container maxWidth="lg">
      <Stack spacing={2} sx={{ mb: 2.3 }}>
        <Typography variant="h3">Contact communauté</Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 720 }}>
          Besoin d’infos sur les tournois, le sponsoring ou la team ? Contacte les admins de la communauté MLBB.
        </Typography>
      </Stack>

      <Grid container spacing={2.2}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Card>
            <CardContent>
              <Stack spacing={1.5}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Mail size={17} color="#A78BFA" />
                  <Typography variant="body2">mlbbcommunity@email.com</Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <MessageCircle size={17} color="#4ADE80" />
                  <Typography variant="body2">discord.gg/mlbbcommunity</Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Phone size={17} color="#4ADE80" />
                  <Typography variant="body2">+33 6 00 00 00 00</Typography>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          <Card>
            <CardContent>
              <Stack spacing={1.4}>
                <TextField label="Nom" fullWidth />
                <TextField label="Email" type="email" fullWidth />
                <TextField label="Message" multiline minRows={4} fullWidth />
                <Button variant="contained" color="primary" sx={{ width: { xs: '100%', sm: 'fit-content' }, cursor: 'pointer' }}>
                  Envoyer
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ContactPage;
