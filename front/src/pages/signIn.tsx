import * as React from 'react';
import {
  CssBaseline, Box, Container, Paper, TextField, Typography, Button, Alert,
  IconButton, OutlinedInput, InputLabel, InputAdornment, FormControl,
  Snackbar
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import MuiAlert from '@mui/material/Alert';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useAuth } from '../context/authcontext';
import { useEffect } from 'react';

export default function Connexion() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [showAlert, setShowAlert] = React.useState(false);
  const [snackbarOpen, setSnackbarOpen] = React.useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = React.useState<'success' | 'error' | 'info' | 'warning'>('success');
  const [snackbarMessage, setSnackbarMessage] = React.useState('');


  const handleClickShowPassword = () => setShowPassword(!showPassword);
  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => event.preventDefault();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) {
      setShowAlert(true);
      return;
    }

    setShowAlert(false);

    try {
      const response = await axios.post("http://127.0.0.1:8000/api/login", {
        email,
        password
      });

      const token = response.data.authorisation.token;
      localStorage.setItem("token", token);
      

      Swal.fire({
        icon: "success",
        title: "Connexion réussie",
        text: "Bienvenue !",
      }).then(() => {
        login(response.data.user);
        navigate(from);
      });
    } catch (error: any) {
      if (error.response?.status === 401) {
        Swal.fire({
          icon: "error",
          title: "Échec de connexion",
          text: "Email ou mot de passe invalide.",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Erreur",
          text: "Une erreur s'est produite. Veuillez réessayer.",
        });
      }
    }
  };

  const handleSnackbarClose = (_event?: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === 'clickaway') return;
    setSnackbarOpen(false);
  };

  return (
    <React.Fragment>
      <CssBaseline />
      <Container maxWidth="sm" sx={{ py: 6, marginTop: "80px", marginBottom: "140px" }}>
        <Paper
          elevation={6}
          sx={{
            p: 4,
            borderRadius: 4,
            background: 'linear-gradient(90deg, #f5faff 80%, #e3f2fd 100%)',
            boxShadow: '0 8px 32px rgba(25,118,210,0.10)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            minHeight: 420,
          }}
        >
          <Typography
            variant="h4"
            sx={{
              color: 'primary.main',
              fontWeight: 700,
              mb: 3,
              letterSpacing: 1,
              textAlign: 'center',
              marginTop: "30px",
            }}
            gutterBottom
          >
            Connexion
          </Typography>

          {showAlert && (
            <Alert severity="warning" sx={{ mb: 2, width: '100%' }}>
              Il est important de compléter tous les champs
            </Alert>
          )}

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              alignItems: 'center',
              marginTop: "50px",
            }}
            noValidate
            autoComplete="off"
          >
            <TextField
              label="Email"
              required
              placeholder="your@exemple.com"
              variant="outlined"
              fullWidth
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ background: '#fff', borderRadius: 2, maxWidth: 350, mx: 'auto' }}
            />

            <FormControl
              variant="outlined"
              fullWidth
              sx={{ background: '#fff', borderRadius: 2, maxWidth: 350, mx: 'auto' }}
              required
            >
              <InputLabel htmlFor="outlined-adornment-password">Mot de passe</InputLabel>
              <OutlinedInput
                id="outlined-adornment-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                endAdornment={
                  <InputAdornment position="end">
                    <IconButton
                      onClick={handleClickShowPassword}
                      onMouseDown={handleMouseDownPassword}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                }
                label="Mot de passe"
              />
            </FormControl>

            <Button
              variant="contained"
              color="primary"
              size="large"
              type="submit"
              fullWidth
              sx={{
                mt: 2,
                borderRadius: 3,
                fontWeight: 700,
                fontSize: 16,
                px: 5,
                boxShadow: 'none',
                maxWidth: 190,
                mx: 'auto',
                textTransform: 'none',
                '&:hover': { boxShadow: '0 2px 8px rgba(25,118,210,0.18)' },
              }}
            >
              Se connecter
            </Button>

            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2 }}>
              Pas encore inscrit ? <Link to="/signup" style={{ color: '#1976d2' }}>Créer un compte</Link>
            </Typography>
          </Box>
        </Paper>
      </Container>

      <Snackbar open={snackbarOpen} autoHideDuration={3000} onClose={handleSnackbarClose} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
        <MuiAlert onClose={handleSnackbarClose} severity={snackbarSeverity} sx={{ width: '100%' }} elevation={6} variant="filled">
          {snackbarMessage}
        </MuiAlert>
      </Snackbar>
    </React.Fragment>
  );
}
