// providers/peer.jsx
import React, { useMemo, useState, useCallback, useEffect } from "react";

const PeerContext = React.createContext(null);
export const usePeer = () => React.useContext(PeerContext);

export const PeerProvider = ({ children }) => {
  const peer = useMemo(() => new RTCPeerConnection(), []);
  const [remoteStream, setRemoteStream] = useState(null);

  const createOffer = async () => {
    const offer = await peer.createOffer();
    await peer.setLocalDescription(offer);
    return offer;
  };

  const createAnswer = async (offer) => {
    await peer.setRemoteDescription(offer);
    const answer = await peer.createAnswer();
    await peer.setLocalDescription(answer);
    return answer;
  };

  const setRemoteAnswer = async (answer) => {
    await peer.setRemoteDescription(answer);
  };

  const sendStream = async (stream) => {
    stream.getTracks().forEach((track) => peer.addTrack(track, stream));
  };

  const handleTrackEvent = useCallback((event) => {
    const [stream] = event.streams;
    setRemoteStream(stream);
  }, []);

  const handleNegotiationNeeded = useCallback(async () => {
    const offer = await peer.createOffer();
    await peer.setLocalDescription(offer);
   
  }, [peer]);

 
  useEffect(() => {
    peer.addEventListener("track", handleTrackEvent);
    peer.addEventListener('negotiationneeded')

    return () => {
      peer.removeEventListener("track", handleTrackEvent);
      peer.removeEventListener('negotiationneeded', handleNegotiationNeeded);
    };
  }, [peer, handleTrackEvent]);

  return (
    <PeerContext.Provider
      value={{
        peer,
        createOffer,
        createAnswer,
        setRemoteAnswer,
        sendStream,
        remoteStream,
      }}
    >
      {children}
    </PeerContext.Provider>
  );
};
