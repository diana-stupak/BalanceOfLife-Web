import React from 'react';
import '../App.css';

const WelcomePage = ({ onNext }) => {
  return (
    <div className="welcome-container">
      <div className="logo-section">
        <h1>БАЛАНС</h1>
        <h2>ЖИТТЯ</h2>
      </div>

      <div className="cards-container">
        <div className="card">
          {}
          <img src="/images/train.png" alt="Train" />
          <p>У здоровому тілі — здоровий дух.</p>
        </div>
        
        <div className="card">
          {}
          <img src="/images/food.png" alt="Eat" />
          <p>Ти — це те, що ти їси.</p>
        </div>

        <div className="card">
          {}
          <img src="/images/water.png" alt="Drink" />
          <p>Вода — це здоров'я, сила та довголіття.</p>
        </div>
      </div>

      <button className="next-button" onClick={onNext}>Почнімо ❯</button>
    </div>
  );
};

export default WelcomePage;