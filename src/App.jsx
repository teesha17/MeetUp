import React, {
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  Box,
  Container,
  Grid,
  Typography,
} from '@mui/material';

import axios from 'axios';

import VideoPlayer from './components/VideoPlayer';
import Controls from './components/Controls';
import JoinRoom from './components/JoinRoom';

const servers = {
  iceServers: [
    {
      urls: 'stun:stun.l.google.com:19302',
    },
  ],
};



function App() {

  const localVideoRef = useRef();
  const remoteVideoRef = useRef();

  const peerConnection = useRef(null);
  const socketRef = useRef(null);

  const [localStream, setLocalStream] = useState(null);
  const [roomId, setRoomId] = useState('');
  const [joined, setJoined] = useState(false);

  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);

  useEffect(() => {
    startMedia();
  }, []);
  const startMedia = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      setLocalStream(stream);

      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }

    } catch (err) {
      console.error(err);
    }
  };
  const createPeerConnection = () => {

    const peer = new RTCPeerConnection(servers);

    localStream.getTracks().forEach(track => {
      peer.addTrack(track, localStream);
    });

    peer.ontrack = (event) => {
      remoteVideoRef.current.srcObject = event.streams[0];
    };

    peer.onicecandidate = (event) => {
      if (event.candidate) {

        socketRef.current.send(
          JSON.stringify({
            type: 'candidate',
            roomId,
            sender: socketRef.current.userId,
            data: event.candidate,
          })
        );
      }
    };

    return peer;
  };

  const createMeeting = async () => {

    try {

      const response = await axios.post(
        'http://localhost:8080/room/create'
      );

      const generatedRoomId =
        response.data.roomId;

      setRoomId(generatedRoomId);

      navigator.clipboard.writeText(
        generatedRoomId
      );

      alert(
        `Meeting Created!\nRoom ID copied:\n${generatedRoomId}`
      );

    } catch (err) {
      console.error(err);
    }
  };

  const joinRoom = async () => {

  try {

    // CHECK IF ROOM EXISTS
    const roomResponse = await axios.get(
      `http://localhost:8080/room/exists/${roomId}`
    );

    if (!roomResponse.data.exists) {

      alert('Invalid Room ID');

      return;
    }

    socketRef.current = new WebSocket(
      'ws://localhost:8080/signal'
    );

    const userId =
      Math.random().toString(36).substring(7);

    socketRef.current.userId = userId;

    socketRef.current.onopen = async () => {

      setJoined(true);

      peerConnection.current =
        createPeerConnection();

      socketRef.current.send(
        JSON.stringify({
          type: 'join',
          roomId,
          sender: userId,
        })
      );
    };

    socketRef.current.onmessage =
      async (message) => {

      const data = JSON.parse(message.data);

      console.log('MESSAGE:', data);

      // USER JOINED
      if (
        data.type === 'joined' &&
        data.sender !== userId
      ) {

        const offer =
          await peerConnection.current.createOffer();

        await peerConnection.current
          .setLocalDescription(offer);

        socketRef.current.send(
          JSON.stringify({
            type: 'offer',
            roomId,
            sender: userId,
            data: offer,
          })
        );
      }

      // RECEIVE OFFER
      else if (data.type === 'offer') {

        if (
          !peerConnection.current
            .currentRemoteDescription
        ) {

          await peerConnection.current
            .setRemoteDescription(
              new RTCSessionDescription(data.data)
            );

          const answer =
            await peerConnection.current
              .createAnswer();

          await peerConnection.current
            .setLocalDescription(answer);

          socketRef.current.send(
            JSON.stringify({
              type: 'answer',
              roomId,
              sender: userId,
              data: answer,
            })
          );
        }
      }

      // RECEIVE ANSWER
      else if (data.type === 'answer') {

        if (
          peerConnection.current.signalingState
          !== 'stable'
        ) {

          await peerConnection.current
            .setRemoteDescription(
              new RTCSessionDescription(data.data)
            );
        }
      }

      // RECEIVE ICE CANDIDATE
      else if (data.type === 'candidate') {

        try {

          await peerConnection.current
            .addIceCandidate(
              new RTCIceCandidate(data.data)
            );

        } catch (err) {
          console.error(err);
        }
      }
    };

  } catch (err) {

    console.error(err);

    alert('Error joining room');
  }
};




  const toggleMic = () => {

    localStream.getAudioTracks()[0].enabled = !micOn;

    setMicOn(!micOn);
  };

  const toggleCamera = () => {

    localStream.getVideoTracks()[0].enabled = !cameraOn;

    setCameraOn(!cameraOn);
  };

  const shareScreen = async () => {

    try {

      const screenStream =
        await navigator.mediaDevices.getDisplayMedia({
          video: true,
        });

      const screenTrack =
        screenStream.getVideoTracks()[0];

      const sender =
        peerConnection.current
          .getSenders()
          .find(s => s.track.kind === 'video');

      sender.replaceTrack(screenTrack);

      localVideoRef.current.srcObject = screenStream;

    } catch (err) {
      console.error(err);
    }
  };
  const endCall = () => {

    peerConnection.current?.close();
    socketRef.current?.close();

    setJoined(false);

    window.location.reload();
  };

  if (!joined) {
    return (
      <JoinRoom
  roomId={roomId}
  setRoomId={setRoomId}
  joinRoom={joinRoom}
  createMeeting={createMeeting}
/>
    );
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#0f172a',
        paddingY: 4,
      }}
    >
      <Container maxWidth="xl">

        <Typography
          variant="h3"
          textAlign="center"
          color="white"
          gutterBottom
        >
          WebRTC Video Call
        </Typography>

        <Grid container spacing={4}>

          <Grid item xs={12} md={6}>
            <VideoPlayer
              videoRef={localVideoRef}
              label="You"
              muted
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <VideoPlayer
              videoRef={remoteVideoRef}
              label="Remote User"
            />
          </Grid>

        </Grid>

        <Controls
          micOn={micOn}
          cameraOn={cameraOn}
          toggleMic={toggleMic}
          toggleCamera={toggleCamera}
          shareScreen={shareScreen}
          endCall={endCall}
        />

      </Container>
    </Box>
  );
}

export default App;