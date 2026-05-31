import React from 'react';
  import {Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
} from '@mui/material';

const JoinRoom = ({
  roomId,
  setRoomId,
  joinRoom,
  createMeeting,
}) => {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
    >
      <Card
        sx={{
          width: 400,
          padding: 2,
          borderRadius: 4,
          backgroundColor: '#1e293b',
          color: 'white',
        }}
      >
        <CardContent>
          <Typography
            variant="h4"
            textAlign="center"
            gutterBottom
          >
            WebRTC Call
          </Typography>

          <TextField
            fullWidth
            label="Room ID"
            variant="outlined"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            margin="normal"
            InputLabelProps={{
              style: { color: 'white' },
            }}
            sx={{
              input: { color: 'white' },
            }}
          />

          <Button
  fullWidth
  variant="contained"
  color="secondary"
  sx={{ mt: 2 }}
  onClick={createMeeting}
>
  Start Instant Meeting
</Button>

          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={joinRoom}
            sx={{
              marginTop: 2,
              borderRadius: 3,
            }}
          >
            Join Room
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default JoinRoom;