
import { lazy, Suspense, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Box, CircularProgress, Container, Typography } from '@mui/material';
import Navbar from './features/home/Navbar';

const HomePage = lazy(() => import('./features/home/HomePage'));
const TournamentsPage = lazy(() => import('./features/tournaments/TournamentsPage'));
const TournamentDetailsPage = lazy(() => import('./features/tournaments/TournamentDetailsPage'));
const AccountPage = lazy(() => import('./features/account/AccountPage'));
const TeamPage = lazy(() => import('./features/team/TeamPage'));
const TeamDetailsPage = lazy(() => import('./features/team/TeamDetailsPage'));
const MMAPage = lazy(() => import('./features/mma/MMAPage'));
const MLBBGuidePage = lazy(() => import('./features/mlbb/MLBBGuidePage'));
const StatsPage = lazy(() => import('./features/stats/StatsPage'));
const NewsPage = lazy(() => import('./features/news/NewsPage'));
const PartnersPage = lazy(() => import('./features/partners/PartnersPage'));
const ContactPage = lazy(() => import('./features/contact/ContactPage'));

function App() {
  const [isSignedIn, setIsSignedIn] = useState(false);

  const handleSignIn = () => setIsSignedIn(true);
  const handleSignOut = () => setIsSignedIn(false);

  return (
    <Box>
      <Navbar isSignedIn={isSignedIn} onSignOut={handleSignOut} />
      <Box component="main" sx={{ pt: { xs: 9.5, md: 12 }, pb: { xs: 11, md: 6 } }}>
        <Suspense
          fallback={
            <Box sx={{ minHeight: '50vh', display: 'grid', placeItems: 'center' }}>
              <CircularProgress color="secondary" />
            </Box>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tournaments" element={<TournamentsPage />} />
            <Route path="/tournaments/:tournamentId" element={<TournamentDetailsPage />} />
            <Route
              path="/account"
              element={<AccountPage isSignedIn={isSignedIn} onSignIn={handleSignIn} onSignOut={handleSignOut} />}
            />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/team/:teamId" element={<TeamDetailsPage />} />
            <Route path="/mma" element={<MMAPage />} />
            <Route path="/mlbb" element={<MLBBGuidePage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/partners" element={<PartnersPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </Suspense>
      </Box>
      <Container maxWidth="lg" sx={{ pb: { xs: 2.5, md: 4 } }}>
        <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ px: { xs: 1, md: 0 } }}>
          MLBB Madagascar Community Hub • Plateforme gaming premium pour la communauté Mobile Legends
        </Typography>
      </Container>
    </Box>
  );
}

export default App;
