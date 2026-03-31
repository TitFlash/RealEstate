import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import {
  getMyConversations,
  getMessages,
  sendMessage
} from "../services/messageService";

function Messages() {
  const { conversationId } = useParams();
  const navigate = useNavigate();

  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  const token = localStorage.getItem("token");

  const myId = useMemo(() => {
    try {
      return token ? jwtDecode(token).id : null;
    } catch (err) {
      return null;
    }
  }, [token]);

  const loadConversations = async () => {
    try {
      const res = await getMyConversations();
      setConversations(res.data || []);

      if (!conversationId && res.data?.length > 0) {
        navigate(`/messages/${res.data[0]._id}`);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const loadMessages = async (id) => {
    if (!id) return;

    try {
      const res = await getMessages(id);
      setMessages(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadConversations();
  }, []);

  useEffect(() => {
    if (!conversationId) return;

    loadMessages(conversationId);

    const timer = setInterval(() => {
      loadMessages(conversationId);
    }, 3000);

    return () => clearInterval(timer);
  }, [conversationId]);

  const handleSend = async (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    try {
      await sendMessage(conversationId, text);
      setText("");
      loadMessages(conversationId);
      loadConversations();
    } catch (err) {
      alert(err.response?.data?.message || "Send failed");
    }
  };

  const activeConversation = conversations.find(
    (item) => item._id === conversationId
  );

  const activeOtherUser = activeConversation
    ? activeConversation.buyer._id === myId
      ? activeConversation.seller
      : activeConversation.buyer
    : null;

  return (
    <div className="page-container">
      <h2 className="section-title">💬 Tin nhắn</h2>
      <p className="section-subtitle">
        Trao đổi trực tiếp với người đăng tin bất động sản.
      </p>

      <div className="messages-shell card">
        <div className="messages-sidebar">
          <div className="messages-sidebar-header">Hội thoại</div>

          {conversations.length === 0 ? (
            <div className="messages-empty">Chưa có cuộc trò chuyện nào.</div>
          ) : (
            <div className="messages-conversation-list">
              {conversations.map((item) => {
                const otherUser =
                  item.buyer._id === myId ? item.seller : item.buyer;

                return (
                  <div
                    key={item._id}
                    onClick={() => navigate(`/messages/${item._id}`)}
                    className={`conversation-item ${
                      item._id === conversationId ? "active" : ""
                    }`}
                  >
                    <div className="conversation-name">{otherUser.name}</div>

                    <div className="conversation-property">
                      {item.property?.title || "Property"}
                    </div>

                    <div className="conversation-last">
                      {item.lastMessage || "Chưa có tin nhắn"}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="messages-main">
          <div className="messages-main-header">
            {activeOtherUser ? (
              <>
                <div className="messages-user-name">{activeOtherUser.name}</div>
                <div className="messages-user-subtitle">
                  {activeConversation?.property?.title || ""}
                </div>
              </>
            ) : (
              <>
                <div className="messages-user-name">Tin nhắn</div>
                <div className="messages-user-subtitle">
                  Chọn một cuộc trò chuyện để bắt đầu
                </div>
              </>
            )}
          </div>

          <div className="messages-feed">
            {!conversationId ? (
              <div className="messages-empty-center">
                Hãy chọn một hội thoại ở bên trái.
              </div>
            ) : messages.length === 0 ? (
              <div className="messages-empty-center">
                Chưa có tin nhắn nào. Hãy gửi tin nhắn đầu tiên.
              </div>
            ) : (
              messages.map((msg) => {
                const isMine = msg.sender._id === myId;

                return (
                  <div
                    key={msg._id}
                    className={`message-row ${isMine ? "mine" : "theirs"}`}
                  >
                    <div className={`message-bubble ${isMine ? "mine" : "theirs"}`}>
                      <div className="message-sender">{msg.sender.name}</div>
                      <div>{msg.content}</div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <form className="messages-form" onSubmit={handleSend}>
            <input
              className="messages-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Nhập tin nhắn..."
            />

            <button className="btn btn-green" type="submit">
              Gửi
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Messages;