import React from 'react';

import {
  Stack,
  IconButton,
  Tooltip,
} from '@mui/material';

import MicIcon from '@mui/icons-material/Mic';
import MicOffIcon from '@mui/icons-material/MicOff';
import VideocamIcon from '@mui/icons-material/Videocam';
import VideocamOffIcon from '@mui/icons-material/VideocamOff';
import CallEndIcon from '@mui/icons-material/CallEnd';
import ScreenShareIcon from '@mui/icons-material/ScreenShare';

const Controls = ({
  micOn,
  cameraOn,
  toggleMic,
  toggleCamera,
  shareScreen,
  endCall,
}) => {

  return (
    <Stack
      direction="row"
      spacing={3}
      justifyContent="center"
      mt={4}
    >

      <Tooltip title="Toggle Microphone">
        <IconButton
          onClick={toggleMic}
          sx={{
            backgroundColor: '#1e293b',
            color: 'white',
          }}
        >
          {micOn ? <MicIcon /> : <MicOffIcon />}
        </IconButton>
      </Tooltip>

      <Tooltip title="Toggle Camera">
        <IconButton
          onClick={toggleCamera}
          sx={{
            backgroundColor: '#1e293b',
            color: 'white',
          }}
        >
          {cameraOn
            ? <VideocamIcon />
            : <VideocamOffIcon />
          }
        </IconButton>
      </Tooltip>

      <Tooltip title="Share Screen">
        <IconButton
          onClick={shareScreen}
          sx={{
            backgroundColor: '#1e293b',
            color: 'white',
          }}
        >
          <ScreenShareIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="End Call">
        <IconButton
          onClick={endCall}
          sx={{
            backgroundColor: '#dc2626',
            color: 'white',
          }}
        >
          <CallEndIcon />
        </IconButton>
      </Tooltip>

    </Stack>
  );
};

export default Controls;