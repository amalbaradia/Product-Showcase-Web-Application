// lib/auth.js
import jwt from 'jsonwebtoken';
import { serialize, parse } from 'cookie';

const JWT_SECRET = process.env.JWT_SECRET;
const TOKEN_NAME = 'token'; // The name of the cookie

// 1. Sign Token: Creates the JWT "ID Card" with user info
export function signToken(payload) {
    // Payload includes email and role
    return jwt.sign(payload, JWT_SECRET, {
        expiresIn: '1h', // Token expires in 1 hour
    });
}

// 2. Verify Token: Checks if the ID Card is real and not expired
export function verifyToken(token) {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (err) {
        return null; // Invalid token
    }
}

// 3. Set Cookie: Puts the ID Card in a secure HttpOnly cookie
export function setHttpOnlyCookie(res, token) {
    const cookie = serialize(TOKEN_NAME, token, {
        httpOnly: true, // Javascript cannot read this (Security Requirement)
        secure: process.env.NODE_ENV !== 'development', // Secure in production
        sameSite: 'strict',
        path: '/',
        maxAge: 60 * 60, // 1 hour
    });
    res.setHeader('Set-Cookie', cookie);
}

// 4. Clear Cookie: Removes the ID Card (Logout)
export function clearCookie(res) {
    const cookie = serialize(TOKEN_NAME, '', {
        httpOnly: true,
        secure: process.env.NODE_ENV !== 'development',
        sameSite: 'strict',
        path: '/',
        maxAge: -1, // Expire immediately
    });
    res.setHeader('Set-Cookie', cookie);
}

// 5. Middleware: Protects API routes
export function requireAuth(handler) {
    return async (req, res) => {
        // Get cookies from request
        const cookies = parse(req.headers.cookie || '');
        const token = cookies[TOKEN_NAME];

        // Verify token
        const user = token ? verifyToken(token) : null;

        // If no valid user, return 401 Unauthorized
        if (!user) {
            return res.status(401).json({ message: 'Unauthorized: Missing or invalid token.' });
        }

        // Attach user to request so the API route can use it
        req.user = user;

        // Continue to the actual API handler
        return handler(req, res);
    };
}