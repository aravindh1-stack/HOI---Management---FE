const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/submit', (req, res) => {
    console.log("--- New Report Received ---");
    console.log(req.body); // Terminal la data print aagum
    res.send(`
        <h1 style="color:green; text-align:center; margin-top:50px;">
            Report Submitted Successfully! ✅
        </h1>
        <p style="text-align:center;"><a href="/">Go Back</a></p>
    `);
});

// Start Server
app.listen(PORT, () => {
    console.log(`Macha! Server ready at http://localhost:${PORT}`);
});