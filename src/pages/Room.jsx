// pages/RoomPage.jsx
import React, { useEffect, useState, useCallback } from "react";
import { useSocket } from "../providers/Socket";
import { usePeer } from "../providers/peer";
import ReactPlayer from "react-player";

const RoomPage = () => {
  const { socket } = useSocket();
  const {
    peer,
    createOffer,
    createAnswer,
    setRemoteAnswer,
    sendStream,
    remoteStream,
  } = usePeer();

  const [myStream, setMyStream] = useState(null);
  const [remoteEmail, setRemoteEmail] = useState(null);

  const handleUserJoined = async ({ emailId }) => {
    console.log("New user joined:", emailId);
    const offer = await createOffer();
    socket.emit("call-user", { offer, emailId });
    setRemoteEmail(emailId);
  };

  const handleIncomingCall = async ({ fromEmailId, offer }) => {
    const answer = await createAnswer(offer);
    socket.emit("answer-call", { answer, emailId: fromEmailId });
  };

  const handleCallAnswered = async ({ answer }) => {
    console.log("Call answered");
    await setRemoteAnswer(answer);
    sendStream(myStream);
  };

  const getUserMediaStream = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      setMyStream(stream);
    } catch (error) {
      console.error("Media access error:", error);
    }
  }, []);

  const handleNegotiation = useCallback(() => {
  const localOffer = peer.localDescription;

  socket.emit('call-user', {
    emailId: remoteEmailId,
    offer: localOffer
  });

}, [peer.localDescription, remoteEmailId, socket]);


  useEffect(() => {
    getUserMediaStream();
  }, [getUserMediaStream]);

  useEffect(() => {
    socket.on("user-joined", handleUserJoined);
    socket.on("incoming-call", handleIncomingCall);
    socket.on("call-answered", handleCallAnswered);

    return () => {
      socket.off("user-joined", handleUserJoined);
      socket.off("incoming-call", handleIncomingCall);
      socket.off("call-answered", handleCallAnswered);
    };
  }, [socket, myStream]);

  return (
    <div>
      <h1>Room</h1>

      <ReactPlayer
        playing
        muted
        url={myStream}
        width="400px"
        height="300px"
      />

      <ReactPlayer
        playing
        url={remoteStream}
        width="400px"
        height="300px"
      />
    </div>
  );
};

export default RoomPage;
