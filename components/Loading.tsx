'use client';
import { Box, CircularProgress, Typography, Fade } from '@mui/material';

export default function Loading() {
  return (
    <Fade in={true}>
      <Box sx={{ 
        display: 'flex', 
        flexDirection: 'column',
        justifyContent: 'center', 
        alignItems: 'center', 
        py: 12,
        gap: 3,
      }}>
        <CircularProgress 
          size={48}
          sx={{ 
            color: '#6366f1',
            '& .MuiCircularProgress-circle': {
              strokeLinecap: 'round',
            }
          }} 
        />
        <Typography variant="body2" color="text.secondary" fontWeight={500}>
          Loading notifications...
        </Typography>
      </Box>
    </Fade>
  );
}