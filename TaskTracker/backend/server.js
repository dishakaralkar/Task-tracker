const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
  res.send('API working 🚀');
});



app.get('/tasks', (req, res) => {
  db.query('SELECT * FROM tasks', (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});


app.post('/tasks', (req, res) => {
  const { title } = req.body;

  db.query(
    'INSERT INTO tasks (title) VALUES (?)',
    [title],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send('Task added');
    }
  );
});


app.delete('/tasks/:id', (req, res) => {
  const { id } = req.params;

  db.query(
    'DELETE FROM tasks WHERE id = ?',
    [id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send('Task deleted');
    }
  );
});


app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});

