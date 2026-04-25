import React, { useState, useEffect, useRef } from 'react'; 
import { useUser } from '../pages/UserContext'; 
import '../App.css';

const CoachDashboard = () => {
  const { userData } = useUser(); 
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState('Користувачі');
  const [selectedUser, setSelectedUser] = useState(null); 
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  
  useEffect(() => {
    if (activeTab === 'Чати') {
      scrollToBottom();
    }
  }, [messages, activeTab]);

 
  useEffect(() => {
    fetch('http://localhost:5001/api/admin/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error("Помилка завантаження користувачів:", err));
  }, []);

  
  useEffect(() => {
    let interval;

    if (selectedUser && userData && activeTab === 'Чати') {
      const fetchMessages = () => {
        fetch(`http://localhost:5001/api/messages/${userData.email}/${selectedUser.email}`)
          .then(res => res.json())
          .then(data => {
            
            setMessages(prev => {
              if (JSON.stringify(prev) !== JSON.stringify(data)) {
                return data;
              }
              return prev;
            });
          })
          .catch(err => console.error("Помилка оновлення чату:", err));
      };

      fetchMessages(); 
      interval = setInterval(fetchMessages, 3000); 
    }

    return () => clearInterval(interval); 
  }, [selectedUser, userData, activeTab]);

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenChat = (user) => {
    setSelectedUser(user);
    setActiveTab('Чати');
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedUser || !userData) return;

    const messageData = {
      sender_email: userData.email,
      receiver_email: selectedUser.email,
      text: newMessage
    };

    try {
      const response = await fetch('http://localhost:5001/api/messages/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(messageData),
      });

      if (response.ok) {
        setMessages([...messages, { ...messageData, timestamp: new Date().toISOString() }]);
        setNewMessage('');
      }
    } catch (error) {
      console.error("Помилка відправки:", error);
    }
  };

  return (
    <div className="coach-layout">
      <aside className="sidebar">
        <div className="fixed-logo">
          <h1>БАЛАНС</h1>
          <h2>ЖИТТЯ</h2>
        </div>
        <nav className="nav-menu" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className={`nav-item ${activeTab === 'Користувачі' ? 'active' : ''}`} onClick={() => setActiveTab('Користувачі')}>
            <img src="/images/users.png" alt="Users" className="user-profile-img" /> Користувачі
          </div>
          <div className={`nav-item ${activeTab === 'Чати' ? 'active' : ''}`} onClick={() => setActiveTab('Чати')}>
            <img src="/images/chat.png" alt="Chat" className="user-profile-img" /> Чати
          </div>
          <div className="nav-item logout" onClick={() => window.location.href = '/'} style={{ marginTop: 'auto', color: '#ff4d4d' }}>
            <img src="/images/logoutt.png" alt="Logout" className="user-profile-img" /> Вийти
          </div>
        </nav>
      </aside>

      <main className="coach-main">
        {activeTab === 'Користувачі' && (
          <>
            <h2 className="coach-page-title">Користувачі</h2>
            <div className="users-cards-container">
              {users.map((user, index) => (
                <div key={index} className="user-full-card">
                  <div className="user-main-info-block">
                    <p className="user-card-email">{user.email}</p>
                    <div className="user-card-name-row">
                       <div className="user-icon-bg"><img src="/images/customer.png" alt="Customer" className="user-profile-img" /></div>
                       <h3>{user.name}</h3>
                       <img src="/images/icon_chat.png" alt="Open Chat" className="chat-icon-img" onClick={() => handleOpenChat(user)} />
                    </div>
                    <p className="user-card-date">Дата народження: {user.birth_date}</p>
                  </div>
                  <div className="user-stats-block">
                    <div className="stats-header">
                      <span><strong>Вага:</strong> {user.weight} кг</span>
                      <span><strong>Ріст:</strong> {user.height} см</span>
                    </div>
                    <p className="water-stats">Щоденне споживання води: {user.goal_water} л</p>
                    <hr className="stats-divider" />
                    <p>Ціль - "{user.fitness_goal || 'Не вказано'}"</p>
                    <p>Зона фокусу - "{user.target_zone || 'Не вказано'}"</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'Чати' && (
          <div className="chat-interface-container">
            <div className="chat-contacts-list">
              <div className="contacts-header">
                <h3>Чати</h3>
                <div className="search-bar-container">
                  <input 
                    type="text" 
                    placeholder="Пошук користувачів..." 
                    className="contacts-search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <img src="/images/search.png" alt="search" className="search-icon-inside" />
                </div>
              </div>
              <div className="contacts-scroll">
                {filteredUsers.length > 0 ? filteredUsers.map((user, index) => (
                  <div 
                    key={index} 
                    className={`contact-item ${selectedUser?.email === user.email ? 'active' : ''}`}
                    onClick={() => setSelectedUser(user)}
                  >
                    <div className="contact-avatar-bg">
                      <img src="/images/customer.png" alt="" className="contact-avatar-img" />
                    </div>
                    <div className="contact-info">
                      <p className="contact-name">{user.name}</p>
                      <p className="contact-preview">Натисніть, щоб написати...</p>
                    </div>
                  </div>
                )) : <p className="no-search-results">Нікого не знайдено</p>}
              </div>
            </div>

            <div className="chat-main-window">
              {selectedUser ? (
                <>
                  <header className="chat-window-header">
                    <div className="header-user-info">
                      <div className="contact-avatar-bg small"><img src="/images/customer.png" alt="" className="contact-avatar-img" /></div>
                      <div>
                        <h3>{selectedUser.name}</h3>
                        <span className="status-online">Online</span>
                      </div>
                    </div>
                  </header>
                  <div className="messages-display">
                    {messages.map((m, i) => (
                      <div key={i} className={`msg ${m.sender_email === userData?.email ? 'sent' : 'received'}`}>
                        {m.text}
                        <div className="msg-time">{new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                      </div>
                    ))}
                    {}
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
                  <p>Оберіть чат, щоб почати спілкування</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default CoachDashboard;