// components/LoginForm.js
import { useState } from 'react';
import { useAuth } from './AuthContext';

export default function LoginForm() {
    // 1. Get the login function from our global state
    const { login } = useAuth();

    // 2. Local state for the inputs
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    // 3. Handle Form Submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); // Clear previous errors

        // Call the login function from AuthContext
        const success = await login(email, password);

        if (!success) {
            setError('Login failed');
            // Clear password on failure
            setPassword('');
        }
        // If success, AuthContext handles the redirect
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{ padding: '4px', fontSize: '0.8rem' }}
                />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{ padding: '4px', fontSize: '0.8rem' }}
                />
            </div>
            <button
                type="submit"
                style={{ padding: '4px 8px', fontSize: '0.8rem', cursor: 'pointer' }}
            >
                Login
            </button>
            {error && <span style={{ color: 'red', fontSize: '0.8rem', marginLeft: '5px' }}>!</span>}
        </form>
    );
}