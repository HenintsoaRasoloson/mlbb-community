import React from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Container,
  Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { CircleUserRound, LogIn, LogOut, UserPlus } from 'lucide-react';

const roles = ['Jungler', 'Roamer', 'Gold Lane', 'Exp Lane', 'Mid Lane', 'Coach'];

type AccountPageProps = {
  isSignedIn: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
};

const AccountPage: React.FC<AccountPageProps> = ({ isSignedIn, onSignIn, onSignOut }) => {

  return (
    <Container maxWidth="lg">
      <Stack spacing={2} sx={{ mb: 2.2 }}>
        <Typography variant="h3">Compte client & inscriptions</Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 760 }}>
          Crée ton compte joueur et rattache ton profil à ton équipe pour participer aux tournois officiels de la communauté.
        </Typography>
      </Stack>

      <Grid container spacing={2.2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardMedia
              component="img"
              image="https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=1200&q=80"
              alt="Joueur esport au clavier"
              sx={{ height: { xs: 160, sm: 180 } }}
            />
            <CardContent>
              <Stack spacing={1.5}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <UserPlus size={19} color="#A78BFA" />
                  <Typography variant="h6">Créer un compte</Typography>
                </Stack>
                <TextField label="Pseudo joueur" fullWidth />
                <TextField label="Email" type="email" fullWidth />
                <TextField label="Mot de passe" type="password" fullWidth />
                <TextField label="Rôle principal" select fullWidth>
                  {roles.map((role) => (
                    <MenuItem key={role} value={role}>
                      {role}
                    </MenuItem>
                  ))}
                </TextField>
                <Button variant="contained" color="primary" sx={{ width: { xs: '100%', sm: 'fit-content' }, cursor: 'pointer' }}>
                  Créer mon compte
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Stack spacing={1.5}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <LogIn size={19} color="#4ADE80" />
                  <Typography variant="h6">Connexion</Typography>
                </Stack>
                <TextField label="Email" type="email" fullWidth />
                <TextField label="Mot de passe" type="password" fullWidth />
                {isSignedIn ? (
                  <Button
                    variant="outlined"
                    color="secondary"
                    startIcon={<LogOut size={16} />}
                    sx={{ width: { xs: '100%', sm: 'fit-content' }, cursor: 'pointer' }}
                    onClick={onSignOut}
                  >
                    Déconnexion
                  </Button>
                ) : (
                  <Button
                    variant="outlined"
                    color="secondary"
                    startIcon={<LogIn size={16} />}
                    sx={{ width: { xs: '100%', sm: 'fit-content' }, cursor: 'pointer' }}
                    onClick={onSignIn}
                  >
                    Se connecter
                  </Button>
                )}
                <Alert severity="info">
                  Une fois connecté, tu peux inscrire ton équipe à un tournoi depuis la page Tournois.
                </Alert>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ mt: 2.5 }}>
        <Card>
          <CardContent>
            <Stack direction={{ xs: 'column', md: 'row' }} alignItems="center" spacing={1.3}>
              <CircleUserRound size={18} color="#A78BFA" />
              <Typography variant="body2" color="text.secondary">
                Espace client prêt pour intégrer un backend d’authentification (JWT/OAuth), historique d’inscriptions, et gestion de roster.
              </Typography>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
};

export default AccountPage;
