import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from './UserContext'; 
import '../App.css';

const AuthPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { updateUserData } = useUser();

  const handleSignUp = () => {
    if (email && password) {
      updateUserData({ email, password }); 
      navigate('/personal-data'); 
    } else {
      alert("Будь ласка, заповніть пошту та пароль!");
    }
  };

  return (
    <div className="welcome-container">
      <div className="logo-section">
        <h1>БАЛАНС</h1>
        <h2>ЖИТТЯ</h2>
      </div>

      <div className="auth-card">
        <div className="input-group">
          <label>Введіть свою електронну адресу</label>
          <input 
            type="email" 
            placeholder="****************@gmail.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Створіть пароль</label>
          <input 
            type="password" 
            placeholder="********" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <p className="hint">Пароль має містити 8 символів без пропусків.</p>
        </div>

        <div className="auth-buttons">
          <button className="next-button" onClick={handleSignUp}>
            Зареєструватися ❯
          </button>
          <p className="or-text">або</p>
          <button className="next-button sign-in" onClick={() => navigate('/signin')}>
            Увійти ❯
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;