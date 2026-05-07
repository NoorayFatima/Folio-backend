const express = require('express');
const mongoose = require('mongoose');
const resourceRoutes = require('./routes/resourceRoutes');
const authRoutes = require('./routes/authRoutes');
const cors = require('cors');
require('dotenv').config();

const app = express();

// 1. Middleware (Register these FIRST)
app.use(express.json());
app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE']
}));

// 2. Routes (Register these SECOND)
app.use('/api/auth', authRoutes);
app.use('/api/resources', resourceRoutes);

// 3. Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connection successful'))
    .catch((err) => console.log('MongoDB connection failed:', err));

// 4. Global Error Handler (BEFORE Listen)
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    message: err.message || 'Internal server error',
    status: err.status || 500
  });
});

// 5. 404 Handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// 6. Start Server (Listen LAST)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));