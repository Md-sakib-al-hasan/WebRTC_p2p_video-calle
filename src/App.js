import { Routes, Route } from "react-router-dom";
import "./App.css";

import Homepage from "./pages/Home";
import RoomPage from "./pages/Room";

import { SocketProvider } from "./providers/Socket";
import { PeerProvider } from "./providers/peer";

function App() {
  return (
    <div className="App">
      <PeerProvider>
        <SocketProvider>
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/room/:roomId" element={<RoomPage />} />
          </Routes>
        </SocketProvider>
      </PeerProvider>
    </div>
  );
}

export default App;
