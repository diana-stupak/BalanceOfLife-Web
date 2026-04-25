const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
const PORT = 5001; 

app.use(cors());
app.use(express.json());


const db = new sqlite3.Database('./database.sqlite', (err) => {
  if (err) {
    console.error("Помилка БД: " + err.message);
  } else {
    console.log('Підключено до бази даних SQLite.');
    
    db.serialize(() => {
      db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT, 
        email TEXT UNIQUE, 
        password TEXT, 
        gender TEXT, 
        birth_date TEXT, 
        weight REAL, 
        height REAL, 
        goal_water REAL
      )`);
      
      db.run(`CREATE TABLE IF NOT EXISTS user_goals_summary (
        id INTEGER PRIMARY KEY AUTOINCREMENT, 
        email TEXT UNIQUE, 
        fitness_goal TEXT, 
        target_zone TEXT, 
        activity_level TEXT,
        FOREIGN KEY (email) REFERENCES users(email)
      )`);
    });
  }
});

app.post('/api/register', (req, res) => {
  const { name, email, password, gender, birth_date, weight, height } = req.body;
  const goalWater = (parseFloat(weight) * 0.04).toFixed(1);
  
  const sql = `INSERT INTO users (name, email, password, gender, birth_date, weight, height, goal_water) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
  
  db.run(sql, [name, email, password, gender, birth_date, weight, height, goalWater], function(err) {
    if (err) {
      console.log("РЕАЛЬНА ПОМИЛКА БАЗИ:", err.message); 
      return res.status(400).json({ error: "Email вже існує або дані некоректні" });
    }
    res.json({ status: 'success' });
  });
});


app.post('/api/login', (req, res) => {
  const { email, password } = req.body;


  const userSql = `
    SELECT u.*, s.fitness_goal, s.target_zone, s.activity_level 
    FROM users u
    LEFT JOIN user_goals_summary s ON u.email = s.email
    WHERE u.email = ? AND u.password = ?`;
  
  db.get(userSql, [email, password], (err, userRow) => {
    if (err) return res.status(500).json({ error: err.message });
    
    if (userRow) {
      
      return res.json({ 
        status: 'success', 
        role: 'user',
        user: {
          name: userRow.name,
          email: userRow.email,
          gender: userRow.gender,
          birth_date: userRow.birth_date,
          weight: userRow.weight,
          height: userRow.height,
          goal_water: userRow.goal_water,
          goal: userRow.fitness_goal,
          targetZone: userRow.target_zone,
          activity: userRow.activity_level
        } 
      });
    }

    
    const coachSql = `SELECT * FROM coaches WHERE email = ? AND password = ?`;
    
    db.get(coachSql, [email, password], (err, coachRow) => {
      if (err) return res.status(500).json({ error: err.message });

      if (coachRow) {
        
        return res.json({
          status: 'success',
          role: 'coach',
          user: {
            id: coachRow.id,
            name: coachRow.name,
            email: coachRow.email,
            specialization: coachRow.specialization
          }
        });
      }

      
      res.status(401).json({ error: "Неправильний email або пароль" });
    });
  });
});


app.post('/api/save-final-summary', (req, res) => {
  const { email, goal, targetZone, activity } = req.body;
  const sql = `INSERT OR REPLACE INTO user_goals_summary (email, fitness_goal, target_zone, activity_level) VALUES (?, ?, ?, ?)`;
  
  db.run(sql, [email, goal, targetZone, activity], function(err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ status: 'success' });
  });
});



app.get('/api/water/:email', (req, res) => {
  const { email } = req.params;
  const sql = "SELECT date, consumed FROM water_logs WHERE email = ?";
  db.all(sql, [email], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows || []);
  });
});


app.post('/api/water/update', (req, res) => {
  const { email, date, consumed, goal } = req.body;
  const sql = `
    INSERT INTO water_logs (email, date, consumed, goal) 
    VALUES (?, ?, ?, ?)
    ON CONFLICT(email, date) DO UPDATE SET consumed = excluded.consumed`;

  db.run(sql, [email, date, consumed, goal], function(err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ status: 'success' });
  });
});

app.post('/api/ai-chat', (req, res) => {
  const { message } = req.body;
  const msg = message.toLowerCase();
  let reply = "Цікаве питання! Як твій AI-помічник, я раджу зосередитись на регулярності тренувань та збалансованому харчуванні.";

  
  if (msg.includes("воду")) reply = "Вода — це основа метаболізму. Твоя норма розрахована в профілі, намагайся її дотримуватись!";
  if (msg.includes("привіт")) reply = "Привіт! Я готовий допомогти тобі стати кращою версією себе. Що тебе цікавить?";
  if (msg.includes("схуднути")) reply = "Для схуднення важливо мати дефіцит калорій та займатися кардіо-вправами 3-4 рази на тиждень.";
  if (msg.includes("м'язи") || msg.includes("мязи")) reply = "Для росту м'язів потрібно їсти більше білка та робити силові вправи з вагою.";

  
  setTimeout(() => {
    res.json({ reply });
  }, 1000);
});

app.get('/api/admin/users', (req, res) => {
  const sql = `
    SELECT 
      u.name, 
      u.email, 
      u.birth_date, 
      u.weight, 
      u.height, 
      u.goal_water,
      s.fitness_goal,
      s.target_zone
    FROM users u
    LEFT JOIN user_goals_summary s ON u.email = s.email
  `;
  
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});


app.post('/api/messages/send', (req, res) => {
  const { sender_email, receiver_email, text } = req.body;
  const sql = "INSERT INTO messages (sender_email, receiver_email, text) VALUES (?, ?, ?)";
  db.run(sql, [sender_email, receiver_email, text], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ status: 'success', id: this.lastID });
  });
});


app.get('/api/messages/:user1/:user2', (req, res) => {
  const { user1, user2 } = req.params;
  const sql = `
    SELECT * FROM messages 
    WHERE (sender_email = ? AND receiver_email = ?) 
       OR (sender_email = ? AND receiver_email = ?)
    ORDER BY timestamp ASC`;
  db.all(sql, [user1, user2, user2, user1], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});


app.get('/api/messages/all/:email', (req, res) => {
  const email = req.params.email;
  const sql = "SELECT * FROM messages WHERE sender_email = ? OR receiver_email = ?";
  db.all(sql, [email, email], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/messages/read', (req, res) => {
  const { sender_email, receiver_email } = req.body;
  const sql = "UPDATE messages SET is_read = 1 WHERE sender_email = ? AND receiver_email = ? AND is_read = 0";
  db.run(sql, [sender_email, receiver_email], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: true });
  });
});

app.get('/api/admin/coaches', (req, res) => {
  const sql = "SELECT id, name, email, specialization FROM coaches"; 
  
  db.all(sql, [], (err, rows) => {
    if (err) {
      console.error("Помилка БД:", err.message);
      return res.status(500).json({ error: err.message });
    }
    console.log("Знайдено тренерів:", rows.length);
    res.json(rows);
  });
});

app.listen(PORT, () => console.log(`Сервер працює на порту ${PORT}`));