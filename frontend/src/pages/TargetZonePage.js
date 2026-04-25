import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../pages/UserContext'; 
import '../App.css';

const TargetZonePage = () => {
  const navigate = useNavigate();
  const { userData, updateUserData } = useUser(); 

  const zones = [
    { id: 'arms', title: 'Руки', icon: '/images/arms.png' },
    { id: 'abs', title: 'Прес', icon: '/images/abs.png' },
    { id: 'back', title: 'Спина', icon: '/images/back.png' },
    { id: 'legs', title: 'Ноги', icon: '/images/leg.png' },
    { id: 'glutes', title: 'Сідниці', icon: '/images/glutes.png' }
  ];

  const handleZoneSelect = async (zoneTitle) => {
   
  updateUserData({ targetZone: zoneTitle }); // Оновили пам'ять
  navigate('/activity'); // Просто перейшли далі
  };

  return (
    <div className="goal-bg target-bg">
      <h1 className="goal-title">На якій частині тіла ви б сконцентрувалися?</h1>

      <div className="goals-list">
        {zones.map((zone) => (
          <div 
            key={zone.id} 
            className="goal-item zone-item" 
            onClick={() => handleZoneSelect(zone.title)} 
          >
            <img src={zone.icon} alt={zone.title} className="zone-icon-img" />
            <h3>{zone.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TargetZonePage;