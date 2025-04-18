import React from 'react';
import { Card, CardContent, Typography, CardActionArea } from '@mui/material';
import { Link } from 'react-router-dom';

const GameCard = ({ game }) => {
  return (
    <Card sx={{ height: '100%' }}>
      <CardActionArea component={Link} to={`/games/${game.directory_name}`}>
        <CardContent>
          <Typography variant="h6" align="center" gutterBottom>
            {game.name}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default GameCard;