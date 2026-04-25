import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../pages/UserContext';
import WaterTracker from './WaterTracker'; 
import Exercises from './Exercises'; 
import Nutrition from './Nutrition';
import Trainers from './Trainers';
import AIChat from './AIChat';
import Chat from './Chat';
import '../App.css';

const DashboardPage = () => {
  const { userData } = useUser();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Головна');
  const [coaches, setCoaches] = useState([]); 
  const [notification, setNotification] = useState(null);
  const [selectedCoachForChat, setSelectedCoachForChat] = useState(null);
  
  
  const lastMsgIdRef = useRef(null);

  
  const navItems = [
    { name: "Головна", icon: "/images/home.png" },
    { name: "Вправи", icon: "/images/target.png" },
    { name: "Тренери", icon: "/images/coaches.png" },
    { name: "Харчування", icon: "/images/nutrition.png" },
    { name: "Споживання води", icon: "/images/waterdrop.png" },
    { name: "Чати", icon: "/images/chat.png" },
    { name: "AI Помічник", icon: "/images/ai-icon.png" }
  ];

  
  useEffect(() => {
    fetch('http://localhost:5001/api/admin/coaches')
      .then(res => res.json())
      .then(data => setCoaches(data))
      .catch(err => console.error("Помилка завантаження тренерів:", err));
  }, []);

  
  useEffect(() => {
    const checkNewMessages = () => {
      if (!userData?.email) return;

      fetch(`http://localhost:5001/api/messages/all/${userData.email}`)
        .then(res => res.json())
        .then(data => {
          if (data && data.length > 0) {
            const latest = data[data.length - 1];

            
            if (latest.sender_email !== userData.email && latest.id !== lastMsgIdRef.current) {
              
              lastMsgIdRef.current = latest.id;

              
              if (activeTab !== 'Чати') {
                setNotification(latest);
                setTimeout(() => setNotification(null), 5000); 
              }
            }
          }
        })
        .catch(err => console.error("Помилка пушів:", err));
    };

    const interval = setInterval(checkNewMessages, 3000); 
    return () => clearInterval(interval);
  }, [userData, activeTab]);

  const HomeContent = () => (
    <>
      <header>
        <h2>Вітаю, {userData?.name || 'Користувач'}!</h2>
        <p>Ось ваш персоналізований профіль фізичної підготовки.</p>
      </header>
      <div className="profile-summary">
        <div className="summary-card main-info">
          <h3>Особиста інформація</h3>
          <p><strong>Електронна адреса:</strong> {userData?.email || 'Не вказано'}</p>
          <p><strong>Стать:</strong> {userData?.gender || 'Не вказано'}</p>
          <p><strong>Дата народження:</strong> {userData?.dob || userData?.birth_date || '—'}</p>
        </div>
        <div className="summary-card stats">
          <h3>Параметри</h3>
          <div className="stat-row">
            <span className="stat-label">Ріст:</span>
            <span className="stat-value">{userData?.height || '0'} см</span>
          </div>
          <div className="stat-row">
            <span className="stat-label">Вага:</span>
            <span className="stat-value">{userData?.weight || '0'} кг</span>
          </div>
        </div>
      </div>
      <div className="goal-overview">
        <div className="goal-card">
          <h4>Твоя головна мета</h4>
          <p className="highlight-text">{userData?.goal || 'Не обрано'}</p>
        </div>
        <div className="goal-card">
          <h4>Зона фокусування</h4>
          <p className="highlight-text">{userData?.targetZone || 'Не обрано'}</p>
        </div>
        <div className="goal-card">
          <h4>Активність</h4>
          <p className="highlight-text">{userData?.activity || 'Не обрано'}</p>
        </div>
      </div>
    </>
  );

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="logo-section fixed-logo">
          <h1>БАЛАНС</h1>
          <h2>ЖИТТЯ</h2>
        </div>
        <nav>
          {navItems.map((item, index) => (
            <div 
              key={index} 
              className={`nav-item ${activeTab === item.name ? 'active' : ''}`} 
              onClick={() => setActiveTab(item.name)}
            >
              <img src={item.icon} alt={item.name} />
              <span>{item.name}</span>
            </div>
          ))}
        </nav>
        <div className="nav-item logout" onClick={() => navigate('/')}>
          <img src="/images/logoutt.png" alt="Logout" />
          <span>Вийти</span>
        </div>
      </aside>

      <main className="main-content">
        {activeTab === 'Головна' && <HomeContent />}
        {activeTab === 'Споживання води' && <WaterTracker />}
        {activeTab === 'Вправи' && <Exercises />}
        {activeTab === 'Харчування' && <Nutrition />}
        {activeTab === 'Тренери' && (
  <Trainers 
    onOpenChat={(trainer) => {
      setSelectedCoachForChat(trainer); 
      setActiveTab('Чати');             
    }} 
  />
)}

{activeTab === 'Чати' && (
  <Chat 
    contacts={coaches || []} 
    title="Тренери" 
    initialContact={selectedCoachForChat} 
  />
)}
        {activeTab === 'AI Помічник' && <AIChat />}

        {}
        {!navItems.some(item => item.name === activeTab) && (
          <div style={{textAlign: 'center', marginTop: '100px'}}>
            <h2>Ця вкладка ще в розробці</h2>
          </div>
        )}
      </main>

      {}
      {notification && (
        <div className="notification-toast" onClick={() => { setActiveTab('Чати'); setNotification(null); }}>
          <div className="notif-avatar">
            <img src="/images/customer.png" alt="" style={{width: '100%'}} />
          </div>
          <div className="notif-content">
            <b>{notification.sender_email}</b>
            <p>{notification.text.substring(0, 35)}...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;