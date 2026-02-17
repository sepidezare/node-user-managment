const express = require('express');
const dotenv = require('dotenv');
const connectDatabase = require('./config/database');
const userRoutes = require('./routes/userRoutes');

dotenv.config();

const app = express();

connectDatabase();

app.use(express.json());

app.get('/test', (req, res) => {
  res.json({ message: 'Test route working' });
});

app.use('/api', userRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'User Management API is running' });
});

app.use((err, req, res, next) => {
  console.error('Error occurred:', err);
  
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal server error'
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});