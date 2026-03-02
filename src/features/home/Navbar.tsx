import React from 'react';
import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from '@mui/material';
import { Gamepad2, Menu as MenuIcon } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const navItems = [
  { label: 'Accueil', to: '/' },
  { label: 'Guide MLBB', to: '/mlbb' },
  { label: 'Tournois', to: '/tournaments' },
  { label: 'Team', to: '/team' },
  { label: 'Stats', to: '/stats' },
  { label: 'Actus', to: '/news' },
  { label: 'Partenaires', to: '/partners' },
];

type NavbarProps = {
  isSignedIn: boolean;
  onSignOut: () => void;
};

const Navbar: React.FC<NavbarProps> = ({ isSignedIn, onSignOut }) => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const navigate = useNavigate();

  const openMenu = (event: React.MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
  const closeMenu = () => setAnchorEl(null);

  const openAccount = () => {
    closeMenu();
    navigate('/account');
  };

  const handleSignOut = () => {
    closeMenu();
    onSignOut();
  };

  return (
    <AppBar
      position="fixed"
      color="transparent"
      sx={{
        borderBottom: '1px solid rgba(167, 139, 250, 0.28)',
        backgroundColor: 'rgba(9, 9, 15, 0.78)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: { xs: 68, md: 76 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, flexGrow: 1 }}>
            <Gamepad2 size={24} color="#A78BFA" />
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '1rem', md: '1.25rem' },
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                maxWidth: { xs: '62vw', md: 'none' },
              }}
            >
              MLBB Madagascar Hub
            </Typography>
          </Box>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
            {navItems.map((item) => (
              <Button
                key={item.to}
                component={Link}
                to={item.to}
                color="inherit"
                sx={{
                  color: 'text.primary',
                  '&:hover': { backgroundColor: 'rgba(167, 139, 250, 0.16)' },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1, ml: 1.2, pl: 1.2, borderLeft: '1px solid rgba(201, 163, 78, 0.25)' }}>
            <Button
              component={Link}
              to="/contact"
              variant="outlined"
              color="secondary"
              sx={{ cursor: 'pointer' }}
            >
              Contact
            </Button>
            {isSignedIn ? (
              <Button variant="contained" color="secondary" onClick={onSignOut} sx={{ cursor: 'pointer' }}>
                Déconnexion
              </Button>
            ) : (
              <Button component={Link} to="/account" variant="contained" color="primary" sx={{ cursor: 'pointer' }}>
                Sign in
              </Button>
            )}
          </Box>

          <Box sx={{ display: { xs: 'block', md: 'none' } }}>
            <IconButton aria-label="menu" color="inherit" onClick={openMenu} sx={{ cursor: 'pointer' }}>
              <MenuIcon />
            </IconButton>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={closeMenu}>
              {navItems.map((item) => (
                <MenuItem key={item.to} component={Link} to={item.to} onClick={closeMenu} sx={{ cursor: 'pointer' }}>
                  {item.label}
                </MenuItem>
              ))}
              <Divider />
              <MenuItem component={Link} to="/contact" onClick={closeMenu} sx={{ cursor: 'pointer', fontWeight: 700 }}>
                Contact
              </MenuItem>
              {isSignedIn ? (
                <MenuItem onClick={handleSignOut} sx={{ cursor: 'pointer', fontWeight: 700 }}>
                  Déconnexion
                </MenuItem>
              ) : (
                <MenuItem onClick={openAccount} sx={{ cursor: 'pointer', fontWeight: 700 }}>
                  Sign in
                </MenuItem>
              )}
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
