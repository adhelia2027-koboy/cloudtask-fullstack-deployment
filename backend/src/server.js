require('dotenv').config();
const express = require('express');
const cors = require('cors');
const client = require('prom-client');
const { pool, initDB } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

client.collectDefaultMetrics();
const httpRequestCounter = new client.Counter({
 name: 'cloudtask_http_requests_total',
 help: 'Total HTTP requests handled by CloudTask backend',
 labelNames: ['method', 'route', 'status']
});


app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
 res.on('finish', () => {
  httpRequestCounter.inc({ method: req.method, route: req.path, status: res.statusCode });
});
 next();
});


app.get('/api/health', async (req, res) => {
 try {
  await pool.query('SELECT 1');
  res.json({ status: 'ok', database: 'connected', service: 'cloudtask-backend' });
 } catch (error) {
  res.status(500).json({ status: 'error', message: error.message });
 }
});


app.get('/api/tasks', async (req, res) => {
 const result = await pool.query('SELECT * FROM tasks ORDER BY id DESC');
 res.json(result.rows);
});


app.post('/api/tasks', async (req, res) => {
 const title = String(req.body.title || '').trim();
 if (!title) return res.status(400).json({ message: 'Title is required' });
 const result = await pool.query('INSERT INTO tasks(title) VALUES($1) RETURNING *', [title]);
 res.status(201).json(result.rows[0]);
});


app.delete('/api/tasks/:id', async (req, res) => {
 await pool.query('DELETE FROM tasks WHERE id = $1', [req.params.id]);
 res.status(204).send();
});


app.get('/metrics', async (req, res) => {
 res.set('Content-Type', client.register.contentType);
 res.end(await client.register.metrics());
});


initDB()
 .then(() => app.listen(PORT, () => console.log(`Backend running on port ${PORT}`)))
 .catch((error) => {
  console.error('Failed to initialize database:', error);
  process.exit(1);
});
