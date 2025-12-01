// pages/Homepage.jsx
import React, { useState, useEffect } from "react";
import { useSocket } from "../providers/Socket";
import { useNavigate } from "react-router-dom";

function Homepage() {
  const { socket } = useSocket();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [roomId, setRoomId] = useState("");

  const handleJoinedRoom = ({ roomId }) => {
    navigate(`/room/${roomId}`);
  };

  useEffect(() => {
    socket.on("joined-room", handleJoinedRoom);
    return () => socket.off("joined-room", handleJoinedRoom);
  }, [socket]);

  const handleJoinRoom = () => {
    if (!email || !roomId) return alert("Enter email and room ID");

    socket.emit("join-room", { roomId, emailId: email });
  };

  return (
    <div className="homepage-container">
      <div className="input-container">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Room ID"
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
        />

        <button onClick={handleJoinRoom}>Enter Room</button>
      </div>
    </div>
  );
}

export default Homepage;
