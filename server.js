require('dotenv').config();
const express = require('express');

const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize DB file
require('./utils/jsonDb');

const path = require('path');

// Serve static files from 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Base Route (API Check)
app.get('/api', (req, res) => {
    res.send('API is running...');
});

// Import Routes
const weatherRoutes = require('./routes/weather');
const pestRoutes = require('./routes/pest');
const marketRoutes = require('./routes/market');
const schemeRoutes = require('./routes/schemes');
const cropRoutes = require('./routes/crops');

app.use('/api/weather', weatherRoutes);
app.use('/api/pest', pestRoutes);
app.use('/api/market', marketRoutes);
app.use('/api/schemes', schemeRoutes);
app.use('/api/crops', cropRoutes);
app.use('/api/auth', require('./routes/auth'));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
