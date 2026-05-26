import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import type { Id } from "../convex/_generated/dataModel";

export default function RoomsPage({
  userId,
  onEnterRoom,
  onLogout,
}: {
  userId: string;
  onEnterRoom: (roomId: string) => void;
  onLogout: () => void;
}) {
  const [roomName, setRoomName] = useState("");
  const rooms = useQuery(api.rooms.list);
  const createRoom = useMutation(api.rooms.create);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!roomName.trim()) return;
    const id = await createRoom({ name: roomName.trim(), userId: userId as Id<"users"> });
    setRoomName("");
    onEnterRoom(id);
  }

  return (
    <div className="page rooms-page">
      <header>
        <h1>聊天房间</h1>
        <button onClick={onLogout}>退出登录</button>
      </header>

      <form className="create-room" onSubmit={handleCreate}>
        <input
          value={roomName}
          onChange={(e) => setRoomName(e.target.value)}
          placeholder="新房间名称…"
          required
        />
        <button type="submit">创建房间</button>
      </form>

      <div className="room-list">
        {rooms === undefined ? (
          <p className="loading">加载中…</p>
        ) : rooms.length === 0 ? (
          <p className="empty">暂无房间，创建一个吧！</p>
        ) : (
          rooms.map((room: any) => (
            <div key={room._id} className="room-card" onClick={() => onEnterRoom(room._id)}>
              <strong>{room.name}</strong>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
