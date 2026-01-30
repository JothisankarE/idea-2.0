const mongoose = require('mongoose');

const sensorSchema = new mongoose.Schema({
    binId: { type: String, required: true },
    fillLevel: { type: Number, required: true }, // Percentage full or distance
    weight: { type: Number, required: true }, // in kg
    humidity: { type: Number, required: true }, // percentage
    temperature: { type: Number, required: true }, // Celsius
    personDistance: { type: Number }, // cm or m
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SensorData', sensorSchema);
