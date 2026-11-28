const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();

// 1. Middlewares
app.use(cors());
app.use(express.json());

// 2. Serve the 'public' folder where your index.html lives
app.use(express.static(path.join(__dirname, 'public')));

// 3. Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/kalyanTravels')
    //.then(() => console.log('✅ Connected to MongoDB'))//
    //.catch(err => console.log('❌ DB Error:', err));//
    //mongoose.connect(myCloudLink)//
    .then(() => console.log("✅ IT WORKS! Connected from any device."))
    .catch(err => console.log("❌ Error:", err));

// 4. Database Schema
const Booking = mongoose.model('Booking', new mongoose.Schema({
    passengerName: String,
    email: String,
    route: String,
    seats: [Number],
    totalAmount: Number,
    date: { type: Date, default: Date.now }
}));

// 5. API Endpoint for Booking
app.post('/api/book', async (req, res) => {
    try {
        const newBooking = new Booking(req.body);
        await newBooking.save();
        res.status(200).send({ success: true });
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
});

// 6. Force Home Page to load index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 7. START SERVER (Fixed for Mobile access)
// Adding '0.0.0.0' allows other devices on your Wi-Fi to connect
const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server is LIVE!`);
    console.log(`🏠 On this laptop: http://localhost:${PORT}`);
    console.log(`📱 On your mobile: http://10.117.183.139:3000${PORT})`);
    
});