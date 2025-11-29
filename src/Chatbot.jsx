import React, { useEffect, useRef, useState } from "react";

/*
  Chatbot.jsx
  - Plain JSX React component (no TypeScript)
  - Uses a mock reply function; replace fetchMockReply with your API call as needed.
*/

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { id: 1, from: "bot", text: "Hello! I'm your friendly React chatbot. Ask me anything." },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, isTyping]);

  function addMessage(from, text) {
    setMessages((m) => [...m, { id: Date.now() + Math.random(), from, text: String(text) }]);
  }

  async function fetchMockReply(userText) {
    setIsTyping(true);
    await new Promise((r) => setTimeout(r, 600 + Math.random() * 700));
    const lower = (userText || "").trim().toLowerCase();
    let reply = "I’m not sure how to answer that — try asking about React, Git, or coding tips.";

    if (!userText.trim()) reply = "Say something — I'm listening!";
    else if (/(hi|hello|hey)\b/.test(lower)) reply = "Hi there! How can I help today?";
    else if (lower.includes("react")) reply = "React is a JavaScript library for building UIs. Need a starter example?";
    else if (lower.includes("git")) reply = "Use git add, git commit, and git push to upload code. Want the commands?";
    else if (lower.includes("chatgpt") || lower.includes("openai")) reply = "You can integrate an LLM via a secure backend API.";
    else if (lower.length < 5) reply = "Could you give a few more words so I can help properly?";

    setIsTyping(false);
    return reply;
  }

  async function handleSend() {
    const text = input.trim();
    if (!text) return;
    addMessage("user", text);
    setInput("");
    try {
      const reply = await fetchMockReply(text);
      addMessage("bot", reply);
    } catch (err) {
      addMessage("bot", "Sorry, I couldn't get a response. Try again later.");
      console.error(err);
      setIsTyping(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  function clearChat() {
    setMessages([{ id: Date.now(), from: "bot", text: "Hello! I'm your friendly React chatbot. Ask me anything." }]);
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={{ fontWeight: 700 }}>React Chatbot</div>
          <div style={styles.headerButtons}>
            <button style={styles.clearBtn} onClick={clearChat} title="Clear chat">
              Clear
            </button>
          </div>
        </div>

        <div style={styles.messageList} ref={listRef}>
          {messages.map((m) => (
            <div key={m.id} style={m.from === "user" ? styles.userMessageWrap : styles.botMessageWrap}>
              <div style={m.from === "user" ? styles.userMessage : styles.botMessage}>{m.text}</div>
            </div>
          ))}

          {isTyping && (
            <div style={styles.botMessageWrap}>
              <div style={styles.botMessage}>typing...</div>
            </div>
          )}
        </div>

        <div style={styles.inputArea}>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message and press Enter to send"
            rows={1}
            style={styles.textarea}
          />
          <button style={styles.sendBtn} onClick={handleSend}>
            Send
          </button>
        </div>

        <div style={styles.footer}>Local mock bot — replace fetchMockReply with a real API call to connect an LLM.</div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(180deg,#0f172a,#001122)",
    padding: 20,
    boxSizing: "border-box",
  },
  card: {
    width: 420,
    maxWidth: "95%",
    background: "#0b1220",
    borderRadius: 12,
    boxShadow: "0 8px 30px rgba(2,6,23,0.6)",
    color: "#e6eef8",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  header: {
    padding: "14px 16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottom: "1px solid rgba(255,255,255,0.04)",
  },
  headerButtons: { display: "flex", gap: 8 },
  clearBtn: {
    background: "transparent",
    color: "#9fb6d6",
    border: "1px solid rgba(255,255,255,0.04)",
    padding: "6px 10px",
    borderRadius: 8,
    cursor: "pointer",
  },
  messageList: {
    padding: 12,
    flex: 1,
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: 10,
    background: "linear-gradient(180deg, rgba(255,255,255,0.01), transparent)",
  },
  botMessageWrap: { display: "flex", justifyContent: "flex-start" },
  userMessageWrap: { display: "flex", justifyContent: "flex-end" },
  botMessage: {
    background: "linear-gradient(90deg,#102a43,#173b56)",
    color: "#dff3ff",
    padding: "8px 12px",
    borderRadius: 10,
    maxWidth: "78%",
    whiteSpace: "pre-wrap",
  },
  userMessage: {
    background: "linear-gradient(90deg,#1f6feb,#6ea8fe)",
    color: "white",
    padding: "8px 12px",
    borderRadius: 10,
    maxWidth: "78%",
    whiteSpace: "pre-wrap",
  },
  inputArea: {
    display: "flex",
    gap: 8,
    padding: 12,
    borderTop: "1px solid rgba(255,255,255,0.03)",
    alignItems: "center",
  },
  textarea: {
    resize: "none",
    flex: 1,
    padding: "8px 10px",
    borderRadius: 8,
    border: "1px solid rgba(255,255,255,0.04)",
    background: "#071022",
    color: "#e6eef8",
    outline: "none",
    fontSize: 14,
    minHeight: 38,
  },
  sendBtn: {
    padding: "8px 12px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    background: "#0ea5a4",
    color: "#042022",
    fontWeight: 600,
  },
  footer: {
    padding: "8px 12px",
    fontSize: 12,
    color: "#9fb6d6",
    textAlign: "center",
    borderTop: "1px solid rgba(255,255,255,0.02)",
  },
};
