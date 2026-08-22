require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./config/db');

// Connect Database
connectDB();

const app = express();

// Security Middleware
app.use(helmet());

app.use(cors({origin: true}));

// Body Parser
app.use(express.json());

// Test API
app.get('/api/health', (req, res) => {
    res.json({ message: "Server is running perfectly" });
});

// Routes
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

// Port configuration
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server initialized on port ${PORT}`);
});