import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import './App.css';

const SOCKET_URL = 'http://localhost:5000'; // Change if backend runs elsewhere

function App() {
  const [disputeId, setDisputeId] = useState('');
  const [userId, setUserId] = useState('');
  const [joined, setJoined] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [disputeInfo, setDisputeInfo] = useState(null);
  const [timeRemaining, setTimeRemaining] = useState(null);
  const socketRef = useRef();
  const timerRef = useRef();

  useEffect(() => {
    socketRef.current = io(SOCKET_URL);
    socketRef.current.on('disputeMessage', (msg) => {
      setMessages((prev) => [...prev, msg]);
    });
    socketRef.current.on('error', (err) => {
      alert(err);
    });
    return () => {
      socketRef.current.disconnect();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Timer effect to update countdown
  useEffect(() => {
    if (disputeInfo && joined) {
      const updateTimer = () => {
        const now = new Date();
        const createdAt = new Date(disputeInfo.createdAt);
        const tenHoursInMs = 10 * 60 * 60 * 1000;
        const timeElapsed = now - createdAt;
        const remaining = tenHoursInMs - timeElapsed;
        
        if (remaining <= 0) {
          setTimeRemaining('EXPIRED');
          setJoined(false);
          alert('Dispute has expired (10 hours limit)');
        } else {
          const hours = Math.floor(remaining / (1000 * 60 * 60));
          const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
          setTimeRemaining(`${hours}h ${minutes}m remaining`);
        }
      };
      
      updateTimer(); // Initial call
      timerRef.current = setInterval(updateTimer, 60000); // Update every minute
    }
    
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [disputeInfo, joined]);

  const joinDispute = async () => {
    try {
      // Fetch dispute info first
      const response = await fetch(`${SOCKET_URL}/api/dispute/${disputeId}`);
      if (!response.ok) {
        alert('Dispute not found');
        return;
      }
      const dispute = await response.json();
      setDisputeInfo(dispute);
      
      if (dispute.status === 'expired') {
        alert('This dispute has expired');
        return;
      }
      
      setMessages([]);
      socketRef.current.emit('joinDispute', { disputeId, userId: Number(userId) });
      setJoined(true);
    } catch (error) {
      alert('Error joining dispute: ' + error.message);
    }
  };

  const sendMessage = () => {
    if (message.trim()) {
      socketRef.current.emit('disputeMessage', {
        disputeId,
        senderId: Number(userId),
        message,
      });
      setMessage('');
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h2>Dispute Chat</h2>
        {!joined ? (
          <div>
            <input
              placeholder="Dispute ID"
              value={disputeId}
              onChange={e => setDisputeId(e.target.value)}
            />
            <input
              placeholder="Your User ID"
              value={userId}
              onChange={e => setUserId(e.target.value)}
            />
            <button onClick={joinDispute} disabled={!disputeId || !userId}>Join Chat</button>
          </div>
        ) : (
          <div style={{ width: 400 }}>
            {disputeInfo && (
              <div style={{ background: '#333', padding: 10, marginBottom: 10, borderRadius: 5 }}>
                <div><strong>Dispute #{disputeInfo.id}</strong></div>
                <div>Status: {disputeInfo.status}</div>
                <div style={{ 
                  color: timeRemaining === 'EXPIRED' ? '#ff6b6b' : '#61dafb',
                  fontWeight: 'bold'
                }}>
                  {timeRemaining}
                </div>
              </div>
            )}
            <div style={{ height: 300, overflowY: 'auto', background: '#222', padding: 10, marginBottom: 10 }}>
              {messages.map((msg, idx) => (
                <div key={idx} style={{ textAlign: msg.senderId === Number(userId) ? 'right' : 'left' }}>
                  <span style={{ color: '#61dafb' }}>[{msg.senderId}]</span> {msg.message}
                  <div style={{ fontSize: 10, color: '#aaa' }}>{msg.createdAt ? new Date(msg.createdAt).toLocaleTimeString() : ''}</div>
                </div>
              ))}
            </div>
            <input
              style={{ width: '70%' }}
              placeholder="Type a message..."
              value={message}
              onChange={e => setMessage(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
            />
            <button onClick={sendMessage} style={{ width: '28%' }}>Send</button>
            <button onClick={() => {
              setJoined(false);
              setDisputeInfo(null);
              setTimeRemaining(null);
            }} style={{ marginLeft: 10 }}>Leave</button>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
