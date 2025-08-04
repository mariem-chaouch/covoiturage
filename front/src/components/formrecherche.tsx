import FormControl from '@mui/material/FormControl';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import SearchIcon from '@mui/icons-material/Search';
import { useState, ChangeEvent, FormEvent } from 'react';
import React from 'react';
import { useRecherchecontext } from '../context/rechercheContext';


interface RechercheData {
  depart: string;
  arrivee: string;
  date: string;
}
interface FormrechercheProps {
  onSearch?: () => void;
  
}

export default function Formrecherche({ onSearch}: FormrechercheProps): React.ReactElement {
  
  const {formrech,setformrech}=useRecherchecontext();

  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setformrech({ ...formrech, [name]: value });
  };

  function handlesubmit(e: FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    setformrech(formrech);
    if (onSearch) {
      onSearch(); // Tu peux l'utiliser dans la page d’accueil pour naviguer manuellement
    }
    }
    

  return (
    <>
      <form onSubmit={handlesubmit}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          alignItems="flex-end"
          sx={{ width: '100%' }}
        >
          <FormControl sx={{ flex: 1 }}>
            <Typography
              component="label"
              htmlFor="depart-input"
              sx={{
                color: 'primary.main',
                fontWeight: 600,
                fontSize: 15,
                mb: 1,
                ml: 0.5,
                letterSpacing: 0.2,
              }}
            >
              Lieu de départ
            </Typography>
            <OutlinedInput
              id="depart-input"
              placeholder="Ex: Tunis"
              sx={{
                background: '#fff',
                borderRadius: 2,
                fontWeight: 500,
                height: 48,
                boxShadow: '0 2px 8px rgba(25,118,210,0.06)',
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'primary.main',
                  borderWidth: 2,
                },
              }}
              fullWidth
              name='depart'
              onChange={handleChange}
              value={formrech.depart}
            />
          </FormControl>
          <FormControl sx={{ flex: 1 }}>
            <Typography
              component="label"
              htmlFor="arrivee-input"
              sx={{
                color: 'primary.main',
                fontWeight: 600,
                fontSize: 15,
                mb: 1,
                ml: 0.5,
                letterSpacing: 0.2,
              }}
            >
              Lieu d'arrivée
            </Typography>
            <OutlinedInput
              id="arrivee-input"
              placeholder="Ex: Sousse"
              sx={{
                background: '#fff',
                borderRadius: 2,
                fontWeight: 500,
                height: 48,
                boxShadow: '0 2px 8px rgba(25,118,210,0.06)',
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'primary.main',
                  borderWidth: 2,
                },
              }}
              fullWidth
              name='arrivee'
              onChange={handleChange}
              value={formrech.arrivee}
            />
          </FormControl>
          <FormControl sx={{ flex: 1 }}>
            <Typography
              component="label"
              htmlFor="date-input"
              sx={{
                color: 'primary.main',
                fontWeight: 600,
                fontSize: 15,
                mb: 1,
                ml: 0.5,
                letterSpacing: 0.2,
              }}
            >
              Date
            </Typography>
            <OutlinedInput
              id="date-input"
              type="date"
              sx={{
                background: '#fff',
                borderRadius: 2,
                fontWeight: 500,
                height: 48,
                boxShadow: '0 2px 8px rgba(25,118,210,0.06)',
                '& input': { padding: 1 },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'primary.main',
                  borderWidth: 2,
                },
              }}
              fullWidth
              name='date'
              onChange={handleChange}
              value={formrech.date}
            />
          </FormControl>
          <Button
            variant="contained"
            color="primary"
            sx={{
              height: 48,
              px: 4,
              borderRadius: 3,
              fontWeight: 600,
              fontSize: 16,
              boxShadow: '0 2px 8px rgba(25,118,210,0.10)',
              '&:hover': { boxShadow: '0 2px 8px rgba(25,118,210,0.18)' },
            }}
            type="submit"
          >
            <SearchIcon sx={{ mr: 1 }} />
            Rechercher
          </Button>
        </Stack>
      </form>
    </>
  );
}
