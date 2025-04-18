import React from 'react';
import { Typography, Grid, CircularProgress, Box } from '@mui/material';
import { useGetGamesQuery } from '../../services/gameApi';
import GameCard from './GameCard';

const Games = () => {
  const { data: games, isLoading } = useGetGamesQuery();

  return (
    <Box sx={{ padding: 4 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Game List
      </Typography>
      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Grid container spacing={3}>
          {games.map((game) => (
            <Grid item xs={12} sm={6} md={4} key={game.id}>
              <GameCard game={game} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default Games;