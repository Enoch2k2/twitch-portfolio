import React, { useEffect, useRef } from 'react'
import { Box, Typography, CircularProgress } from '@mui/material'
import { useGetGameQuery } from '../../services/gameApi';
import { useParams } from 'react-router-dom';

const Game = () => {
  const { directory_name } = useParams()
  const g = useRef(null)

  const { data: game, isLoading } = useGetGameQuery(directory_name);
  
  if(game && !isLoading) {
    import(`./${game.directory_name}/game`)
      .then((module) => {
        g.current = new module.default()
        g.current.start()
      })
  }

  useEffect(() => {
    return () => g.current.end()
  }, [g])

  return (
    <Box sx={{ padding: 4 }}>
      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Typography variant="h4" align="center" gutterBottom>
            { game.name }
          </Typography>
          <div style={{margin: "0 auto", height: "600px", width: "800px", border: "1px solid white"}}>
            <canvas height={600} width={800}></canvas>
          </div>
        </>
      )}
    </Box>
  )
}

export default Game