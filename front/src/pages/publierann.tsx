import React, { useState, ChangeEvent, FormEvent } from 'react';
import {
  CssBaseline,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  RadioGroup,
  FormControlLabel,
  Radio,
  Grid,
} from '@mui/material';
import Fab from '@mui/material/Fab';
import dayjs from 'dayjs';
import { DemoContainer, DemoItem } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { MobileTimePicker } from '@mui/x-date-pickers/MobileTimePicker';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import { Link, useNavigate } from 'react-router-dom';
import {  useEffect } from 'react';
import { useFormContext } from '../context/publiercontext';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import axios from 'axios';
interface FormData {
  status: 'conducteur' | 'passager';
  depart: string;
  destination: string;
  date: string;
  heure: string;
  nbr_place: string;
  prix?: string;
  tel: string;
  message?: string;
}

interface AnnonceData {
  status: 'conducteur' | 'passager';
  depart: string;
  destination: string;
  date: string;
  heure: string;
  nbr_place: number;
  prix?: number;
  tel: string;
  message?: string;

}

const initialFormData: FormData = {
  status: 'conducteur',
  depart: '',
  destination: '',
  date: '',
  heure: '',
  nbr_place: '',
  prix: '',
  tel: '',
  message: '',
  
};

export default function Publier() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const [openAlert, setOpenAlert] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showAlert, setShowAlert] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const { annonce, setannonce } = useFormContext();
  const Alert = React.forwardRef(function Alert(props: any, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});
  const [formData, setFormData] = useState<FormData>({
    status: 'conducteur',
    depart: '',
    destination: '',
    date: '',
    heure: '',
    nbr_place: '',
    prix: '',
    tel: '',
    message: '',
  });

  const isConducteur: boolean = formData.status === 'conducteur';

  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const now = new Date();
    const formDate = new Date(`${formData.date}T${formData.heure}`);
    if (formDate < now) {
      setError("La date et l'heure doivent être dans le futur.");
      return;
    }

    if (parseInt(formData.nbr_place) <= 0) {
      setError("Le nombre de places doit être supérieur à 0.");
      return;
    }

    if (isConducteur && (!formData.prix || parseInt(formData.prix) < 0)) {
      setError("Le prix par place doit être un nombre positif.");
      return;
    }

    const telRegex = /^[0-9]{8}$/;
    if (!telRegex.test(formData.tel)) {
      setError("Le numéro de téléphone doit contenir 8 chiffres.");
      return;
    }
    if (!token) {
        setOpenAlert(true);
        return;
      }
    setError('');
    setIsLoading(true);

    const newRequest: AnnonceData = {
      status: formData.status,
      depart: formData.depart,
      destination: formData.destination,
      date: formData.date,
      heure: formData.heure,
      nbr_place: parseInt(formData.nbr_place),
      prix: formData.prix ? parseInt(formData.prix) : undefined,
      tel: formData.tel,
      message: formData.message || undefined,
    };


  axios.post('http://localhost:8000/api/ajtrajet', newRequest,{
    withCredentials: true,
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
.then(function (response) {
  console.log(response.data);

      const newAnnonce = [...annonce, newRequest];
      setannonce(newAnnonce);
      localStorage.setItem("annonce", JSON.stringify(newAnnonce));
      setFormData(initialFormData);
      setShowAlert(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });

      setTimeout(() => {
        navigate('/rechercher');
      }, 1200);
  })
.catch(err => {
  console.error("Erreur :", err.response?.data);
})
    .finally(() => {
      setIsLoading(false);
    });
  }
  return (
    <>
      <CssBaseline />
      <Container maxWidth="sm" sx={{ py: 6, marginBottom: '100px' }}>
        {error && (
          <Alert
            severity="error"
            sx={{
              mb: 3,
              fontWeight: 600,
              textAlign: 'center',
              borderRadius: 2,
              boxShadow: '0 2px 8px rgba(211,47,47,0.08)',
            }}
          >
            {error}
          </Alert>
        )}
        {showAlert && (
          <Alert
            severity="success"
            sx={{
              mb: 3,
              fontWeight: 600,
              textAlign: 'center',
              borderRadius: 2,
              boxShadow: '0 2px 8px rgba(56,142,60,0.08)',
            }}
          >
            Annonce publiée avec succès !
          </Alert>
        )}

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
              textAlign: 'center',
            }}
            gutterBottom
          >
            Publier une annonce
          </Typography>

          <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            <RadioGroup
              row
              name="status"
              value={formData.status}
              onChange={handleChange}
              sx={{ mb: 3, justifyContent: 'center' }}
            >
              <FormControlLabel
                value="conducteur"
                control={<Radio sx={{ color: 'primary.main' }} />}
                label={<Typography fontWeight={600}>Conducteur</Typography>}
              />
              <FormControlLabel
                value="passager"
                control={<Radio sx={{ color: 'primary.main' }} />}
                label={<Typography fontWeight={600}>Passager</Typography>}
              />
            </RadioGroup>

            <Grid container spacing={2} direction="column" px={"50px"}>
              <Grid size={12} sx={{ width: '100%' }}>
                <TextField 
                  fullWidth 
                  label="Lieu de départ" 
                  name="depart" 
                  required 
                  value={formData.depart} 
                  onChange={handleChange} 
                />
              </Grid>
              <Grid  size={12} sx={{ width: '100%' }}>
                <TextField 
                  fullWidth 
                  label="Destination" 
                  name="destination" 
                  required 
                  value={formData.destination} 
                  onChange={handleChange} 
                />
              </Grid>
              <Grid container spacing={1} sx={{ width: '100%' }}>
                <Grid size={5}>  
                  <TextField
                    fullWidth
                    label="Date"
                    name="date"
                    type="date"
                    required
                    InputLabelProps={{ shrink: true }}
                    value={formData.date}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid size={7} >  
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DemoContainer components={['MobileTimePicker']} sx={{paddingTop:"0px"}} >
                      <DemoItem >
                        <MobileTimePicker
                        value={formData.heure ? dayjs(formData.heure, 'HH:mm') :null}
                        onChange={(newValue) => {
                          setFormData((prev) => ({
                            ...prev,
                            heure: newValue ? newValue.format('HH:mm') : '',
                          }));
                        }}
                        sx={{ width: '90%' }} 
                        slotProps={{
                          textField: {
                            variant: 'outlined',
                            fullWidth:true,

                          },
                        }}

                      />
                      </DemoItem>
                     </DemoContainer> 
                  </LocalizationProvider>
                </Grid>
              </Grid>
              <Grid container spacing={2} sx={{ width: '100%' }}>
                <Grid size={12}>
                  <TextField
                    label={isConducteur ? "Nombre de places disponibles" : "Nombre de places souhaitées"}
                    name="nbr_place"
                    type="number"
                    required
                    value={formData.nbr_place}
                    onChange={handleChange}
                    fullWidth
                  />
                </Grid>

                {isConducteur && (
                  <Grid size={12}>
                    <TextField
                      label="Prix par place"
                      name="prix"
                      type="number"
                      required
                      value={formData.prix}
                      onChange={handleChange}
                      fullWidth
                    />
                  </Grid>
                )}
              </Grid>
              <Grid size={12} sx={{ width: '100%' }}>
                <TextField 
                  fullWidth 
                  label="Téléphone" 
                  name="tel" 
                  type="tel" 
                  required 
                  value={formData.tel} 
                  onChange={handleChange} 
                />
              </Grid>
              <Grid size={12} sx={{ width: '100%' }}>
                <TextField 
                  fullWidth 
                  label="Message (facultatif)" 
                  name="message" 
                  multiline 
                  rows={3} 
                  value={formData.message} 
                  onChange={handleChange} 
                />
              </Grid>
              <Grid sx={{ width: '50%', mx: "auto" }}>
                <Button 
                  variant="contained" 
                  fullWidth 
                  sx={{ py: 1.5, borderRadius: 3, fontWeight: 700 }} 
                  type='submit'
                  disabled={isLoading}
                >
                  {isLoading ? "Publication..." : "Publier"}
                </Button>
              </Grid>
            </Grid>
          </form>
        </Paper>
      </Container>
      <div style={{
        position: 'fixed',
        bottom: 32,
        right: 32,
        zIndex: 1000
      }}>
        <Link to="/">
          <Fab color="primary" aria-label="home">
            <HomeOutlinedIcon />
          </Fab>
        </Link>
      </div>
      <Snackbar
        open={openAlert}
        autoHideDuration={3000}
        onClose={() => setOpenAlert(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={() => setOpenAlert(false)} severity="warning" sx={{ width: '100%' }}>
          Veuillez vous connecter pour publier une annonce.
        </Alert>
      </Snackbar>
    </>
  );
}
