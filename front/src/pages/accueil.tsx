import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Formrecherche from '../components/formrecherche';
import Info from '../components/info';
import { Container } from '@mui/material';
import Lastpub from '../components/lastpub';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied';
import axios from 'axios';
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
 id:number
}

export default function Accueil() {
  const [annonce, setAnnonce] = useState<AnnonceData[]>([]);
  const navigate = useNavigate();
  const handleReservationComplete = (id: number) => {
  setAnnonce(prev => prev.filter(a => a.id !== id));
};

useEffect(() => {
  axios.get("http://127.0.0.1:8000/api/affichetrajet")
    .then(function (response) {
      const trajetsDisponibles = response.data.trajets.filter(
        (trajet: AnnonceData) => trajet.nbr_place > 0
      );
      setAnnonce(trajetsDisponibles);
      console.log("annonce:", trajetsDisponibles);
    })
    .catch(function (error) {
      console.log(error);
    });
}, []);

  return (
    <>
      <CssBaseline />
      <Box
        sx={{
          backgroundImage: `url('/bg.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '80vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <Box
          sx={{
            textAlign: 'center',
            color: '#fff',
            zIndex: 2,
            px: 2, 
          }}
        >
          <Typography 
            variant="h3" 
            fontWeight={700} 
            mb={2}
            sx={{
              fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' }, // Responsive font size
              lineHeight: 1.2,
              textShadow: '0 2px 4px rgba(0,0,0,0.3)',
              letterSpacing: { xs: 'normal', md: '0.5px' }
            }}
          >
            Trouvez votre trajet<br />en covoiturage
          </Typography>
          <Typography 
            variant="h6" 
            mb={4}
            sx={{
              fontSize: { xs: '1rem', md: '1.25rem' },
              lineHeight: 1.6,
              textShadow: '0 1px 2px rgba(0,0,0,0.3)',
              letterSpacing: '0.3px',
              fontWeight: 400,
              maxWidth: '700px',
              margin: '0 auto'
            }}
          >
            Recherchez un trajet, réservez une place et voyagez à moindre coût avec des conducteurs de confiance.
          </Typography>
        </Box>

        {/* Fond semi-transparent */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.35)',
            zIndex: 1,
          }}
        />

        {/* Formulaire de recherche amélioré */}
        <Box sx={{
          position: 'absolute',
          bottom: '-60px',
          width: '90%',
          maxWidth: 900,
          backgroundColor: '#fff',
          borderRadius: 4,
          boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
          p: { xs: 2, md: 4 },
          zIndex: 3,
        }}>
          <Formrecherche  onSearch={() => { navigate('/rechercher'); }} />
        </Box>
      </Box>

      <Container maxWidth="md" sx={{ py: { xs: 4, md: 8 }, marginTop: "100px", marginBottom: "10px" }}>
        <Typography
          variant="h4"
          sx={{
            color: 'primary.main',
            fontWeight: 700,
            textAlign: 'center',
            mb: 6,
            letterSpacing: '0.5px',
            fontSize: { xs: '1.75rem', md: '2.125rem' },
            position: 'relative',
            '&:after': {
              content: '""',
              display: 'block',
              width: '80px',
              height: '4px',
              backgroundColor: 'primary.main',
              margin: '16px auto 0',
              borderRadius: '2px'
            }
          }}
        >
          Dernières publications
        </Typography>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 3,
            justifyContent: 'center',
            alignItems: 'stretch'
          }}
        >
          {annonce != null && annonce.length > 0 
            ? annonce.filter(a => a.nbr_place > 0).slice(-3).reverse().map((annonceItem: AnnonceData, index: number) => (
              <Lastpub annonce={annonceItem} key={index} onReservationComplete={handleReservationComplete} />
            ))
            : <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: 180,
                  width: '100%',
                  py: 4,
                  background: 'rgba(245,245,245,0.7)',
                  borderRadius: 3,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                }}
              >
                  <SentimentDissatisfiedIcon sx={{ fontSize: 48, color: 'grey.400', mb: 1 }} />
                  <Typography
                    variant="h6"
                    sx={{
                      color: 'text.secondary',
                      fontWeight: 500,
                      mb: 1,
                      textAlign: 'center',
                      letterSpacing: 0.5
                    }}
                  >
                    Aucune publication disponible pour le moment
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.disabled',
                      textAlign: 'center'
                    }}
                  >
                    Soyez le premier à publier une annonce et aidez la communauté à voyager !
                  </Typography>
                </Box>
          }
        </Box>
      </Container>
      <Info />
    </>
  );
}