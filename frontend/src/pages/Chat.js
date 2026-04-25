import React, { useState, useEffect, useRef } from 'react';
import { useUser } from '../pages/UserContext';
import '../App.css';

const Chat = ({ contacts, title, initialContact }) => {
  const { userData } = useUser();
  const [selectedContact, setSelectedContact] = useState(null);
  const [messages, setMessages] = useState([]); 
  const [allMessages, setAllMessages] = useState([]); 
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  
  useEffect(() => {
    if (initialContact) {
      setSelectedContact(initialContact);
    }
  }, [initialContact]);

  
  const markAsRead = async (contactEmail) => {
    try {
      await fetch('http://localhost:5001/api/messages/read', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          sender_email: contactEmail, 
          receiver_email: userData.email 
        })
      });
    } catch (err) {
      console.error("Помилка оновлення статусу прочитання:", err);
    }
  };

  
  useEffect(() => {
    const fetchAllData = () => {
      if (!userData) return;

      
      fetch(`http://localhost:5001/api/messages/all/${userData.email}`)
        .then(res => res.json())
        .then(data => setAllMessages(data))
        .catch(err => console.error("Помилка завантаження всіх повідомлень:", err));

      
      if (selectedContact) {
        fetch(`http://localhost:5001/api/messages/${userData.email}/${selectedContact.email}`)
          .then(res => res.json())
          .then(data => setMessages(data));
        
        
        markAsRead(selectedContact.email);
      }
    };

    fetchAllData();
    const interval = setInterval(fetchAllData, 3000);
    return () => clearInterval(interval);
  }, [selectedContact, userData]);

  
  const processedContacts = (contacts || []).map(contact => {
    
    const unreadCount = allMessages.filter(m => 
      m.sender_email === contact.email && 
      m.receiver_email === userData.email && 
      m.is_read === 0
    ).length;

    return { ...contact, unreadCount };
  }).sort((a, b) => b.unreadCount - a.unreadCount); 

  const filteredContacts = processedContacts.filter(c => 
    c.name && c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedContact || !userData) return;
    const messageData = {
      sender_email: userData.email,
      receiver_email: selectedContact.email,
      text: newMessage
    };

    try {
      const response = await fetch('http://localhost:5001/api/messages/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(messageData),
      });

      if (response.ok) {
        setMessages([...messages, { ...messageData, timestamp: new Date().toISOString(), is_read: 0 }]);
        setNewMessage('');
      }
    } catch (error) {
      console.error("Помилка відправки:", error);
    }
  };

  return (
    <div className="chat-interface-container">
      <div className="chat-contacts-list">
        <div className="contacts-header">
          <h3>{title}</h3>
          <div className="search-bar-container">
            <input 
              type="text" 
              placeholder="Пошук..." 
              className="contacts-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <div className="contacts-scroll">
          {filteredContacts.length > 0 ? (
            filteredContacts.map((contact, index) => (
              <div 
                key={index} 
                className={`contact-item ${selectedContact?.email === contact.email ? 'active' : ''}`}
                onClick={() => setSelectedContact(contact)}
              >
                <div className="contact-avatar-bg">
                  <img src="/images/customer.png" alt="" className="contact-avatar-img" />
                </div>
                <div className="contact-info">
                  <p className="contact-name">{contact.name}</p>
                  <p className="contact-preview">
                    {contact.unreadCount > 0 ? 'Нове повідомлення!' : 'Натисніть, щоб написати...'}
                  </p>
                </div>
                
                {}
                {contact.unreadCount > 0 && (
                  <div className="unread-badge">{contact.unreadCount}</div>
                )}
              </div>
            ))
          ) : (
            <p className="no-search-results">Нікого не знайдено</p>
          )}
        </div>
      </div>

      <div className="chat-main-window">
        {selectedContact ? (
          <>
            <header className="chat-window-header">
              <div className="header-user-info">
                <div className="contact-avatar-bg small">
                  <img src="/images/customer.png" alt="" className="contact-avatar-img" />
                </div>
                <div>
                  <h3>{selectedContact.name}</h3>
                  <span className="status-online">Online</span>
                </div>
              </div>
            </header>

            <div className="messages-display">
              {messages.map((m, i) => (
                <div key={i} className={`msg ${m.sender_email === userData?.email ? 'sent' : 'received'}`}>
                  {m.text}
                  <div className="msg-time">
                    {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-row">
              <input 
                value={newMessage} 
                onChange={(e) => setNewMessage(e.target.value)} 
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Напишіть повідомлення..." 
              />
              <button className="send-btn" onClick={sendMessage}>➤</button>
            </div>
          </>
        ) : (
          <div className="chat-empty-state">
            <img src="/images/chat.png" alt="" style={{ width: '80px', opacity: 0.1, marginBottom: '15px' }} />
            <p>Оберіть співрозмовника, щоб почати чат</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;