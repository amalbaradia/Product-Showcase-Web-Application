// components/ProductCard.js
import Link from 'next/link';
import Image from 'next/image';

export default function ProductCard({ product }) {
    const { fields, sys } = product;
    const { title, author, image } = fields;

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

            <Link href={`/products/${sys.id}`}>View Details</Link>
        </article>
    );
}
