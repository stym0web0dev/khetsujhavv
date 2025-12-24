const express = require('express');
const router = express.Router();
const { getCollection } = require('../utils/jsonDb');

// @route   GET /api/crops
// @desc    Get all crops
// @access  Public
router.get('/', (req, res) => {
    try {
        const crops = getCollection('crops');
        res.json({ success: true, count: crops.length, data: crops });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});

module.exports = router;
