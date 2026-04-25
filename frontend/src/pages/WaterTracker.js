import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import { useUser } from '../pages/UserContext';
import 'react-calendar/dist/Calendar.css';
import '../App.css';

const WaterTracker = () => {
  const { userData } = useUser();
  const [date, setDate] = useState(new Date());
  const [amount, setAmount] = useState(0);
  const [message, setMessage] = useState(null);
  const [showHistory, setShowHistory] = useState(false);
  const [waterHistory, setWaterHistory] = useState({});

  const weight = parseFloat(userData?.weight) || 50;
  const goalWater = (0.04 * weight).toFixed(1);

  const formatDate = (d) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  
  useEffect(() => {
    if (userData.email) {
      fetch(`http://localhost:5001/api/water/${userData.email}`)
        .then(res => res.json())
        .then(data => {
          
          const historyMap = {};
          data.forEach(log => {
            historyMap[log.date] = log.consumed;
          });
          setWaterHistory(historyMap);
          
          
          const todayKey = formatDate(date);
          if (historyMap[todayKey]) setAmount(historyMap[todayKey]);
        })
        .catch(err => console.error("Помилка завантаження історії води:", err));
    }
  }, [userData.email]);

  
  const handleDone = async () => {
    const dateKey = formatDate(date);
    
    
    setWaterHistory(prev => ({ ...prev, [dateKey]: amount }));

    
    try {
      await fetch('http://localhost:5001/api/water/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: userData.email,
          date: dateKey,
          consumed: amount,
          goal: goalWater
        }),
      });
    } catch (err) {
      console.error("Не вдалося зберегти воду в БД:", err);
    }

    if (amount >= goalWater) {
      setMessage('success');
    } else {
      setMessage('warning');
    }
  };

  const handleCancel = () => {
    setAmount(0);
    setMessage(null);
  };

  const handleDateClick = (selectedDate) => {
    setDate(selectedDate);
    const dateKey = formatDate(selectedDate);
    
    if (waterHistory[dateKey] !== undefined) {
      setAmount(waterHistory[dateKey]); 
      setShowHistory(true);
    } else {
      setAmount(0);
      setShowHistory(false);
    }
  };

  
  return (
    <div className="water-tracker-container">
      <div className="calendar-section">
        <Calendar
          onClickDay={handleDateClick}
          value={date}
          locale="uk-UA"
          next2Label={null}
          prev2Label={null}
          formatShortWeekday={(locale, date) => 
            ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'НД'][date.getDay() === 0 ? 6 : date.getDay() - 1]
          }
        />
      </div>

      <div className="water-info">
        <p className="water-calculation-text">
          Відповідно до вашої ваги, вам слід пити <br />
          <strong>{goalWater} літрів води ЩОДНЯ!</strong>
        </p>

        <div className="slider-container">
          <h3 className="slider-label">Скільки води ви випили сьогодні?</h3>
          <div className="range-wrapper">
            <div className="range-value-popup" style={{ left: `${(amount / goalWater) * 100}%` }}>
              {amount}
            </div>
            <input
              type="range"
              min="0"
              max={goalWater}
              step="0.1"
              value={amount}
              onChange={(e) => setAmount(parseFloat(e.target.value))}
              className="water-range-input"
              style={{
                background: `linear-gradient(to right, #4DD0E1 ${(amount / goalWater) * 100}%, #e0e0e0 ${(amount / goalWater) * 100}%)`
              }}
            />
            <div className="range-limits"><span>0</span><span>{goalWater}</span></div>
          </div>
        </div>

        {message && (
          <div className={`status-message ${message === 'success' ? 'msg-green' : 'msg-red'}`}>
            <button className="close-msg" onClick={() => setMessage(null)}>x</button>
            <p>
              {message === 'success' 
                ? "Чудова робота! Ви досягли своєї щоденної мети споживання води!" 
                : "Схоже, ви сьогодні випили недостатньо води! Підтримуйте баланс!"}
            </p>
          </div>
        )}

        {showHistory && (
          <div className="history-modal-overlay">
            <div className="history-modal">
              <button className="close-history" onClick={() => setShowHistory(false)}>×</button>
              <div className="history-content">
                <span className="drop-icon">💧</span>
                <p>Ваш результат за {date.toLocaleDateString('uk-UA')}:</p>
                <h3>Ви випили {waterHistory[formatDate(date)]} л води</h3>
              </div>
            </div>
          </div>
        )}

        {!message && !showHistory && (
          <div className="water-actions">
            <button className="btn-done" onClick={handleDone}>готово!</button>
            <button className="btn-cancel" onClick={handleCancel}>скасувати</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default WaterTracker;