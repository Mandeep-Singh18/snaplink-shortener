require('dotenv').config();
const fs = require('fs');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Url = require('./models/Url');
const urlRoutes = require('./routes/urls');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
// Use local mongo by default if env not set, but user mentioned Atlas.
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/urlshortener';
mongoose.connect(mongoUri)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => {
        console.error('MongoDB Connection Error:', err);
        try { fs.appendFileSync('server_error.log', `${new Date().toISOString()} - Mongo Connect Error: ${err.message}\n`); } catch (e) { }
    });

// Routes
app.use('/api', urlRoutes);

// Redirect Handler (The short access point)
app.get('/s/:code', async (req, res) => {
    try {
        const { code } = req.params;
        const url = await Url.findOne({ code });

        if (!url) {
            return res.status(404).send('<h3>URL not found or expired</h3>');
        }

        // Increment clicks
        url.clicks += 1;
        url.lastAccessedAt = new Date();
        await url.save();

        return res.redirect(url.longUrl);
    } catch (err) {
        console.error('Redirect Error:', err);
        res.status(500).send('Server error');
    }
});

// Root
app.get('/', (req, res) => {
    res.send('URL Shortener API is running');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
