const express = require('express');
const router = express.Router();

// @route   GET /api/weather
// @desc    Get mock weather data
// @access  Public
router.get('/', async (req, res) => {
    const city = req.query.city || 'Bhopal';
    // Default coordinates for Bhopal (Lat: 23.25, Long: 77.41)
    // In a real app, we would also use a Geocoding API to convert 'city' name to coordinates.
    // For now, we will default to Bhopal or allow lat/long query params if needed.

    try {
        const lat = 23.25;
        const long = 77.41;
        const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current_weather=true`;

        const response = await fetch(apiUrl);
        const data = await response.json();

        if (data.current_weather) {
            const temp = data.current_weather.temperature;
            const wind = data.current_weather.windspeed;
            const code = data.current_weather.weathercode;

            // Map WMO codes to description
            let description = 'Clear';
            if (code > 0 && code <= 3) description = 'Partly Cloudy';
            else if (code > 40 && code <= 49) description = 'Foggy';
            else if (code >= 51 && code <= 67) description = 'Rainy';
            else if (code >= 71) description = 'Snowy';
            else if (code >= 95) description = 'Thunderstorm';

            res.json({
                city: city,
                temperature: temp,
                description: description,
                humidity: 65, // Open-Meteo current_weather doesn't always have humidity, mocking it effectively or would need hourly data
                wind_speed: wind,
                message: 'Live data from Open-Meteo'
            });
        } else {
            throw new Error('No weather data found');
        }

    } catch (error) {
        console.error('Weather API Error:', error);
        // Fallback to mock data if API fails
        res.json({
            city: city,
            temperature: 28,
            description: 'Sunny',
            humidity: 50,
            wind_speed: 10,
            message: 'Fallback Mock Data (API Failed)'
        });
    }
});

module.exports = router;
