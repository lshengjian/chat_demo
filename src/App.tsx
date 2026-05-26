import { useState } from "react";
import LoginPage from "./LoginPage";
import RoomsPage from "./RoomsPage";
import ChatPage from "./ChatPage";

export default function App() {
  const [userId, setUserId] = useState<string | null>(() =>
    sessionStorage.getItem("userId")
  );
  const [username, setUsername] = useState<string>(() =>
    sessionStorage.getItem("username") || ""
  );
  const [roomId, setRoomId] = useState<string | null>(null);

  function handleLogin(uid: string, name: string) {
    sessionStorage.setItem("userId", uid);
    sessionStorage.setItem("username", name);
    setUserId(uid);
    setUsername(name);
  }

  function handleLogout() {
    sessionStorage.clear();
    setUserId(null);
    setUsername("");
    setRoomId(null);
  }

  if (!userId) {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (!roomId) {
    return (
      <RoomsPage
        userId={userId}
        onEnterRoom={setRoomId}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <ChatPage
      roomId={roomId}
      userId={userId}
      username={username}
      onLeave={() => setRoomId(null)}
      onLogout={handleLogout}
    />
  );
}
