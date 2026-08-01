const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// GET - Health Check
app.get('/', (req, res) => {
    res.json({ message: 'Server is running!' });
});

// POST - Chat Endpoint
app.post('/chat', (req, res) => {
    const { message } = req.body;
    console.log('Received:', message);

    if (!message) {
        return res.status(400).json({ error: 'Message is required' });
    }

    res.json({ 
        reply: `✅ You said: "${message}"`,
        status: 'success' 
    });
});

app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});