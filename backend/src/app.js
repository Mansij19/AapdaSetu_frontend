
const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());

// Health check API
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'AapdaSetu Backend is running!'
    });
});

// API health route
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        status: 'Healthy',
        service: 'AapdaSetu API'
    });
});

module.exports = app;

