import * as React from 'react';
import {
  Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, IconButton, Typography, Button, Stack, DialogTitle, Dialog,
  DialogContent, DialogActions, TextField, Snackbar
} from '@mui/material';
import MuiAlert from '@mui/material/Alert';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { Link } from 'react-router-dom';
import Fab from '@mui/material/Fab';
import { useEffect, useState } from 'react';
import axios from 'axios';

interface User {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  password?: string;
  role?: string;
}
interface UserFormData {
  nom: string;
  prenom: string;
  email: string;
  password: string;
}

export default function UserTable() {
  const [open, setOpen] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [newUser, setNewUser] = useState<UserFormData>({ nom: '', prenom: '', email: '', password: '' });
  const [validationErrors, setValidationErrors] = useState<Partial<Record<keyof UserFormData, string>>>({});
  const [deleteSnackbar, setDeleteSnackbar] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/afficheuser")
      .then(response => {
        const data = response.data.users;
        setUsers(data);
      })
      .catch(error => {
        console.log(error);
      });

  }, []);

const handleEdit = (id: number) => {
  const userToEdit = users.find(user => user.id === id);
  if (userToEdit) {
    setSelectedUser(userToEdit);
    setNewUser({
      nom: userToEdit.nom,
      prenom: userToEdit.prenom,
      email: userToEdit.email,
      password: ''
    });
    setIsEditMode(true);
    setOpen(true);
  }
};
  const token = localStorage.getItem('token');

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/users/${id}`,{
    headers: {
      Authorization: `Bearer ${token}`
    }});
      setUsers(users.filter(user => user.id !== id));
      setDeleteSnackbar(true);
    } catch (error) {
      console.error("Erreur lors de la suppression :", error);
    }
  };

  const handleAdd = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setNewUser({ nom: '', prenom: '', email: '', password: '' });
    setValidationErrors({});
  };

  const handleFormSubmit = async () => {
  try {
    if (isEditMode && selectedUser) {
      const response = await axios.put(
        `http://127.0.0.1:8000/api/users/${selectedUser.id}`,
        newUser,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.data.status === 'success') {
        const updatedUser = response.data.user;
        setUsers(users.map(u => (u.id === updatedUser.id ? updatedUser : u)));
        setSnackbarOpen(true);
      }
    } else {
      const response = await axios.post("http://127.0.0.1:8000/api/register", newUser);

      if (response.data.status === 'success') {
        setUsers([...users, response.data.user]);
        setSnackbarOpen(true);
      } else {
        setValidationErrors(response.data.errors || {});
        return;
      }
    }

    // Reset
    setNewUser({ nom: '', prenom: '', email: '', password: '' });
    setOpen(false);
    setValidationErrors({});
    setSelectedUser(null);
    setIsEditMode(false);
  } catch (error: any) {
    if (error.response && error.response.data && error.response.data.errors) {
      setValidationErrors(error.response.data.errors);
    } else {
      console.error(error);
    }
  }
};


  return (
    <>
      <Box sx={{ maxWidth: 1000, mx: 'auto', mt: 6, px: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
          <Typography variant="h5" fontWeight={600} color="primary">
            Liste des utilisateurs
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddCircleIcon />}
            sx={{ borderRadius: 3, textTransform: 'none', fontWeight: 600 }}
            onClick={handleAdd}
          >
            Ajouter
          </Button>
        </Stack>
        <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 3 }}>
          <Table>
            <TableHead sx={{ backgroundColor: '#e3f2fd' }}>
              <TableRow>
                <TableCell><strong>ID</strong></TableCell>
                <TableCell><strong>Prénom</strong></TableCell>
                <TableCell><strong>Nom</strong></TableCell>
                <TableCell><strong>Email</strong></TableCell>
                <TableCell><strong>Rôle</strong></TableCell>
                <TableCell align="center"><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map(user => (
                <TableRow  key={user.id} hover>
                  <TableCell>{user.id}</TableCell>
                  <TableCell>{user.prenom}</TableCell>
                  <TableCell>{user.nom}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.role || "user"}</TableCell>
                  
                  <TableCell align="center">
                    <IconButton color="primary" onClick={() => handleEdit(user.id)}>
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(user.id)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {users.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    Aucun utilisateur trouvé.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      <div style={{ position: 'fixed', bottom: 32, right: 32, zIndex: 1000 }}>
        <Link to="/">
          <Fab color="primary" aria-label="home">
            <HomeOutlinedIcon />
          </Fab>
        </Link>
      </div>

      <Dialog open={open} onClose={handleClose} PaperProps={{ sx: { borderRadius: 4, p: 2, background: 'linear-gradient(135deg, #e3f2fd 0%, #ffffff 100%)', boxShadow: '0 8px 32px rgba(25,118,210,0.18)', minWidth: { xs: 280, sm: 350 }, maxWidth: 500 } }}>
        <DialogTitle sx={{ fontWeight: 700, color: 'primary.main', letterSpacing: 1, pb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
          <InfoOutlinedIcon sx={{ color: 'primary.main', fontSize: 28 }} /> {isEditMode ? 'Modifier un utilisateur' : 'Ajouter un utilisateur'}
        </DialogTitle>
        <DialogContent sx={{ fontSize: 16, color: 'text.secondary', py: 2 }}>
          <TextField
            autoFocus
            margin="dense"
            label="Prénom"
            fullWidth
            variant="outlined"
            value={newUser.prenom}
            onChange={(e) => setNewUser({ ...newUser, prenom: e.target.value })}
            error={!!validationErrors.prenom}
            helperText={validationErrors.prenom}
            sx={{ mb: 2, background: '#fff', borderRadius: 2 }}
          />
          <TextField
            margin="dense"
            label="Nom"
            fullWidth
            variant="outlined"
            value={newUser.nom}
            onChange={(e) => setNewUser({ ...newUser, nom: e.target.value })}
            error={!!validationErrors.nom}
            helperText={validationErrors.nom}
            sx={{ mb: 2, background: '#fff', borderRadius: 2 }}
          />
          <TextField
            margin="dense"
            label="Email"
            fullWidth
            variant="outlined"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            error={!!validationErrors.email}
            helperText={validationErrors.email}
            sx={{ mb: 2, background: '#fff', borderRadius: 2 }}
          />
          <TextField
            margin="dense"
            label="Mot de passe"
            type="password"
            fullWidth
            variant="outlined"
            value={newUser.password}
            onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
            error={!!validationErrors.password}
            helperText={validationErrors.password}
            sx={{ background: '#fff', borderRadius: 2 }}
          />
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'flex-end', pt: 2 }}>
          <Button onClick={handleClose} color="secondary" variant="outlined" sx={{ borderRadius: 3 }}>
            Annuler
          </Button>
          <Button onClick={handleFormSubmit} color="primary" variant="contained" sx={{ borderRadius: 3, ml: 1 }}>
            Enregistrer
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <MuiAlert onClose={() => setSnackbarOpen(false)} severity="success" elevation={6} variant="filled" sx={{ width: '100%' }}>
          {isEditMode ? 'Utilisateur modifié avec succès !' : 'Utilisateur ajouté avec succès !'}
        </MuiAlert>
      </Snackbar>
      <Snackbar
        open={deleteSnackbar}
        autoHideDuration={3000}
        onClose={() => setDeleteSnackbar(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <MuiAlert onClose={() => setDeleteSnackbar(false)} severity="info" elevation={6} variant="filled" sx={{ width: '100%' }}>
          Utilisateur supprimé avec succès !
        </MuiAlert>
      </Snackbar>
    </>
  );
}