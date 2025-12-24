const mongoose = require('mongoose');

const MarketDataSchema = new mongoose.Schema({
    crop: {
        type: String,
        required: true
    },
    market: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    change: {
        type: String, // e.g., "+2%", "-5%"
        default: "0%"
    },
    date: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('MarketData', MarketDataSchema);
