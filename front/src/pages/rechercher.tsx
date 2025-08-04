import React, { useEffect, useState } from 'react';
import Annonce from '../components/annonce';
import Formrecherche from '../components/formrecherche';
import { useRecherchecontext } from '../context/rechercheContext';
import { Box, Container, Typography, Divider } from '@mui/material';
import Fab from '@mui/material/Fab';
import { Link } from 'react-router-dom';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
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
  id: number;
}

export default function Rechercher() {
  const [annonce, setannonce] = useState<AnnonceData[]>([]);
  const { formrech, setformrech } = useRecherchecontext();
  const [annoncesFiltres, setAnnoncesFiltres] = useState<AnnonceData[]>([]);
  const [rechercheEffectuee, setRechercheEffectuee] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);


  useEffect(() => {
    setIsLoading(true);
    setError(null);

    axios
      .get('http://127.0.0.1:8000/api/affichetrajet')
      .then(function (response) {
        const trajetsDisponibles = response.data.trajets.filter(
          (trajet: AnnonceData) => trajet.nbr_place > 0
        );
        setannonce(trajetsDisponibles);
        setIsLoading(false);
      })
      .catch(function (error) {
        setError('Erreur lors du chargement des annonces. Veuillez réessayer.');
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    const resultats = annonce.filter((a: AnnonceData) => {
      const dep =
        !formrech.depart || a.depart.toLowerCase().includes(formrech.depart.toLowerCase());
      const dest =
        !formrech.arrivee || a.destination.toLowerCase().includes(formrech.arrivee.toLowerCase());
      const date = !formrech.date || a.date === formrech.date;
      return dep && dest && date;
    });
    setAnnoncesFiltres(resultats.filter((a) => a.nbr_place > 0));
    setRechercheEffectuee(true);
  }, [annonce, formrech]);

  function resetRecherche(): void {
    setRechercheEffectuee(false);
    setAnnoncesFiltres(annonce);
    setformrech({ depart: '', arrivee: '', date: '' });
  }

  const supprimerAnnonceComplete = (id: number) => {
    setannonce((prev) => prev.filter((a) => a.id !== id));
    setAnnoncesFiltres((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <>
      {/* Formulaire de recherche */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #e3f2fd 0%, #ffffff 100%)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          borderRadius: 3,
          p: { xs: 3, md: 5 },
          mt: 6,
          mb: 6,
          maxWidth: 700,
          mx: 'auto',
        }}
      >
        <Typography
          variant="h5"
          sx={{
            display: 'flex',
            alignItems: 'center',
            mb: 3,
            fontWeight: 600,
            color: 'primary.main',
          }}
        >
          <SearchIcon sx={{ mr: 1 }} />
          Trouver un trajet
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', mt: 2 }}>
          <Formrecherche />
          {rechercheEffectuee && (
            <IconButton
              color="primary"
              onClick={resetRecherche}
              sx={{ ml: 2, mb: { xs: 0.5, md: 1 } }}
            >
              <CancelOutlinedIcon />
            </IconButton>
          )}
        </Box>
      </Box>

      <Divider sx={{ maxWidth: 700, mx: 'auto', mb: 6 }} />

      {/* Résultats des annonces */}
      <Container maxWidth="md" sx={{ pb: { xs: 4, md: 8 } }}>
        {isLoading && (
          <Typography variant="body1" align="center" sx={{ py: 4 }}>
            Chargement des annonces...
          </Typography>
        )}

        {error && (
          <Typography variant="body1" color="error" align="center" sx={{ py: 4 }}>
            {error}
          </Typography>
        )}

        {!isLoading && !error && (
          <>
            {rechercheEffectuee ? (
              annoncesFiltres.length > 0 ? (
                annoncesFiltres
                  .slice()
                  .reverse()
                  .map((a: AnnonceData) => (
                    <Annonce
                      annonce={a}
                      key={a.id}
                      onReservationComplete={supprimerAnnonceComplete}
                    />
                  ))
              ) : (
                <Box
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
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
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
                      letterSpacing: 0.5,
                    }}
                  >
                    Aucune publication disponible pour le moment
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.disabled',
                      textAlign: 'center',
                    }}
                  >
                    Soyez le premier à publier une annonce et aidez la communauté à voyager !
                  </Typography>
                </Box>
              )
            ) : (
              annonce
                .filter((a) => a.nbr_place > 0)
                .map((annonceItem: AnnonceData) => (
                  <Annonce
                    annonce={annonceItem}
                    key={annonceItem.id}
                    onReservationComplete={supprimerAnnonceComplete}
                  />
                ))
            )}
          </>
        )}
      </Container>

      <div
        style={{
          position: 'fixed',
          bottom: 32,
          right: 32,
          zIndex: 1000,
        }}
      >
        <Link to="/">
          <Fab color="primary" aria-label="home">
            <HomeOutlinedIcon />
          </Fab>
        </Link>
      </div>
    </>
  );
}
