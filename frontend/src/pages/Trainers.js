import React from 'react';
import '../App.css';

const Trainers = ({ onOpenChat }) => {
  const trainersData = [
    {
      id: 1,
      name: "Іван Острозький",
      role: "фітнес-тренер",
      email: "ivan.coach@gmail.com", 
      phone: "+380 957 563 725",
      photo: "/images/ostap.jpeg" 
    },
    {
      id: 2,
      name: "Наталія Кузьмич",
      role: "кросфіт-тренер",
      email: "nata.coach@gmail.com",
      phone: "+380 957 753 525",
      photo: "/images/nata.jpg"
    },
    {
      id: 3,
      name: "Тарас Чалий",
      role: "персональний-тренер",
      email: "taras.coach@gmail.com",
      phone: "+380 667 563 725",
      photo: "/images/timur.png"
    },
    {
      id: 4,
      name: "Андрій Дарків",
      role: "фітнес-тренер",
      email: "andryi.coach@gmail.com",
      phone: "+380 634 563 725",
      photo: "/images/taras.jpeg"
    },
    {
      id: 5,
      name: "Олександр Рева",
      role: "йога-інструктор",
      email: "sasha.coach@gmail.com",
      phone: "+380 503 124 556",
      photo: "/images/volod.png"
    },
    {
      id: 6,
      name: "Марія Соловей",
      role: "дієтолог",
      email: "mery.coach@gmail.com",
      phone: "+380 671 998 332",
      photo: "/images/anna.jpg"
    },
    {
      id: 7,
      name: "Дмитро Корж",
      role: "кросфіт-тренер",
      email: "dima.coach@gmail.com",
      phone: "+380 934 445 221",
      photo: "/images/ivan.jpg"
    },
    {
      id: 8,
      name: "Олена Кравчук",
      role: "пілатес-тренер",
      email: "olena.coach@gmail.com",
      phone: "+380 992 334 110",
      photo: "/images/vika.jpg"
    }
  ];

  return (
    <div className="trainers-container">
      <h2 className="trainers-title">Тренери</h2>
      <p style={{ color: '#666', marginTop: '-15px' }}>
        Оберіть наставника та напишіть йому, щоб розпочати консультацію.
      </p>
      
      <div className="trainers-list">
        {trainersData.map((trainer) => (
          <div key={trainer.id} className="trainer-card">
            <div className="trainer-photo-wrapper">
              <img 
                src={trainer.photo} 
                alt={trainer.name} 
                className="trainer-photo"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/150'; }} 
              />
            </div>
            
            <div className="trainer-info">
              <h3>{trainer.name}</h3>
              <p className="trainer-role">{trainer.role}</p>
              <p className="trainer-phone">{trainer.phone}</p>
            </div>
            
            {}
            <div 
              className="chat-icon-wrapper" 
              onClick={() => onOpenChat && onOpenChat(trainer)} 
              title={`Написати ${trainer.name}`}
              style={{ cursor: 'pointer' }}
            >
              <div className="chat-bubble">
                <div className="chat-tail"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Trainers;