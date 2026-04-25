import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../pages/UserContext'; 
import '../App.css';

const ActivityPage = () => {
  const navigate = useNavigate();
  const { userData, updateUserData } = useUser(); 

  const activities = [
    "Вбільшості щодня",
    "Кілька разів на тиждень",
    "Кілька разів на місяць",
    "Ніколи"
  ];

  const handleActivitySelect = async (activityLevel) => {
  updateUserData({ activity: activityLevel }); 
  navigate('/success'); 
  };

  return (
    <div className="goal-bg activity-bg">
      <h1 className="goal-title">Як часто ви тренуєтесь?</h1>

      <div className="goals-list">
        {activities.map((item, index) => (
          <div 
            key={index} 
            className="goal-item" 
            onClick={() => handleActivitySelect(item)} 
          >
            <h3 style={{ fontWeight: 'normal' }}>{item}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityPage;