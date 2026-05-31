import React from 'react';
import { Box, Typography } from '@mui/material';

const VideoPlayer = ({ videoRef, label, muted }) => {
  return (
    <Box
      sx={{
        width: '100%',
        position: 'relative',
        borderRadius: 4,
        overflow: 'hidden',
        backgroundColor: '#000',
        boxShadow: 4,
      }}
    >
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted={muted}
        style={{
          width: '100%',
          height: '400px',
          objectFit: 'cover',
        }}
      />

      <Typography
        variant="subtitle1"
        sx={{
          position: 'absolute',
          bottom: 10,
          left: 10,
          color: 'white',
          backgroundColor: 'rgba(0,0,0,0.5)',
          padding: '4px 10px',
          borderRadius: 2,
        }}
      >
        {label}
      </Typography>
    </Box>
  );
};

export default VideoPlayer;