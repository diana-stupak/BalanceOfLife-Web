import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../pages/UserContext'; 
import '../App.css';

const GoalPage = () => {
  const navigate = useNavigate();
  const { updateUserData } = useUser(); 

  const goals = [
    {
      id: 'lose-weight',
      title: 'Схуднення',
      desc: 'Зосередження на кардіо та високоінтенсивних тренуваннях, щоб спалювати максимум жиру'
    },
    {
      id: 'keep-fit',
      title: 'Підтримання форми',
      desc: `Поєднання кардіо та силових тренувань для підтримки здоров'я серцево-судинної системи`
    },
    {
      id: 'build-muscle',
      title: `Нарощення м'язів`,
      desc: `Максимізувати кількість повторень у зонах, на які ви зосереджені, щоб розвивати м'язову масу`
    }
  ];

  
  const handleGoalSelect = (goalTitle) => {
    updateUserData({ goal: goalTitle });
    navigate('/target-zone'); 
  };

  return (
    <div className="welcome-container goal-bg">
      <h1 className="goal-title">Яка у Вас ціль?</h1>

      <div className="goals-list">
        {goals.map((goal) => (
          <div 
            key={goal.id} 
            className="goal-item" 
            onClick={() => handleGoalSelect(goal.title)} 
          >
            <h3>{goal.title}</h3>
            <p>{goal.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GoalPage;