import React, { useState } from 'react';
import './App.css';

function App() {
  const [message, setMessage] = useState('');
  const [reply, setReply] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) {
      alert('Please type a message!');
      return;
    }

    setLoading(true);
    setReply('');

    try {
      const response = await fetch('http://localhost:5000/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: message }),
      });

      const data = await response.json();

      if (response.ok) {
        setReply(data.reply);
      } else {
        setReply('Error: ' + data.error);
      }
    } catch (error) {
      setReply('Error: Cannot connect to server');
    }

    setLoading(false);
  };

  return (
    <div className="App">
      <div className="chat-container">
        <h1>💬 AI Chat</h1>
        
        <div className="messages-container">
          {reply && (
            <div className="message ai">
              <div className="message-content">
                <span className="message-role">🤖 AI</span>
                <p>{reply}</p>
              </div>
            </div>
          )}
          {loading && (
            <div className="message ai loading">
              <div className="message-content">
                <span className="message-role">🤖 AI</span>
                <p>⏳ Thinking...</p>
              </div>
            </div>
          )}
        </div>

        <div className="input-container">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
            rows="2"
            disabled={loading}
          />
          <button onClick={sendMessage} disabled={loading || !message.trim()}>
            {loading ? 'Sending...' : 'Send'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;