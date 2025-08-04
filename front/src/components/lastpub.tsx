import * as React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Button,
  Typography,
  Box,
  Avatar,
  Divider,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  TextField,
  Snackbar,
} from '@mui/material';
import MuiAlert from '@mui/material/Alert';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import axios from 'axios';
import { useState ,useEffect} from 'react';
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
  id:number;
}
interface LastpubProps {
  annonce: AnnonceData;
  onReservationComplete?: (id: number) => void;
}
function formatDateFr(dateStr: string, heureStr: string): string {
  if (!dateStr) return '';
  const date = new Date(`${dateStr}T${heureStr || '00:00'}`);
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }) + (heureStr ? ` à ${heureStr.slice(0, 5).replace(':', 'h')}` : '');
}

export default function Lastpub({annonce,onReservationComplete}: LastpubProps) {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [notConnectedMessage, setNotConnectedMessage] = useState('');
  const [place,setplace]=useState(annonce.nbr_place);
  const [pub, setpubuser] = useState({id:'',nom:'',prenom:''});
  const [open, setOpen] = React.useState(false);
  const [reservationOpen, setReservationOpen] = React.useState(false);
  const [snackbarOpen, setSnackbarOpen] = React.useState(false);
  const labelType = annonce.status === 'conducteur' ? 'Conducteur' : 'Passager';
  const handleReservationClose = () => setReservationOpen(false);
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);

useEffect(() => {
  const savedUser = JSON.parse(localStorage.getItem("user") || "null");
  if (savedUser && savedUser.id) {
    setCurrentUserId(savedUser.id);
  }
}, []);
  useEffect(()=>{
     const TrajetId = async (id:number) => {
    try {
      const response:any = await axios.get(`http://127.0.0.1:8000/api/trajet/${id}`);
      setpubuser(response.data);
    } catch (error) {
      console.error("Erreur lors de la récupération du trajet :", error);
    }
  };
  TrajetId(annonce.id);
  },[annonce.id]);
  useEffect(() => {
  const token = localStorage.getItem('token');
  setIsLoggedIn(!!token);
}, []);

const reserver = async () => {
  const token = localStorage.getItem('token');

  if (!token) {
  setNotConnectedMessage('Veuillez vous connecter pour réserver');
  setSnackbarOpen(true);
  return;
}

  try {
    await axios.post('http://localhost:8000/api/ajres', {
      id_trajet: annonce.id
    }, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    handleReservationClose();

    if (annonce.status === 'conducteur') {
      if (place > 1) {
        setplace(place - 1);
      } else {
        setplace(0);
        if (onReservationComplete) {
          onReservationComplete(annonce.id);
        }
      }
    } else if (annonce.status === 'passager') {
      if (onReservationComplete) {
        onReservationComplete(annonce.id);
      }
    }
    setSnackbarOpen(true);
  } catch (err: any) {
    console.error("Erreur de réservation :", err.response?.data || err);
  }
};

  return (
    <>
      <Card
        sx={{
          width: '100%',
          maxWidth: 340,
          boxShadow: '0 6px 24px rgba(25,118,210,0.10)',
          borderRadius: 4,
          background: 'linear-gradient(135deg, #f5faff 80%, #e3f2fd 100%)',
          display: 'flex',
          flexDirection: 'column',
          transition: 'transform 0.2s, box-shadow 0.2s',
          '&:hover': {
            transform: 'translateY(-6px) scale(1.03)',
            boxShadow: '0 12px 32px rgba(25,118,210,0.18)',
          },
        }}
      >
        <CardContent sx={{ pb: 1 }}>
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 700,
              color: annonce.status === "conducteur" ? "primary.main" : "success.main",
              mb: 1,
              letterSpacing: 1,
              textTransform: "uppercase"
            }}
          >
            {annonce.status === "conducteur" ? "Conducteur" : "Passager"}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <DirectionsCarIcon color="primary" />
            <Typography variant="h6" component="div" sx={{ fontWeight: 700, fontSize: '1.15rem', letterSpacing: 0.5 }}>
              {annonce.depart} <span style={{ color: '#1976d2', fontWeight: 800 }}>→</span> {annonce.destination}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <AccessTimeIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
            <Typography sx={{ fontSize: '0.98rem', color: 'text.secondary' }}>
              Départ le {formatDateFr(annonce.date, annonce.heure)}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <Chip  size="small" color="success" sx={{ ml: 1, fontWeight: 500 }} label={`${place} place${place > 1 ? 's' : ''}`} />
          </Box>
        </CardContent>
        <Divider sx={{ my: 0, borderColor: '#e0e0e0' }} />
        <CardActions sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 1, py: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar sx={{ width: 40, height: 40, bgcolor: 'primary.main' }}> {pub.prenom.charAt(0)}{pub.nom.charAt(0)}</Avatar>
            <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary' }}> {pub.prenom} {pub.nom}</Typography>
          </Box>
          <Button
            size="medium"
            variant="contained"
            sx={{
              textTransform: 'none',
              borderRadius: 2,
              fontWeight: 600,
              boxShadow: 'none',
              px: 2.5,
              py: 0.7,
              background: 'linear-gradient(90deg, #1976d2 60%, #42a5f5 100%)',
              color: '#fff',
              '&:hover': {
                background: 'linear-gradient(90deg, #1565c0 60%, #1976d2 100%)',
                boxShadow: '0 2px 8px rgba(25,118,210,0.10)',
              },
            }}
            onClick={() => setOpen(true)}
          >
            Voir +
          </Button>
        </CardActions>
      </Card>

      {/* Modal d'informations */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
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
              <ListItemText primary="Date et heure" secondary={formatDateFr(annonce.date, annonce.heure)} />
            </ListItem>
            <ListItem>
              <ListItemIcon><DirectionsCarIcon color="primary" /></ListItemIcon>
              <ListItemText primary="Places disponibles" secondary={`${annonce.nbr_place} place(s)`} />
            </ListItem>
            {annonce.status === 'conducteur' && annonce.prix && (
              <ListItem>
                <ListItemIcon><MonetizationOnIcon color="primary" /></ListItemIcon>
                <ListItemText primary="Prix par passager" secondary={`${annonce.prix} dt`} />
              </ListItem>
            )}
          </List>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'space-between', p: 2 }}>
           <Button onClick={() => setOpen(false)} variant="outlined">
            Fermer
            </Button>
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

              // Ouvre le formulaire de réservation
              setOpen(false);
              setReservationOpen(true);
            }}
            variant="contained"
            color="primary"
          >
            Réserver
          </Button>

        </DialogActions>
      </Dialog>

      {/* Dialog de réservation */}
      <Dialog open={reservationOpen} onClose={handleReservationClose} PaperProps={{ sx: { borderRadius: 4, p: 2, background: 'linear-gradient(135deg, #e3f2fd 0%, #ffffff 100%)', boxShadow: '0 8px 32px rgba(25,118,210,0.18)', minWidth: { xs: 280, sm: 350 }, maxWidth: 500 } }}>
        <DialogTitle sx={{ fontWeight: 700, color: 'primary.main', letterSpacing: 1, pb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
          <InfoOutlinedIcon sx={{ color: 'primary.main', fontSize: 28 }} />
          {`Envoyer un message au ${labelType.toLowerCase()}`}
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ mb: 2, color: 'text.secondary' }}>
            Laissez un message pour réserver votre place ou poser une question.
          </Typography>
          <TextField autoFocus margin="dense" id="msg" name="msg" label="Votre message" type="text" fullWidth variant="outlined" sx={{ background: '#fff', borderRadius: 2 }} />
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'flex-end', pt: 2 }}>
          <Button onClick={handleReservationClose} color="secondary" variant="outlined" sx={{ borderRadius: 3 }}>
            Annuler
          </Button>
          <Button 
          onClick={()=>{reserver();setSnackbarOpen(true);}} 
          color="primary" variant="contained" sx={{ borderRadius: 3, ml: 1 }}>
            Envoyer
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar de confirmation */}
      <Snackbar
  open={snackbarOpen}
  autoHideDuration={3000}
  onClose={() => {
    setSnackbarOpen(false);
    setNotConnectedMessage('');
  }}
  anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
>
  <MuiAlert onClose={() => setSnackbarOpen(false)} severity={notConnectedMessage ? "warning" : "success"} elevation={6} variant="filled" sx={{ width: '100%' }}>
    {notConnectedMessage || "Reservation effectuée avec succès !"}
  </MuiAlert>
</Snackbar>
    </>
  );
}
