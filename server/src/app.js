const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const { protect } = require('./middleware/authMiddleware');
const { getFarm } = require('./controllers/farmController');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/cattle', require('./routes/cattleRoutes'));
app.use('/api/health', require('./routes/healthRoutes'));
app.use('/api/milk', require('./routes/milkRoutes'));
app.use('/api/inventory', require('./routes/inventoryRoutes'));
app.use('/api/finance', require('./routes/transactionRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));
app.use('/api/farm', require('./routes/farmRoutes'));
app.get('/api/farms', protect, getFarm);

// Test Route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Cattle Farm Management API' });
});

module.exports = app;
