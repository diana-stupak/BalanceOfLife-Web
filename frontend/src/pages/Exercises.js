import React, { useState } from 'react';
import '../App.css';

const Exercises = () => {
  const [searchTerm, setSearchTerm] = useState('');

  
  const allExercises = [
    { id: 1, title: "Тренування на ноги", zone: "ноги", videoId: "pMSnkuarQUY" },
    { id: 2, title: "Ефективні вправи на руки", zone: "руки", videoId: "OUPjqd55Mbg" },
    { id: 3, title: "Прес за кілька хвилин", zone: "прес", videoId: "FgunKLjGvV8" },
    { id: 4, title: "Здорова та міцна спина", zone: "спина", videoId: "39lC5ieuCuY" },
    { id: 5, title: "Комплекс для сідниць", zone: "сідниці", videoId: "8_Wa8ynhSA4" },
    { id: 6, title: "20-ти хвилинне кардіо", zone: "кардіо", videoId: "FeR-4_Opt-g" },
    { id: 7, title: "Тренування для схуднення", zone: "схуднення", videoId: "sAWHSQZ63Bw" },
    { id: 8, title: "Ідеальне тіло без набряків та зажимів", zone: "все тіло", videoId: "phssky6HJdM" },
    { id: 9, title: "Тренування стоячи на все тіло", zone: "все тіло", videoId: "TegU4h0E_uc" },
    { id: 10, title: "Тренування вдома на сідниці та животик", zone: "сідниці", videoId: "mkXvzdkxHuA" },
    { id: 11, title: "Фітнес на все тіло", zone: "фітнес", videoId: "oWlDHu5Zp-o" },
    { id: 12, title: "Силове антистрес тренування", zone: "силове", videoId: "D4mrMS_XAy8" }

  ];

  
  const filteredExercises = allExercises.filter(ex => 
    ex.zone.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ex.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="exercises-container">
      <header className="exercises-header">
        <h2>Відео-тренування</h2>
        <div className="search-box">
          <input 
            type="text" 
            placeholder="Яке тренування бажаєте обрати?" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="exercise-search-input"
          />
        </div>
      </header>

      <div className="exercises-grid">
        {filteredExercises.length > 0 ? (
          filteredExercises.map(ex => (
            <div key={ex.id} className="exercise-card">
              <div className="video-responsive">
                <iframe
                  width="100%"
                  height="200"
                  src={`https://www.youtube.com/embed/${ex.videoId}?hl=uk`}
                  title={ex.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="exercise-info">
                <h4>{ex.title}</h4>
                <span className="zone-badge">{ex.zone}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <p>На жаль, за запитом "{searchTerm}" нічого не знайдено.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Exercises;