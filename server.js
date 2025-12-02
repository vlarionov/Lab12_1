const express = require('express');
const path = require('path');

const app = express();

const PORT = 4000;

// Provide an absolute path to send a file
// path.join(__dirname, 'public/index.html')
app.use(express.static(path.join(__dirname, 'public')))

// Define a route handler for GET requests to the root URL ('/')
app.get('/', (req, res) => {
    res.send('Hello, World!');
    console.log('wuhhhhh')
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contact.html'));
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});