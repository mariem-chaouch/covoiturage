import * as React from 'react';
import { Box, Typography, Container, Card, CardContent } from '@mui/material';
import RoomIcon from '@mui/icons-material/Room';
import EuroIcon from '@mui/icons-material/Euro';
import GroupIcon from '@mui/icons-material/Group';

interface Feature {
  icon: React.ReactElement;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <RoomIcon sx={{ fontSize: 44, color: 'primary.main' }} />,
    title: 'Simple',
    description: 'Choisissez votre trajet et réservez en quelques clics',
  },
  {
    icon: <EuroIcon sx={{ fontSize: 44, color: 'primary.main' }} />,
    title: 'Économique',
    description: 'Voyagez à moindre frais en partageant les coûts',
  },
  {
    icon: <GroupIcon sx={{ fontSize: 44, color: 'primary.main' }} />,
    title: 'Convivial',
    description: "Partagez un voyage agréable avec d'autres passagers",
  },
];

export default function Info() {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, md: 8 }, marginTop: "60px" }}>
      <Typography
        variant="h4"
        sx={{
          color: 'primary.main',
          fontWeight: 700,
          textAlign: 'center',
          mb: { xs: 4, md: 6 },
          letterSpacing: 1,
          marginBottom: "40px"
        }}
      >
        Pourquoi choisir TuniRide?
      </Typography>
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 4,
          justifyContent: 'center',
          alignItems: 'stretch',
        }}
      >
        {features.map((feature: Feature, index: number) => (
          <Card
            key={index}
            elevation={4}
            sx={{
              flex: 1,
              minWidth: 220,
              maxWidth: 320,
              borderRadius: 5,
              textAlign: 'center',
              transition: 'transform 0.2s, box-shadow 0.2s',
              background: 'linear-gradient(120deg, #f5faff 80%, #e3f2fd 100%)',
              boxShadow: '0 4px 24px rgba(25,118,210,0.10)',
              mx: { xs: 'auto', sm: 0 },
              '&:hover': {
                transform: 'translateY(-8px) scale(1.04)',
                boxShadow: '0 12px 36px rgba(25,118,210,0.18)',
              },
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <CardContent>
              <Box
                sx={{
                  mb: 2,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Box
                  sx={{
                    width: 70,
                    height: 70,
                    borderRadius: '50%',
                    background: '#e3f2fd',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 8px rgba(25,118,210,0.10)',
                    mb: 1,
                  }}
                >
                  {feature.icon}
                </Box>
              </Box>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  color: 'primary.main',
                  mb: 1,
                  letterSpacing: 0.5,
                }}
              >
                {feature.title}
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontSize: 16 }}
              >
                {feature.description}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>
  );
}
