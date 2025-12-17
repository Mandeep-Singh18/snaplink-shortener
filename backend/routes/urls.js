const express = require('express');
const router = express.Router();
const fs = require('fs');
const Url = require('../models/Url');
const generateCode = require('../utils/generateCode');

// POST /api/shorten
router.post('/shorten', async (req, res) => {
    try {
        const { longUrl, customAlias, expiresInDays } = req.body;
        if (!longUrl) return res.status(400).json({ error: 'longUrl is required' });
        // Basic URL validation
        try {
            new URL(longUrl);
        } catch (err) {
            return res.status(400).json({ error: 'Invalid URL format. Must include http:// or https://' });
        }

        let code;
        if (customAlias) {
            // Check if alias exists
            const existing = await Url.findOne({ code: customAlias });
            if (existing) {
                return res.status(409).json({ error: 'Custom alias already in use' });
            }
            code = customAlias;
        } else {
            let unique = false;
            // simple collision check loop
            while (!unique) {
                code = generateCode();
                const existing = await Url.findOne({ code });
                if (!existing) unique = true;
            }
        }

        // Expiry calculation
        let expiresAt = null;
        if (expiresInDays) {
            const days = parseInt(expiresInDays);
            if (!isNaN(days) && days > 0) {
                const date = new Date();
                date.setDate(date.getDate() + days);
                expiresAt = date;
            }
        }

        // Construct shortUrl for response
        // In production, BASE_URL should be the domain e.g. https://shrt.com/s
        const baseUrl = process.env.BASE_URL || 'http://localhost:5000/s';
        const shortUrl = `${baseUrl}/${code}`;

        const newUrl = new Url({
            code,
            longUrl,
            shortUrl,
            customAlias: customAlias || null,
            expiresAt
        });

        await newUrl.save();

        res.status(201).json(newUrl);

    } catch (err) {
        console.error('Shorten Error:', err);
        try { fs.appendFileSync('server_error.log', `${new Date().toISOString()} - Shorten Error: ${err.message}\n`); } catch (e) { }
        res.status(500).json({ error: 'Server error' });
    }
});

// GET /api/url/:code -> Get stats/info
router.get('/url/:code', async (req, res) => {
    try {
        const url = await Url.findOne({ code: req.params.code });
        if (!url) return res.status(404).json({ error: 'Url not found' });
        res.json(url);
    } catch (err) {
        console.error('Get Info Error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
