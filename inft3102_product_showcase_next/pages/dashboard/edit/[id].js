// pages/dashboard/edit/[id].js
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../../../components/AuthContext';
import client from '../../../lib/Contentful';
import Header from '../../../components/Header';
import NavBar from '../../../components/NavBar';
import Footer from '../../../components/Footer';

// Reuse fetching logic from Assignment 2 (DRY Principle)
export async function getStaticPaths() {
    const res = await client.getEntries({ content_type: 'product' });
    const paths = res.items.map((entry) => ({ params: { id: entry.sys.id } }));
    return { paths, fallback: 'blocking' };
}

export async function getStaticProps({ params }) {
    try {
        const product = await client.getEntry(params.id);
        return { props: { product }, revalidate: 60 };
    } catch (err) {
        return { notFound: true };
    }
}

export default function EditProductPage({ product }) {
    const router = useRouter();
    const { user, isAdmin, isLoading } = useAuth();

    // 1. Form State (Includes new 'price' field)
    const [title, setTitle] = useState(product?.fields?.title || '');
    const [description, setDescription] = useState(product?.fields?.description || '');
    const [category, setCategory] = useState(product?.fields?.category || '');
    const [price, setPrice] = useState(product?.fields?.price || '');
    const [status, setStatus] = useState('');

    // 2. Permission Check
    const isOwner = user?.email === product?.fields?.author;
    const canEdit = isAdmin || isOwner;

    // 3. Protect the Route
    useEffect(() => {
        if (!isLoading && !canEdit) {
            router.push('/products'); // Redirect if unauthorized
        }
    }, [isLoading, canEdit, router]);

    // 4. Handle Save
    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Saving...');

        try {
            const res = await fetch(`/api/posts?id=${router.query.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                // Include 'price' in the request body
                body: JSON.stringify({ title, description, category, price }),
            });

            if (res.ok) {
                router.push('/products'); // Go back to list on success
            } else {
                const data = await res.json();
                setStatus(`Error: ${data.message}`);
            }
        } catch (err) {
            setStatus('Failed to save.');
        }
    };

    if (isLoading || !canEdit) return <p style={{padding:'2rem'}}>Checking permissions...</p>;

    return (
        <div className="app-container">
            <Header />
            <NavBar />
            <main className="content">
                <section style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <h1>Edit Product</h1>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                        <div>
                            <label style={{display: 'block', marginBottom: '5px'}}>Title</label>
                            <input
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                                style={{ width: '100%', padding: '8px' }}
                            />
                        </div>

                        <div>
                            <label style={{display: 'block', marginBottom: '5px'}}>Description</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                                rows="5"
                                style={{ width: '100%', padding: '8px' }}
                            />
                        </div>

                        <div>
                            <label style={{display: 'block', marginBottom: '5px'}}>Category</label>
                            <input
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                style={{ width: '100%', padding: '8px' }}
                            />
                        </div>

                        <div>
                            <label style={{display: 'block', marginBottom: '5px'}}>Price ($)</label>
                            <input
                                type="number"
                                step="0.01"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                style={{ width: '100%', padding: '8px' }}
                            />
                        </div>

                        {/* Read-Only Author Field (Requirement) */}
                        <div>
                            <label style={{display: 'block', marginBottom: '5px'}}>Author (Read Only)</label>
                            <input
                                value={product.fields.author || 'Unknown'}
                                readOnly
                                disabled
                                style={{ width: '100%', padding: '8px', background: '#f0f0f0', color: '#666' }}
                            />
                        </div>

                        <button
                            type="submit"
                            style={{ padding: '10px', background: '#0070f3', color: 'white', border: 'none', cursor: 'pointer' }}
                        >
                            Save Changes
                        </button>

                        {status && <p style={{ fontWeight: 'bold', color: status.includes('Error') ? 'red' : 'green' }}>{status}</p>}
                    </form>
                </section>
            </main>
            <Footer />
        </div>
    );
}