// components/ProductCard.js
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from './AuthContext'; // 1. Import the Auth Hook

export default function ProductCard({ product }) {
    const { fields, sys } = product;
    const { title, author, image } = fields;

    // 2. Get the current user info
    const { user, isAdmin } = useAuth();

    // 3. Determine Permissions
    // You can edit if you are the Admin OR if you are the Author
    const isOwner = user?.email === author;
    const canManage = isAdmin || isOwner;

    // 4. Handle Delete Button Click
    const handleDelete = async () => {
        // Confirm before deleting
        if (!confirm(`Are you sure you want to delete "${title}"?`)) return;

        try {
            // Call our protected API to delete the post
            const res = await fetch(`/api/posts?id=${sys.id}`, {
                method: 'DELETE',
            });

            if (res.ok) {
                alert('Deleted successfully!');
                // Reload the page to remove the product from the list
                window.location.reload();
            } else {
                const data = await res.json();
                alert(`Error: ${data.message}`);
            }
        } catch (err) {
            alert('Failed to delete product.');
        }
    };

    return (
        <article className="card">
            {image && image.fields?.file && (
                <Image
                    src={`https:${image.fields.file.url}`}
                    alt={title}
                    width={300}
                    height={200}
                />
            )}

            <h3>{title}</h3>
            <p>By: {author}</p>

            {/* View Details Link */}
            <Link href={`/products/${sys.id}`} style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
                View Details
            </Link>

            {/* 5. Conditional Rendering: Only show these buttons if allowed */}
            {canManage && (
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', borderTop: '1px solid #eee', paddingTop: '10px' }}>
                    <Link href={`/dashboard/edit/${sys.id}`} style={{ color: '#0070f3', textDecoration: 'none' }}>
                        Edit
                    </Link>

                    <button
                        onClick={handleDelete}
                        style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem' }}
                    >
                        Delete
                    </button>
                </div>
            )}
        </article>
    );
}