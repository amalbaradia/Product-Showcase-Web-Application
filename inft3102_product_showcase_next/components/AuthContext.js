// components/AuthContext.js
import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/router';

// 1. Create the Context
const AuthContext = createContext(null);

// 2. Create the Provider
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null); // Stores: { email, role }
    const [isLoading, setIsLoading] = useState(true); // Are we still checking if logged in?
    const router = useRouter();

    // 3. Check if user is logged in when the app starts
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await fetch('/api/auth/me');
                if (res.ok) {
                    const data = await res.json();
                    setUser(data.user);
                } else {
                    setUser(null);
                }
            } catch (error) {
                console.error("Auth check failed", error);
                setUser(null);
            } finally {
                setIsLoading(false);
            }
        };
        checkAuth();
    }, []);

    // 4. Login Function
    const login = async (email, password) => {
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        if (res.ok) {
            const data = await res.json();
            setUser(data);
            router.push('/'); // Redirect to home on success
            return true;
        }
        return false;
    };

    // 5. Logout Function
    const logout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        setUser(null);
        router.push('/'); // Redirect to home after logout
    };

    const isAdmin = user?.role === 'admin';

    // 6. Provide these values to the rest of the app
    const value = { user, isLoading, login, logout, isAdmin };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

// 7. Easy way for components to use this context
export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error('useAuth must be used inside an AuthProvider');
    }
    return ctx;
}