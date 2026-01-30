const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const SensorData = require('../models/SensorData');

// In-memory store callback for when MongoDB is not connected
let memoryStore = [];

// Helper to check DB status
const isDbConnected = () => mongoose.connection.readyState === 1;

// Simulation Data Generator
router.get('/simulate', async (req, res) => {
    // Generate random data
    const newRecord = {
        binId: 'bin-001',
        fillLevel: Math.floor(Math.random() * 100),
        weight: Number((Math.random() * 5).toFixed(2)),
        humidity: Math.floor(Math.random() * (80 - 40) + 40),
        temperature: Math.floor(Math.random() * (35 - 20) + 20),
        personDistance: Math.floor(Math.random() * 200),
        timestamp: new Date()
    };

    if (isDbConnected()) {
        try {
            const data = new SensorData(newRecord);
            await data.save();
            return res.json(data);
        } catch (err) {
            return res.status(500).json({ error: err.message });
        }
    } else {
        // Fallback to memory
        memoryStore.push(newRecord);
        // Keep memory store defined size
        if (memoryStore.length > 50) memoryStore.shift();
        return res.json(newRecord);
    }
});

// Get latest data
router.get('/data', async (req, res) => {
    try {
        let current, history;

        if (isDbConnected()) {
            current = await SensorData.findOne().sort({ timestamp: -1 });
            history = await SensorData.find().sort({ timestamp: -1 }).limit(20);

            // Convert history to plain objects usually, but mongoose docs are fine
            if (history) history = history.reverse();
        } else {
            // Memory Fallback
            if (memoryStore.length === 0) {
                current = null;
                history = [];
            } else {
                current = memoryStore[memoryStore.length - 1];
                // Get last 20 reversed (oldest to newest)
                history = memoryStore.slice(-20);
            }
        }

        // Default data if system is empty
        if (!current) {
            return res.json({
                current: {
                    fillLevel: 45,
                    weight: 2.5,
                    humidity: 60,
                    temperature: 28,
                    personDistance: 120
                },
                history: []
            });
        }

        res.json({
            current,
            history
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Post new data
router.post('/data', async (req, res) => {
    const rawData = {
        binId: req.body.binId || 'bin-001',
        fillLevel: req.body.fillLevel,
        weight: req.body.weight,
        humidity: req.body.humidity,
        temperature: req.body.temperature,
        personDistance: req.body.personDistance,
        timestamp: new Date()
    };

    if (isDbConnected()) {
        const data = new SensorData(rawData);
        try {
            const saved = await data.save();
            res.status(201).json(saved);
        } catch (err) {
            res.status(400).json({ message: err.message });
        }
    } else {
        memoryStore.push(rawData);
        if (memoryStore.length > 50) memoryStore.shift();
        res.status(201).json(rawData);
    }
});

module.exports = router;
