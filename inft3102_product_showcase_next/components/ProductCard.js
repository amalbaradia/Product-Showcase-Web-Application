// components/ProductCard.js
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from './AuthContext';

export default function ProductCard({ product }) {
    const { fields, sys } = product;
    // We still get 'author' data for logic, but we won't display it
    const { title, author, image, price } = fields;

    const { user, isAdmin } = useAuth();

    // Permissions logic
    const isOwner = user?.email === author;
    const canManage = isAdmin || isOwner;

    const handleDelete = async () => {
        if (!confirm(`Are you sure you want to delete "${title}"?`)) return;

        try {
            const res = await fetch(`/api/posts?id=${sys.id}`, {
                method: 'DELETE',
            });

            if (res.ok) {
                alert('Deleted successfully!');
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

            {/* PRICE DISPLAY (Optional - add this if you want price on the card too) */}
            {price && <p style={{ color: '#28a745', fontWeight: 'bold' }}>${price}</p>}

            {/* "By: Author" LINE REMOVED HERE */}

            <Link href={`/products/${sys.id}`} style={{ display: 'block', margin: '10px 0', fontWeight: 'bold' }}>
                View Details
            </Link>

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