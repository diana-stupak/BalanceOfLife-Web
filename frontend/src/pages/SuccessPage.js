import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../pages/UserContext'; 
import '../App.css';

const SuccessPage = () => {
  const navigate = useNavigate();
  const { userData } = useUser(); 

  const handleStart = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/save-final-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: userData.email,
          goal: userData.goal,
          targetZone: userData.targetZone,
          activity: userData.activity
        }),
      });

      if (response.ok) {
        console.log("Всі дані збережено в summary!");
        navigate('/dashboard'); 
      } else {
        alert("Помилка при збереженні плану.");
      }
    } catch (error) {
      console.error("Сервер вимкнений:", error);
      navigate('/dashboard');
    }
  };

  return (
    <div className="welcome-container success-container">
      <div className="success-header">
        <img src="/images/check.png" alt="Check" className="success-check" />
        <h1>Чудово!</h1>
      </div>

      <div className="success-content">
        <p>
          Ми спробуємо підібрати <strong>тренування</strong> для Вас,<br />
          запропонувати <strong>корисні страви</strong> і будемо відслідковувати <br />ваш щоденний раціон <strong>споживання води</strong>.
        </p>
        <p className="success-footer">
          Ми віримо у Вас і допоможемо досягти <br />
          поставленої цілі!
        </p>
      </div>

      <button className="next-button start-btn" onClick={handleStart}>
        Почнімо ❯
      </button>
    </div>
  );
};

export default SuccessPage;