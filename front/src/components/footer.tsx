import { Typography, Box, Stack, IconButton } from "@mui/material";
import EmailIcon from '@mui/icons-material/Email';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';

export default function Footer() {
  const socialLinks = [
    { icon: <EmailIcon />, href: "mailto:contact@tuniride.com", color: "#1565c0", label: "Email" },
    { icon: <FacebookIcon />, href: "https://facebook.com", color: "#1877f3", label: "Facebook" },
    { icon: <InstagramIcon />, href: "https://instagram.com", color: "#e1306c", label: "Instagram" },
  ];

  return (
    <Box
      component="footer"
      sx={{
        background: "linear-gradient(135deg, #e3f2fd 0%, #f5faff 100%)",
        pt: 5,
        pb: 3,
        px: 3,
        textAlign: "center",
        mt: 35,
        borderTop: "3px solid rgba(25,118,210,0.15)",
        boxShadow: "0 -4px 15px rgba(25,118,210,0.05)",
        borderRadius: "16px 16px 0 0",

      }}
    >
      {/* Texte principal */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        justifyContent="center"
        alignItems="center"
        sx={{ mb: 2 }}
      >
        <Typography
          variant="body1"
          sx={{
            color: "primary.main",
            fontWeight: 700,
            letterSpacing: 0.8,
            textTransform: 'uppercase',
            fontSize: "0.9rem",
          }}
        >
          © {new Date().getFullYear()} TuniRide
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            fontStyle: 'italic',
            fontSize: "0.85rem",
          }}
        >
          Voyager ensemble, c'est mieux !
        </Typography>
      </Stack>

      {/* Icônes sociales */}
      <Stack
        direction="row"
        spacing={2}
        justifyContent="center"
        alignItems="center"
      >
        {socialLinks.map((item, index) => (
          <IconButton
            key={index}
            component="a"
            href={item.href}
            target="_blank"
            rel="noopener"
            sx={{
              color: 'primary.main',
              fontSize: "1.4rem",
              transition: 'all 0.3s ease',
              '&:hover': {
                color: item.color,
                transform: 'scale(1.15)',
                textShadow: `0 0 10px ${item.color}`,
              },
            }}
            aria-label={item.label}
          >
            {item.icon}
          </IconButton>
        ))}
      </Stack>
    </Box>
  );
}
