// components/ProductDetail.js
import Image from 'next/image';
import Link from 'next/link';

export default function ProductDetail({ product }) {
    const { title, description, author, image } = product.fields;

    return (
        <article className="product-detail">
            <h2>{title}</h2>
            <p>
                <strong>Author:</strong> {author}
            </p>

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
