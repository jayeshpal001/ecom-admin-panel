require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./config/db');

// Connect Database
connectDB();

const app = express();

// Security & Body Parser Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());

// Test API
app.get('/api/health', (req, res) => {
    res.json({ message: "Server is running perfectly" });
});

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

// Port configuration
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server initialized on port ${PORT}`);
});