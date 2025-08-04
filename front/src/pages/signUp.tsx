import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import { Typography, Button } from '@mui/material';
import IconButton from '@mui/material/IconButton';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import FormControl from '@mui/material/FormControl';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { Link, useNavigate } from 'react-router-dom';
import { useState, ChangeEvent, MouseEvent } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/authcontext';
import { useEffect } from 'react';
import Swal from "sweetalert2";

interface FormData {
  nom: string;
  prenom: string;
  email: string;
  password: string;
}


export default function Inscription() {
  const { login } = useAuth();
  const location = useLocation();
  const from = location.state?.from || '/'; 
  const [showPassword, setShowPassword] = React.useState<boolean>(false);

  const handleClickShowPassword = (): void => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event: MouseEvent<HTMLButtonElement>): void => {
    event.preventDefault();
  };

  /* formulaire d'inscription */
  const [form, setform] = useState<FormData>({
    nom: "",
    prenom: "",
    email: "",
    password: ""
  });
  const [validationErrors, setValidationErrors] = useState({});
  const navigate=useNavigate();

  async function handleclickform(): Promise<void> {
    try{
    const response = await axios.post("http://127.0.0.1:8000/api/register", form);
      const token = response.data.authorisation.token;
      localStorage.setItem("token", token);
      if (response.data.status === 'success') {
          setValidationErrors({});
          Swal.fire({
              icon: "success",
              title: "Success",
              text: response.data.message,
          }).then(() => {
            login(response.data.user);
            navigate(from, { state: { from: location.pathname } });
          });
      } else {
          setValidationErrors(response.data);
          if (response.data) {
              setValidationErrors(response.data);
          } else {
              Swal.fire({
              icon: "error",
              title: "Error",
              text: response.data|| "Registration failed.",
              });
          }
      }
  } catch (error) {
      Swal.fire({
          icon: "error",
          title: "Error",
          text: "An error occurred during registration.",
      });
  }
  }

  const handleNomChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setform({ ...form, nom: e.target.value });
  };

  const handlePrenomChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setform({ ...form, prenom: e.target.value });
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setform({ ...form, email: e.target.value });
  };

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setform({ ...form, password: e.target.value });
  };



  return (
    <React.Fragment>
      <CssBaseline />
      <Container maxWidth="sm" sx={{ py: 6, marginTop: "80px", marginBottom: "80px" }}>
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
            }}
            gutterBottom
          >
            Inscription
          </Typography>
          <Box
            component="form"
            sx={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              alignItems: 'center',
            }}
            noValidate
            autoComplete="off"
          >
            <TextField
              label="Nom"
              variant="outlined"
              fullWidth
              sx={{ background: '#fff', borderRadius: 2, maxWidth: 350, mx: 'auto' }}
              value={form.nom}
              onChange={handleNomChange}
              required
            />
            <TextField
              label="Prénom"
              variant="outlined"
              fullWidth
              sx={{ background: '#fff', borderRadius: 2, maxWidth: 350, mx: 'auto' }}
              value={form.prenom}
              onChange={handlePrenomChange}
              required
            />
            <TextField
              label="Email"
              placeholder="your@exemple.com"
              variant="outlined"
              fullWidth
              sx={{ background: '#fff', borderRadius: 2, maxWidth: 350, mx: 'auto' }}
              value={form.email}
              onChange={handleEmailChange}
              required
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
                endAdornment={
                  <InputAdornment position="end">
                    <IconButton
                      aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                      onClick={handleClickShowPassword}
                      onMouseDown={handleMouseDownPassword}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                }
                label="Mot de passe"
                value={form.password}
                onChange={handlePasswordChange}
              />
            </FormControl>
            <Button
              variant="contained"
              color="primary"
              size="large"
              sx={{
                mt: 2,
                borderRadius: 3,
                fontWeight: 700,
                fontSize: 16,
                px: 5,
                boxShadow: 'none',
                textTransform: 'none',
                transition: 'all 0.2s',
                maxWidth: 350,
                mx: 'auto',
                '&:hover': { boxShadow: '0 2px 8px rgba(25,118,210,0.18)' },
              }}
              onClick={handleclickform}
              disabled={!form.nom || !form.prenom || !form.email || !form.password}
            >
              S'inscrire
            </Button>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2 }}>
              Déjà inscrit ? <Link to="/signin" style={{ color: '#1976d2' }}>Se connecter</Link>
            </Typography>
          </Box>
        </Paper>
      </Container>


    </React.Fragment>
  );
}
