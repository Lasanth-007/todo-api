const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(morgan('dev'));           // Logging
app.use(express.json());          // Parse JSON bodies

// Routes
app.use('/api/todos', require('./routes/todo.routes'));

// Home route
app.get('/', (req, res) => {
    res.send('✅ TaskNode Todo API is running...');
});


app.use((req, res) => {
    res.status(404).json({ 
        success: false, 
        message: 'Route not found' 
    });
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
        console.log(`📍 Environment: ${process.env.NODE_ENV}`);
    });
};

startServer();
