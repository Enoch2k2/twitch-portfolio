import React, { useEffect } from 'react';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { Fade, Slide } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Landing = () => {
  const { loggedIn, currentUser } = useSelector(state => state.user)
  const navigate = useNavigate()

  useEffect(() => {
    if(loggedIn) {
      navigate(`/profile/${currentUser.username}`)
    }
  }, [])

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '80vh',
        backgroundColor: 'background.default',
        color: 'text.primary',
        textAlign: 'center',
        padding: 2,
      }}
    >
      <Fade in={true} timeout={5000}>
        <Typography variant="h2" gutterBottom>
            Welcome to Thundosa's Twitch Portfolio
        </Typography>
      </Fade>
      <Slide direction="right" in={true} timeout={1000} mountOnEnter unmountOnExit>
        <Typography variant="h5">
          This application showcases a portfolio of all the Twitch applications we have created.
        </Typography>
      </Slide>
      <Slide direction="right" in={true} timeout={3000} mountOnEnter unmountOnExit>
        <Typography variant="body1" sx={{ marginTop: 2 }}>
          Explore our projects, learn about their features.
        </Typography>
      </Slide>
    </Box>
  );
};

export default Landing;