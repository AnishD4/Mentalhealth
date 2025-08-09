import React, { useState } from 'react';

function App() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    async function handleSignup(e) {
        e.preventDefault();
        const res = await fetch('http://localhost:4000/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        if (res.ok) {
            setMessage('Signup successful');
        } else {
            setMessage(data.error);
        }
    }

    async function handleLogin(e) {
        e.preventDefault();
        const res = await fetch('http://localhost:4000/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        if (res.ok) {
            setMessage('Login successful! Token: ' + data.token);
        } else {
            setMessage(data.error);
        }
    }

    return (
        <div style={{ maxWidth: 400, margin: 'auto', padding: 20 }}>
            <h2>Mood Tracker Login / Signup</h2>
            <form>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    style={{ display: 'block', marginBottom: 10, width: '100%' }}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    style={{ display: 'block', marginBottom: 10, width: '100%' }}
                />
                <button onClick={handleLogin} type="button" style={{ marginRight: 10 }}>
                    Login
                </button>
                <button onClick={handleSignup} type="button">
                    Signup
                </button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
}

export default App;