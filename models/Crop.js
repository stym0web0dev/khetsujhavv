const mongoose = require('mongoose');

const CropSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    soil_type: {
        type: String,
        required: true
    },
    season: {
        type: String, // e.g., "Kharif", "Rabi"
        required: true
    },
    advice: {
        type: String
    },
    imageUrl: {
        type: String
    }
});

module.exports = mongoose.model('Crop', CropSchema);
