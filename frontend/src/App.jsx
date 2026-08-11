import { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import './index.css';

const socket = io('http://localhost:5000');

function App() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    socket.on('message', (msg) => {
      setMessages((prev) => [...prev, { text: msg, sender: 'server' }]);
    });

    socket.on('response', (msg) => {
      setMessages((prev) => [...prev, { text: msg, sender: 'server' }]);
    });
    
    // Specifically handle the "hello" response if it comes as 'message' event from Flask's send()
    // Flask-SocketIO's send("hello") emits a 'message' event by default.

    return () => {
      socket.off('message');
      socket.off('response');
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setMessages((prev) => [...prev, { text: inputValue, sender: 'user' }]);
      socket.emit('message', inputValue);
      setInputValue('');
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>WebSocket Chat</h1>
        <div className="status-indicator">
          <span className="status-dot online"></span>
          Connected
        </div>
      </div>
      
      <div className="messages-list">
        {messages.length === 0 ? (
          <div className="empty-state">
            <p>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div 
              key={index} 
              className={`message-wrapper ${msg.sender === 'user' ? 'user-wrapper' : 'server-wrapper'}`}
            >
              <div className={`message-bubble ${msg.sender}`}>
                {msg.text}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="input-area">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type a message..."
          className="chat-input"
          autoComplete="off"
        />
        <button type="submit" className="send-button" disabled={!inputValue.trim()}>
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2.01 21L23 12L2.01 3L2 10L17 12L2 14L2.01 21Z" fill="currentColor"/>
          </svg>
        </button>
      </form>
    </div>
  );
}

export default App;
