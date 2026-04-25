import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../pages/UserContext';
import '../App.css';

const PersonalDataPage = () => {
  const { userData, updateUserData } = useUser(); 
  const navigate = useNavigate();

  
  const [name, setName] = useState('');
  const [gender, setGender] = useState('Жіноча');
  const [dob, setDob] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');

  
  const handleNext = async () => {
    
    if (!name || !dob || !height || !weight) {
      alert("Будь ласка, заповніть усі поля");
      return;
    }

    
    const registrationData = {
      email: userData.email,
      password: userData.password,
      name: name,
      gender: gender,
      birth_date: dob,
      height: height,
      weight: weight
    };

    try {
      
      const response = await fetch('http://localhost:5001/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(registrationData),
      });

      const result = await response.json();

      if (response.ok) {
        
        updateUserData({ 
          name, gender, dob, height, weight 
        }); 
        
        console.log("Користувача збережено в БД:", result);
        
        navigate('/goal'); 
      } else {
        alert("Помилка реєстрації: " + result.error);
      }
    } catch (error) {
      console.error("Помилка при з'єднанні з сервером:", error);
      alert("Не вдалося з'єднатися з сервером. Перевірте, чи запущено 'node index.js'");
    }
  };

  return (
    <div className="welcome-container">
      <div className="logo-section">
        <h1>БАЛАНС</h1>
        <h2>ЖИТТЯ</h2>
      </div>

      <div className="auth-card personal-data-card">
        <div className="input-group">
          <label>Введіть своє ім'я</label>
          <input 
            type="text" 
            placeholder="Ваше ім'я" 
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Оберіть стать</label>
          <div className="gender-selection" style={{ display: 'flex', gap: '20px', marginTop: '10px' }}>
            <label>
              <input 
                type="radio" 
                name="gender" 
                checked={gender === 'Чоловіча'} 
                onChange={() => setGender('Чоловіча')} 
              /> Чоловік
            </label>
            <label>
              <input 
                type="radio" 
                name="gender" 
                checked={gender === 'Жіноча'} 
                onChange={() => setGender('Жіноча')} 
              /> Жінка
            </label>
          </div>
        </div>

        <div className="input-group">
          <label>Оберіть дату вашого народження</label>
          <input 
            type="date" 
            className="icon-input date-icon" 
            value={dob}
            onChange={(e) => setDob(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Зріст (см)</label>
          <input 
            type="number" 
            placeholder="170" 
            className="icon-input height-icon" 
            value={height}
            onChange={(e) => setHeight(e.target. value)}
          />
        </div>

        <div className="input-group">
          <label>Вага (кг)</label>
          <input 
            type="number" 
            placeholder="60" 
            className="icon-input weight-icon" 
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>

        <button className="next-button" onClick={handleNext} style={{ marginTop: '20px' }}>
          Далі ❯
        </button>
      </div>
    </div>
  );
};

export default PersonalDataPage;