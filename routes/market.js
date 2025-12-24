const express = require('express');
const router = express.Router();

// @route   GET /api/market
// @desc    Get Mock Market Prices
const { getCollection } = require('../utils/jsonDb');

// @route   GET /api/market
// @desc    Get Market Prices from DB
// @access  Public
router.get('/', (req, res) => {
    try {
        let marketData = getCollection('market');

        // Filter by city if provided
        if (req.query.city) {
            const cityFilter = req.query.city.toLowerCase();
            marketData = marketData.filter(item => item.city.toLowerCase() === cityFilter);
        }

        res.json({
            success: true,
            date: new Date().toISOString().split('T')[0],
            data: marketData,
            message: 'Live data from local JSON DB'
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});

module.exports = router;
