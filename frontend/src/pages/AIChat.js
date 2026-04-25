import React, { useState } from 'react';
import '../App.css';

const AIChat = () => {
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Привіт! Я твій персональний AI-тренер. Чим можу допомогти сьогодні?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await fetch('http://localhost:5001/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input }),
      });
      const data = await response.json();
      
      setMessages(prev => [...prev, { role: 'ai', text: data.reply }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', text: 'Вибач, у мене стався збій у системі. Перевір сервер!' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="ai-chat-container">
      <div className="chat-header">
        <h3>✨ AI Помічник «БАЛАНС ЖИТТЯ»</h3>
      </div>
      <div className="chat-window">
        {messages.map((msg, i) => (
          <div key={i} className={`message-bubble ${msg.role}`}>
            {msg.text}
          </div>
        ))}
        {isTyping && <div className="message-bubble ai typing">Пишу відповідь...</div>}
      </div>
      <div className="chat-input-area">
        <input 
          value={input} 
          onChange={(e) => setInput(e.target.value)}
          placeholder="Запитай про тренування чи харчування..."
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        />
        <button onClick={handleSend}>➤</button>
      </div>
    </div>
  );
};

export default AIChat;