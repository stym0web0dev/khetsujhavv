const express = require('express');
const router = express.Router();

// @route   POST /api/pest
// @desc    Mock Pest Detection
// @access  Public
const { insertItem, getCollection } = require('../utils/jsonDb');

// @route   POST /api/pest
// @desc    Analyze Pest and Save Report
// @access  Public
router.post('/', (req, res) => {
    // Get diagnosis from frontend (ML model)
    const { diagnosis, confidence } = req.body;

    // Simple remedy lookup (mock logic for demo of ML integration)
    let remedy = 'Consult an agricultural expert for specific advice.';

    if (diagnosis) {
        const lowerDiag = diagnosis.toLowerCase();
        if (lowerDiag.includes('beetle')) remedy = 'Use Neem Oil or appropriate insecticide.';
        else if (lowerDiag.includes('worm')) remedy = 'Apply biological control agents like Bacillus thuringiensis.';
        else if (lowerDiag.includes('rust')) remedy = 'Apply fungicides and ensure proper drainage.';
        else if (lowerDiag.includes('blight')) remedy = 'Remove infected leaves and apply copper-based fungicides.';
        else if (lowerDiag.includes('healthy')) remedy = 'Keep monitoring regularly.';
        else remedy = `No specific remedy found for ${diagnosis}. Ensure good soil health.`;
    } else {
        // Fallback if no diagnosis
        diagnosis = 'Unknown';
        remedy = 'Please try scanning again with a clearer image.';
    }

    try {
        const newReport = {
            diagnosis: diagnosis,
            confidence: confidence || "0.00",
            remedy: remedy
        };

        const savedReport = insertItem('pest_reports', newReport);

        res.json({
            success: true,
            diagnosis: savedReport.diagnosis,
            confidence: savedReport.confidence,
            remedy: savedReport.remedy,
            message: 'Diagnosis saved to database.'
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});

// @route   GET /api/pest/history
// @desc    Get recent pest reports
// @access  Public
router.get('/history', (req, res) => {
    try {
        const reports = getCollection('pest_reports').reverse().slice(0, 5);
        res.json({ success: true, count: reports.length, data: reports });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});

module.exports = router;
