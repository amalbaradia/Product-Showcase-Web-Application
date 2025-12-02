// pages/api/auth/logout.js
import { clearCookie } from '../../../lib/auth';

export default function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    // Clear the secure cookie
    clearCookie(res);

    res.status(200).json({ message: 'Logged out successfully' });
}