// pages/api/auth/me.js
import { requireAuth } from '../../../lib/auth';

const handler = (req, res) => {
    res.status(200).json({ user: req.user });
};

export default requireAuth(handler);