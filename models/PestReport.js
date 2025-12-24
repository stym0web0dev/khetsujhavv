const mongoose = require('mongoose');

const PestReportSchema = new mongoose.Schema({
    diagnosis: {
        type: String,
        required: true
    },
    confidence: {
        type: Number,
        required: true
    },
    remedy: {
        type: String,
        required: true
    },
    imageUrl: {
        type: String // Optional: store path if we were actually saving images
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('PestReport', PestReportSchema);
