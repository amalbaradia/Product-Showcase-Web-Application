// components/ProductList.js
import { useState } from 'react';
import { useProducts } from './ProductContext';
import ProductCard from './ProductCard';
import client from '../lib/Contentful';

export default function ProductList({ total, limit }) {
    const { products, setProducts } = useProducts();
    const [currentPage, setCurrentPage] = useState(1);

    const totalProducts = total || products.length;
    const pageSize = limit || 10;
    const totalPages = Math.max(1, Math.ceil(totalProducts / pageSize));

    async function loadPage(page) {
        if (page < 1 || page > totalPages) return;

        const skip = (page - 1) * pageSize;

        try {
            const res = await client.getEntries({
                content_type: 'product',
                limit: pageSize,
                skip,
                order: '-sys.createdAt',
            });

            setProducts(res.items || []);
            setCurrentPage(page);
        } catch (err) {
            console.error('Error loading page from Contentful:', err.message);
        }
    }

    if (!products || products.length === 0) {
        return <p>No products available.</p>;
    }

    return (
        <div>
            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product.sys.id} product={product} />
                ))}
            </div>

            {totalPages > 1 && (
                <div className="pagination">
                    <button
                        onClick={() => loadPage(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        Previous
                    </button>

                    <span>
            Page {currentPage} of {totalPages}
          </span>

                    <button
                        onClick={() => loadPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}
