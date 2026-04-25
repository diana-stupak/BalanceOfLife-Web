import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../pages/UserContext'; 
import '../App.css';

const SignInPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const { updateUserData } = useUser();

  const handleSignIn = async () => {
    
    if (!email || !password) {
      alert("Будь ласка, введіть пошту та пароль");
      return;
    }

    setIsLoading(true);

    try {
      
      const response = await fetch('http://localhost:5001/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (response.ok) {
  updateUserData(result.user);
  
 
  if (result.role === 'coach') {
    navigate('/coach-dashboard'); 
  } else {
    navigate('/dashboard'); 
  }
} else {
  alert(result.error || "Не вдалося увійти");
}
    } catch (error) {
      console.error("Помилка при вході:", error);
      alert("Сервер не відповідає. Перевірте підключення.");
    } finally {
      setIsLoading(false);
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
          <label>Електронна адреса</label>
          <input 
            type="email" 
            placeholder="example@gmail.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div className="input-group">
          <label>Пароль</label>
          <input 
            type="password" 
            placeholder="********" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div className="auth-buttons" style={{ marginTop: 'auto' }}>
          <button 
            className="next-button" 
            onClick={handleSignIn}
            disabled={isLoading}
          >
            {isLoading ? 'Завантаження...' : 'Увійти ❯'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;