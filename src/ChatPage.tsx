import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import type { Id } from "../convex/_generated/dataModel";

export default function ChatPage({
  roomId,
  userId,
  username,
  onLeave,
  onLogout,
}: {
  roomId: string;
  userId: string;
  username: string;
  onLeave: () => void;
  onLogout: () => void;
}) {
  const [text, setText] = useState("");
  const [uploading, setUploading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messages = useQuery(api.messages.list, { roomId: roomId as Id<"rooms"> });
  const sendMessage = useMutation(api.messages.send);
  const generateUploadUrl = useMutation(api.messages.generateUploadUrl);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const [pendingImage, setPendingImage] = useState<Id<"_storage"> | null>(null);

  async function handleImageSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const uploadUrl = await generateUploadUrl();
      const result = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": file.type },
        body: file,
      });
      const { storageId } = await result.json();
      setPendingImage(storageId as Id<"_storage">);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim() && !pendingImage) return;
    await sendMessage({
      roomId: roomId as Id<"rooms">,
      userId: userId as Id<"users">,
      username,
      content: text.trim(),
      imageStorageId: pendingImage ?? undefined,
    });
    setText("");
    setPendingImage(null);
  }

  return (
    <div className="page chat-page">
      <header>
        <button onClick={onLeave}>← 返回</button>
        <h1>聊天中</h1>
        <button onClick={onLogout}>退出</button>
      </header>

      <div className="messages">
        {messages === undefined ? (
          <p className="loading">加载中…</p>
        ) : messages.length === 0 ? (
          <p className="empty">暂无消息，说点什么吧！</p>
        ) : (
          messages.map((msg: any) => (
            <MessageBubble
              key={msg._id}
              msg={msg}
              isMine={msg.userId === userId}
              currentUserId={userId}
            />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="message-form" onSubmit={handleSend}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="输入消息…"
          autoFocus
        />
        <label className="upload-btn">
          {uploading ? "⏳" : "🖼️"}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            hidden
            disabled={uploading}
          />
        </label>
        {pendingImage && <span className="pending-img">📎 图片已选择</span>}
        <button type="submit" disabled={uploading}>发送</button>
      </form>
    </div>
  );
}

function MessageBubble({
  msg,
  isMine,
  currentUserId,
}: {
  msg: any;
  isMine: boolean;
  currentUserId: string;
}) {
  const likeState = useQuery(api.likes.getState, {
    messageId: msg._id,
    userId: currentUserId as Id<"users">,
  });
  const toggleLike = useMutation(api.likes.toggle);

  async function handleLike() {
    await toggleLike({ messageId: msg._id, userId: currentUserId as Id<"users"> });
  }

  const imageUrl = useQuery(
    api.messages.getImageUrl,
    msg.imageStorageId ? { storageId: msg.imageStorageId } : "skip"
  );

  return (
    <div className={`message ${isMine ? "mine" : "other"}`}>
      <div className="message-header">
        <strong>{msg.username}</strong>
        <span className="time">
          {new Date(msg.createdAt).toLocaleTimeString()}
        </span>
      </div>
      {imageUrl && <img src={imageUrl} alt="图片" className="message-image" />}
      {msg.content && <div className="message-content">{msg.content}</div>}
      <button className={`like-btn ${likeState?.liked ? "liked" : ""}`} onClick={handleLike}>
        {likeState ? `${likeState.liked ? "❤️" : "🤍"} ${likeState.count}` : "🤍"}
      </button>
    </div>
  );
}
