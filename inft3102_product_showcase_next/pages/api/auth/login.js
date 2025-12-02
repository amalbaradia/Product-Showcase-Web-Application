// pages/api/auth/login.js
import { signToken, setHttpOnlyCookie } from '../../../lib/auth';

// Load the mock users from .env.local
const MOCK_USERS = JSON.parse(process.env.MOCK_USERS || '[]');

export default function handler(req, res) {
    // Only allow POST requests
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    const { email, password } = req.body;

    // 1. Check if the user exists in our mock list
    const user = MOCK_USERS.find(u => u.email === email && u.password === password);

    if (!user) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    // 2. Create the digital ID with their email and role
    const token = signToken({ email: user.email, role: user.role });

    // 3. Put that ID in a secure cookie
    setHttpOnlyCookie(res, token);

    // 4. Send back success message
    res.status(200).json({ email: user.email, role: user.role });
}