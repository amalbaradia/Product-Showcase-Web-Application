// pages/dashboard/index.js
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../../components/AuthContext';
import Header from '../../components/Header';
import NavBar from '../../components/NavBar';
import Footer from '../../components/Footer';

export default function AdminDashboard() {
    const { user, isAdmin, isLoading } = useAuth();
    const router = useRouter();

    // 1. Protection: Kick out anyone who is NOT an admin
    useEffect(() => {
        if (!isLoading && !isAdmin) {
            router.push('/'); // Send them back home
        }
    }, [isLoading, isAdmin, router]);

    // Show loading while we check
    if (isLoading || !isAdmin) return <p style={{padding: '2rem'}}>Loading Admin Panel...</p>;

    return (
        <div className="app-container">
            <Header />
            <NavBar />

            <main className="content">
                <section style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h1>Admin Dashboard</h1>
                    <p>Welcome, <strong>{user.email}</strong>.</p>
                    <p style={{ marginTop: '1rem', padding: '1rem', background: '#eef', borderRadius: '5px' }}>
                        You have full access to manage content. Navigate to the
                        <a href="/products" style={{ color: '#0070f3', marginLeft: '5px' }}>Products Page</a>
                        to see the Edit and Delete buttons.
                    </p>
                </section>
            </main>

            <Footer />
        </div>
    );
}