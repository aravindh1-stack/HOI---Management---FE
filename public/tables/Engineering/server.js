const express = require('express');
const app = express();
const path = require('path');

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

// FIX: Force specific folder for images
app.use(express.static(path.join(__dirname, 'public')));
app.use('/images', express.static(path.join(__dirname, 'public/images')));

app.get('/', (req, res) => {
    res.render('index'); 
});

// --- Updated Submit Route ---
app.post('/submit', (req, res) => {
    console.log("Data Received:", req.body);
    
    // Pazhaya res.send(...) eduthutu idhai podu:
    res.render('success'); 
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});