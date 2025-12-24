const express = require('express');
const router = express.Router();
const { getCollection } = require('../utils/jsonDb');

// @route   GET /api/schemes
// @desc    Get all government schemes
// @access  Public
router.get('/', (req, res) => {
    try {
        const schemes = getCollection('schemes');
        res.json({ success: true, count: schemes.length, data: schemes });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});

module.exports = router;
