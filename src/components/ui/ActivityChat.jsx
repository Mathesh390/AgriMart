import { useState, useEffect } from "react";
import socket from "../../services/socket";

const ActivityChat = () => {
  const [connected, setConnected] = useState(socket.connected);
  const [activities, setActivities] = useState([]);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    const onConnect = () => setConnected(true);
    const onDisconnect = () => setConnected(false);
    const onActivity = (item) => {
      setActivities((prev) => [item, ...prev]);
    };
    const onMessage = (msg) => {
      setMessages((prev) => [...prev, msg]);
    };

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("activity:new", onActivity);
    socket.on("chat:message", onMessage);

    if (!socket.connected) {
      socket.connect();
    }

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("activity:new", onActivity);
      socket.off("chat:message", onMessage);
    };
  }, []);

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) {
      return;
    }
    socket.emit("chat:message", text);
    setText("");
  };

  return (
    <div className="grid md:grid-cols-2 gap-4 mt-6">
      <div className="bg-white border rounded p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold">Live Workspace Activity</h2>
          <span className="text-xs px-2 py-1 rounded bg-gray-100">
            {connected ? "Connected" : "Disconnected"}
          </span>
        </div>

        <div className="space-y-2 max-h-64 overflow-y-auto text-sm">
          {activities.length === 0 ? (
            <p className="text-gray-500">No live activity yet.</p>
          ) : (
            activities.map((act) => (
              <div key={act.id} className="border-b pb-2">
                <p>{act.text}</p>
                <span className="text-xs text-gray-400">{act.time}</span>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="bg-white border rounded p-4">
        <h2 className="text-lg font-bold mb-3">Notification Chat</h2>

        <div className="space-y-2 max-h-48 overflow-y-auto mb-3 text-sm border p-2 rounded bg-gray-50">
          {messages.length === 0 ? (
            <p className="text-gray-500">No notifications sent yet.</p>
          ) : (
            messages.map((m) => (
              <div key={m.id} className="bg-white p-2 rounded border">
                <span className="font-semibold">{m.role}: </span>
                <span>{m.message}</span>
                <div className="text-xs text-gray-400">{m.time}</div>
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleSend} className="flex gap-2">
          <input
            type="text"
            placeholder="Send notification..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="flex-1 border rounded px-3 py-1.5 text-sm"
          />
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-1.5 rounded text-sm"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default ActivityChat;