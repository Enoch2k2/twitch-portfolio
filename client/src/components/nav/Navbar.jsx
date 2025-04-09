import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <AppBar position="static" sx={{ backgroundColor: 'transparent', boxShadow: 'none' }}>
      <Toolbar>
      <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            flexGrow: 1,
            textDecoration: 'none', // Removes underline
            color: 'inherit', // Inherits color from theme
          }}
        >
          Twitch Portfolio
        </Typography>
        <Button
          component={Link}
          to="/signup"
          sx={{ color: 'cyan' }}
        >
          Sign Up
        </Button>
        <Button
          component={Link}
          to="/login"
          sx={{ color: 'cyan' }}
        >
          Login
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;