import * as React from 'react';
import {
  Typography,
  Box,
  Avatar,
  Chip,
  Divider,
  Stack,
  Button,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid
} from '@mui/material';
import HailIcon from '@mui/icons-material/Hail';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import EuroIcon from '@mui/icons-material/Euro';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import PersonIcon from '@mui/icons-material/Person';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import { useState,useEffect } from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import axios from 'axios';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';
dayjs.locale('fr');
interface AnnonceData {
  status: 'conducteur' | 'passager';
  depart: string;
  destination: string;
  date: string;
  heure: string;
  nbr_place: number;
  prix?: number;
  message?: string;
  tel: string;
  id:number;
}

interface AnnonceProps {
  annonce: AnnonceData;
  onReservationComplete?: (id: number) => void;
}

export default function Annonce({ annonce,onReservationComplete}: AnnonceProps) {
  const [notConnectedMessage, setNotConnectedMessage] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [place,setplace]=useState(annonce.nbr_place);
  const [infoOpen, setInfoOpen] = useState(false);
  const [pub, setpubuser] = useState({id:'',nom:'',prenom:''});
  const labelType: string = annonce.status === 'conducteur' ? 'Conducteur' : 'Passager';
  const colorType: 'primary' | 'success' = annonce.status === 'conducteur' ? 'primary' : 'success';
  const [open, setOpen] = React.useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);

useEffect(() => {
  const savedUser = JSON.parse(localStorage.getItem("user") || "null");
  if (savedUser && savedUser.id) {
    setCurrentUserId(savedUser.id);
  }
}, []);
  useEffect(() => {
  const token = localStorage.getItem('token');
  setIsLoggedIn(!!token);
}, []);
const formatDate = (): string => {
  if (!annonce.date) return 'Date non spécifiée';

  const hasHeure = annonce.heure && annonce.heure.trim() !== '';
  const dateTimeString = hasHeure
    ? `${annonce.date}T${annonce.heure}`
    : annonce.date;

  const parsed = dayjs(dateTimeString);

  if (!parsed.isValid()) return 'Date invalide';

  return hasHeure
    ? parsed.format('dddd D MMMM [à] HH:mm') 
    : parsed.format('dddd D MMMM');          
};
 
  const handleClose = () => setOpen(false);

  const handleInfoOpen = () => setInfoOpen(true);
  const handleInfoClose = () => setInfoOpen(false);
  useEffect(()=>{
     const TrajetId = async (id:number) => {
    try {
      const response:any = await axios.get(`http://127.0.0.1:8000/api/trajet/${id}`,{ withCredentials: true });
      setpubuser(response.data);
    } catch (error) {
      console.error("Erreur lors de la récupération du trajet :", error);
    }
  };
  TrajetId(annonce.id);
  },[annonce.id]);
const reserver = async () => {
  try {
    const token = localStorage.getItem('token');

    await axios.post('http://localhost:8000/api/ajres', {
      id_trajet: annonce.id
    }, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (annonce.status === 'conducteur' && place > 0) {
    const nouvellesPlaces = place - 1;
      setplace(nouvellesPlaces);
      if (nouvellesPlaces === 0 && onReservationComplete) {
        onReservationComplete(annonce.id);
      }
    }
    else if (annonce.status === 'passager') {

      if (onReservationComplete) {
        onReservationComplete(annonce.id);
      }
    }

  } catch (err: any) {
    console.error("Erreur de réservation :", err.response?.data || err);
  }
};

  return (
    <Box
      sx={{
        maxWidth: 900,
        backgroundColor: '#fff',
        borderRadius: 4,
        boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
        p: { xs: 2, md: 3 },
        mx: 'auto',
        mb: 4,
        border: '1px solid #eee',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.12)'
        }
      }}
    >
      <Grid container spacing={{ xs: 2, md: 3 }}>
        {/* Partie gauche : Avatar & type */}
        <Grid size={{xs:12,md:2}}  sx={{ textAlign: 'center' }}>
          <Avatar
            sx={{ bgcolor: `${colorType}.main`, width: 64, height: 64, mx: 'auto', mb: 1 }}
          >
            {labelType === 'Conducteur' ? (
              <DirectionsCarIcon fontSize="large" />
            ) : (
              <HailIcon fontSize="large" />
            )}
          </Avatar>
          <Chip label={labelType} color={colorType} variant="filled" size="small" sx={{ fontWeight: 600 }} />
        </Grid>

        {/* Partie droite : Contenu */}
        <Grid size={{xs:12, md:10}} >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, display: 'flex', alignItems: 'center' }}>
              {annonce.depart}
              <ArrowForwardIcon sx={{ mx: { xs: 1, md: 2 }, color: 'text.secondary' }} />
              {annonce.destination}
            </Typography>
            {annonce.status === 'conducteur' && annonce.prix && (
              <Chip  label={`${annonce.prix} dt`} color="success" sx={{ fontWeight: 600, fontSize: '1.5rem' }} />
            )}
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 1, sm: 2 }} mt={1.5}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <AccessTimeIcon sx={{ color: 'text.secondary', mr: 1, fontSize: 20 }} />
              <Typography variant="body2">{formatDate()}</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <DirectionsCarIcon sx={{ color: 'text.secondary', mr: 1, fontSize: 20 }} />
              <Typography variant="body2">{place} place(s) disponible(s)</Typography>
            </Box>
          </Stack>

          <Divider sx={{ mt: 2 }} />

          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 1 }}>
            <Button
              variant="text"
              color="primary"
              sx={{ textTransform: 'none', fontWeight: 600 }}
              onClick={handleInfoOpen}
            >
              Voir +
            </Button>
            {currentUserId !== parseInt(pub.id) &&
            <Button
  onClick={() => {
    if (!isLoggedIn) {
      setNotConnectedMessage('Veuillez vous connecter pour réserver');
      setSnackbarOpen(true);
      return;
    }

    if (currentUserId === parseInt(pub.id)) {
      setNotConnectedMessage('Vous ne pouvez pas réserver votre propre trajet');
      setSnackbarOpen(true);
      return;
    }

    setOpen(true); // ouvrir la boîte de dialogue pour le message
  }}
  variant="contained"
  color="primary"
>
  Réserver
</Button>
}

          </Stack>
        </Grid>
      </Grid>

      {/* Modal d'informations */}
      <Dialog open={infoOpen} onClose={handleInfoClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 700, display: 'flex', alignItems: 'center' }}>
          <InfoOutlinedIcon sx={{ mr: 1, color: 'primary.main' }} />
          Détails de l'annonce
        </DialogTitle>
        <DialogContent dividers>
          <List>
            <ListItem>
              <ListItemIcon><LocationOnIcon color="primary" /></ListItemIcon>
              <ListItemText primary="Départ" secondary={annonce.depart} />
            </ListItem>
            <ListItem>
              <ListItemIcon><LocationOnIcon color="primary" /></ListItemIcon>
              <ListItemText primary="Destination" secondary={annonce.destination} />
            </ListItem>
            <ListItem>
              <ListItemIcon><AccessTimeIcon color="primary" /></ListItemIcon>
              <ListItemText primary="Date et heure" secondary={formatDate()} />
            </ListItem>
            <ListItem>
              <ListItemIcon><DirectionsCarIcon color="primary" /></ListItemIcon>
              <ListItemText primary="Places disponibles" secondary={`${place} place(s)`} />
            </ListItem>
            {annonce.status==="conducteur"&&
            (<ListItem>
              <ListItemIcon><EuroIcon color="primary" /></ListItemIcon>
              <ListItemText primary="prix par passager" secondary={`${annonce.prix} dt`} />
            </ListItem>)
           
            }
            <ListItem>
              <ListItemIcon><LocalPhoneIcon color="primary" /></ListItemIcon>
              <ListItemText primary="Contact" secondary={annonce.tel} />
            </ListItem>
            <ListItem>
              <ListItemIcon><PersonIcon color="primary" /></ListItemIcon>
              <ListItemText primary={labelType} secondary={`${pub.nom} ${pub.prenom}`} />
            </ListItem>
            {annonce.message && (
               <ListItem>
                <ListItemText 
                  primary="Message" 
                  secondary={`"${annonce.message}"`} 
                  secondaryTypographyProps={{ style: { fontStyle: 'italic', color: '#555' } }}
                />
              </ListItem>
            )}
          </List>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleInfoClose} color="primary" variant="contained">
            Fermer
          </Button>
        </DialogActions>
      </Dialog>

      {/* Dialog de réservation */}
      <Dialog open={open} onClose={handleClose} PaperProps={{ sx: { borderRadius: 4, p: 2, background: 'linear-gradient(135deg, #e3f2fd 0%, #ffffff 100%)', boxShadow: '0 8px 32px rgba(25,118,210,0.18)', minWidth: { xs: 280, sm: 350 }, maxWidth: 500 } }}>
        <DialogTitle sx={{ fontWeight: 700, color: 'primary.main', letterSpacing: 1, pb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
          <InfoOutlinedIcon sx={{ color: 'primary.main', fontSize: 28 }} />
          {`Envoyer un message au ${labelType}`}
        </DialogTitle>
        <DialogContent sx={{ fontSize: 16, color: 'text.secondary', py: 2 }}>
          <Typography sx={{ mb: 2 }}>
            {`Laissez un message pour le ${labelType} afin de réserver votre place ou poser une question.`}
          </Typography>
          <TextField autoFocus margin="dense" id="msg" name="msg" label="Votre message" type="text" fullWidth variant="outlined" sx={{ background: '#fff', borderRadius: 2 }} />
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'flex-end', pt: 2 }}>
          <Button onClick={handleClose} color="secondary" variant="outlined" sx={{ borderRadius: 3 }}>
            Annuler
          </Button>
          <Button
            onClick={() => {
              reserver();
              setOpen(false);
              setNotConnectedMessage(""); 
              setSnackbarOpen(true);
            }}
            color="primary"
            variant="contained"
            sx={{ borderRadius: 3, ml: 1 }}
          >
            Envoyer
          </Button>
        </DialogActions>
      </Dialog>
      <Snackbar open={snackbarOpen} autoHideDuration={5000} onClose={() => setSnackbarOpen(false)} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
  <MuiAlert onClose={() => setSnackbarOpen(false)} severity={notConnectedMessage ? "warning" : "success"} elevation={6} variant="filled" sx={{ width: '100%' }}>
    {notConnectedMessage || "Réservation effectuée avec succès !"}
  </MuiAlert>
</Snackbar>
      {isLoggedIn && currentUserId === parseInt(pub.id) && (
  <Typography variant="body2" color="error" sx={{ mt: 1 }}>
    Vous ne pouvez pas réserver votre propre trajet.
  </Typography>
)}
    </Box>
  );
}
