const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const USERS = [{ username: 'a', password: 'a' }];

app.post('/signup', (req, res) => {
    const { username, password } = req.body;
    if (USERS.find(u => u.username === username)) {
        return res.status(409).json({ error: 'Username already exists' });
    }
    USERS.push({ username, password });
    res.json({ message: 'Signup successful' });
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const user = USERS.find(u => u.username === username && u.password === password);
    if (user) {
        res.json({ token: 'fake-jwt-token' });
    } else {
        res.status(401).json({ error: 'Invalid credentials' });
    }
});

app.listen(4000, () => console.log('API running on port 4000'));