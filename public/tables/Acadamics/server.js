const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware to handle data
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json()); // JSON data va purinjikka
app.use(express.static('public')); // Static files

// Home page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// --- NEW: Data Submit Panna Intha Route Work Aagum ---
app.post('/submit-report', (req, res) => {
    console.log("---------------------------------");
    console.log("Macha! New Report Received 📝");
    console.log("Report Type:", req.body.reportType);
    console.log("Data:", req.body.data);
    console.log("---------------------------------");

    // Send success message back to frontend
    res.json({ message: "Super Macha! Report Submitted Successfully via Server." });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server ready macha! Go to http://localhost:${PORT}`);
});