// components/ProductDetail.js
import Image from 'next/image';
import Link from 'next/link';

export default function ProductDetail({ product }) {
    // We still get 'author' from data, but we just won't render it below
    const { title, description, image, price } = product.fields;

    return (
        <article className="product-detail">
            <h2>{title}</h2>

            {/* Price Display */}
            {price && (
                <p style={{ fontSize: '1.5rem', color: '#28a745', fontWeight: 'bold', margin: '10px 0' }}>
                    ${price}
                </p>
            )}

            {/* AUTHOR SECTION REMOVED FROM HERE */}

            {image && image.fields?.file && (
                <div className="product-images">
                    <Image
                        src={`https:${image.fields.file.url}`}
                        alt={title}
                        width={image.fields.file.details.image.width}
                        height={image.fields.file.details.image.height}
                    />
                </div>
            )}

            <p>{description}</p>

            <Link href="/products">← Back to Products</Link>
        </article>
    );
}