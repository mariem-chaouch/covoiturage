import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import { Link } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import Avatar from '@mui/material/Avatar';
import Menu from '@mui/material/Menu';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authcontext';
import Badge from '@mui/material/Badge';
import { useEffect,useState } from 'react';
export default function Navbar() {
  const {user}=useAuth();
  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);
  const [role,setuserrole]=useState("");
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    const saveduser = JSON.parse(localStorage.getItem("user") || "null");
    if (saveduser && saveduser.role) {
      setuserrole(saveduser.role);
      
    }
  }, []);
  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };
  const settings = ['Profile'];
  if (role === 'admin') settings.push('Dashboard');
settings.push('Logout');
const handleCloseUserMenu = (setting?: string) => {
  setAnchorElUser(null);

  if (setting === 'Dashboard') {
    navigate('/dashbord');
  } else if (setting === 'Logout') {
    // Supprimer le token et l'utilisateur stocké
    localStorage.removeItem("token");
    localStorage.removeItem("user");


    navigate('/');


    window.location.reload(); 
  }
};


  // Générer les initiales pour l'avatar
  const getUserInitials = (user: any) => {
    if (!user || !user.prenom || !user.nom) return '';
    return `${user.prenom.charAt(0)}${user.nom.charAt(0)}`.toUpperCase();
  };

  const getUserFullName = (user:any) => {
    if (!user) return '';
    return `${user.prenom} ${user.nom}`;
  };

  return (
    <AppBar
      position="sticky"
      elevation={3}
      sx={{
        background: 'linear-gradient(90deg, #fff 80%, #e3f2fd 100%)',
        boxShadow: '0 2px 12px rgba(25,118,210,0.08)',
        borderRadius: 3,
        px: 2,
        top: 0,
        zIndex: 1100,
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', minHeight: 70 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Box
            sx={{
              transition: 'transform 0.2s',
              '&:hover': { transform: 'scale(1.07)' },
            }}
          >
            <img
              src="/logo.png"
              alt="Logo"
              style={{
                width: 56,
                height: 56,
                marginRight: 16,
                borderRadius: '50%',
                boxShadow: '0 2px 8px rgba(25,118,210,0.10)',
                objectFit: 'cover',
              }}
            />
          </Box>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <Typography
              variant="h5"
              color="primary"
              sx={{ fontWeight: 700, letterSpacing: 1, userSelect: 'none' }}
            >
              TuniRide
            </Typography>
          </Link>
        </Box>
        <Stack direction="row" spacing={2} alignItems="center">
          <Link to="/rechercher" style={{ textDecoration: 'none' }}>
            <Button
              sx={{
                borderRadius: 5,
                textTransform: 'none',
                fontWeight: 510,
                px: 2.5,
                py: 1,
                color: '#1976d2', 
                backgroundColor: '#f5faff',
                transition: 'all 0.2s',
                '&:hover': { backgroundColor: '#e3f2fd', color: '#1565c0' },
              }}
            >
              <SearchIcon sx={{ mr: 1 }} />
              Rechercher
            </Button>
          </Link>
          <Link to="/publier" style={{ textDecoration: 'none' }}>
            <Button
              sx={{
                borderRadius: 5,
                textTransform: 'none',
                fontWeight: 510,
                px: 2.5,
                py: 1,
                color: '#1976d2',
                backgroundColor: '#f5faff',
                transition: 'all 0.2s',
                '&:hover': { backgroundColor: '#e3f2fd', color: '#1565c0' },
              }}
            >
              <AddCircleOutlineIcon sx={{ mr: 1 }} />
              Publier une annonce
            </Button>
          </Link>
          {!user&&(<Stack direction="row" spacing={1}>
            <Link to="/signin" style={{ textDecoration: 'none' }}>
              <Button
                variant="text"
                sx={{
                  borderRadius: 5,
                  textTransform: 'none',
                  fontWeight: 600,
                  color: '#1976d2',
                  px: 2,
                  transition: 'all 0.2s',
                  '&:hover': { backgroundColor: '#e3f2fd', color: '#1565c0' },
                }}
                onClick={() => navigate("/inscription", { state: { from: location.pathname } })}
              >
                Connexion
              </Button>
            </Link>
            <Link to="/signup" style={{ textDecoration: 'none' }}>
              <Button
                variant="contained"
                color="primary"
                sx={{
                  borderRadius: 5,
                  textTransform: 'none',
                  fontWeight: 600,
                  px: 2.5,
                  boxShadow: 'none',
                  transition: 'all 0.2s',
                  '&:hover': { boxShadow: '0 2px 8px rgba(25,118,210,0.18)' },
                }}
               onClick={() => navigate("/inscription", { state: { from: location.pathname } })}
              >
                Inscription
              </Button>
            </Link>
          </Stack>
          )}
          {user && (
          <Box sx={{ flexGrow: 0, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Tooltip
              title={`${getUserFullName(user)} - ${user.email}`}
              arrow
              componentsProps={{ tooltip: { sx: { bgcolor: '#1565c0', color: '#fff', fontWeight: 600, fontSize: 15, px: 2, py: 1, borderRadius: 2 } } }}
            >
              <IconButton
                onClick={handleOpenUserMenu}
                sx={{
                  p: 0,
                  borderRadius: '50%',
                  background: 'transparent',
                  boxShadow: 'none',
                  transition: 'transform 0.18s, box-shadow 0.18s',
                  '&:hover': {
                    transform: 'scale(1.07)',
                    boxShadow: '0 2px 12px rgba(25,118,210,0.10)',
                  },
                }}
              >
                <Badge
                  overlap="circular"
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                  badgeContent={
                    <Box
                      sx={{
                        width: 9,
                        height: 9,
                        bgcolor: '#44b700',
                        borderRadius: '50%',
                        border: '1.5px solid #fff',
                      }}
                    />
                  }
                >
                  <Avatar
                    alt={getUserFullName(user)}
                    src="/static/images/avatar/2.jpg"
                    sx={{
                      width: 44,
                      height: 44,
                      bgcolor: '#fff',
                      color: '#1565c0',
                      fontWeight: 700,
                      fontSize: 18,
                      border: '2px solid #1976d2',
                      boxShadow: 'none',
                      transition: 'transform 0.18s',
                    }}
                  >
                    {getUserInitials(user)}
                  </Avatar>
                </Badge>
              </IconButton>
            </Tooltip>
            <Menu
              sx={{
                mt: '45px',
                '& .MuiPaper-root': {
                  borderRadius: 3,
                  minWidth: 200,
                  boxShadow: '0 2px 12px rgba(25,118,210,0.12)',
                },
              }}
              id="menu-appbar"
              anchorEl={anchorElUser}
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorElUser)}
              onClose={() => handleCloseUserMenu()}
            >
              <Box sx={{ px: 2, py: 1, borderBottom: '1px solid #e0e0e0' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1976d2' }}>
                  {getUserFullName(user)}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {user.email}
                </Typography>
              </Box>
              {settings.map((setting) => (
                <MenuItem
                  key={setting}
                  onClick={() => handleCloseUserMenu(setting)}
                  sx={{
                    px: 2,
                    py: 1,
                    fontWeight: 500,
                    color: '#1976d2',
                    '&:hover': { backgroundColor: '#e3f2fd' },
                  }}
                >
                  <Typography sx={{ textAlign: 'center', width: '100%' }}>{setting}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>
        )}
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
