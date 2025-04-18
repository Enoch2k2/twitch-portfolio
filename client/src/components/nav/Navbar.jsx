import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../../slices/userSlice';

const Navbar = () => {
  const { loggedIn, currentUser } = useSelector(state => state.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await fetch('/api/logout', { method: "DELETE" })
    dispatch(logoutUser())
    navigate("/login")
  }

  const links = loggedIn ? <>
  <Button
      component={Link}
      to="/games"
      sx={{ color: 'cyan' }}
    >
      Games
    </Button>
    <Button
      component={Link}
      to={`/profile/${currentUser.username}`}
      sx={{ color: 'cyan' }}
    >
      { currentUser.username }
    </Button>
    <Button
      onClick={handleLogout}
      sx={{ color: 'cyan' }}
    >
      Logout
    </Button>
  </> : <>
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
  </>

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
        { links }
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;