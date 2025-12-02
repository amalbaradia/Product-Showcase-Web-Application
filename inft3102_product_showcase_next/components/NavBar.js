// components/NavBar.js
import Link from 'next/link';
import { useAuth } from './AuthContext'; // Import Auth Hook
import LoginForm from './LoginForm';     // Import Login Form

export default function NavBar() {
    // Get user info and functions from AuthContext
    const { user, logout, isAdmin } = useAuth();

    return (
        <nav className="navbar">
            <ul>
                <li>
                    <Link href="/">Home</Link>
                </li>
                <li>
                    <Link href="/products">Products</Link>
                </li>
                <li>
                    <Link href="/about">About</Link>
                </li>

                {/* 1. Show Admin Panel link ONLY if user is an Admin */}
                {isAdmin && (
                    <li>
                        <Link href="/dashboard" style={{ color: 'orange' }}>Admin Panel</Link>
                    </li>
                )}

                {/* 2. Toggle between User Info/Logout button AND Login Form */}
                <li style={{ marginLeft: 'auto' }}>
                    {user ? (
                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '0.9rem' }}>
                            <span>
                                Welcome, <strong>{user.email}</strong> ({user.role})
                            </span>
                            <button
                                onClick={logout}
                                style={{ padding: '4px 8px', cursor: 'pointer' }}
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <LoginForm />
                    )}
                </li>
            </ul>
        </nav>
    );
}