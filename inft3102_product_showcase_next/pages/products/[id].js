// pages/products/[id].js
import client from '../../lib/Contentful';
import Header from '../../components/Header';
import NavBar from '../../components/NavBar';
import Sidebar from '../../components/Sidebar';
import Footer from '../../components/Footer';
import ProductDetail from '../../components/ProductDetail';

export default function ProductDetailPage({ product }) {
    return (
        <div className="app-container">
            <Header />
            <NavBar />

            <main className="content">
                <div className="layout">
                    <Sidebar />

                    <section>
                        {product ? (
                            <ProductDetail product={product} />
                        ) : (
                            <p>Product not found or unpublished.</p>
                        )}
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export async function getStaticPaths() {
    const res = await client.getEntries({ content_type: 'product' });

    const paths =
        res.items?.map((entry) => ({
            params: { id: entry.sys.id },
        })) || [];

    return {
        paths,
        fallback: 'blocking',
    };
}

export async function getStaticProps({ params }) {
    try {
        const product = await client.getEntry(params.id);

        if (!product) {
            return { notFound: true };
        }

        return {
            props: { product },
            revalidate: 60,
        };
    } catch (err) {
        console.error('Error fetching single product:', err.message);
        return {
            props: { product: null },
            revalidate: 60,
        };
    }
}
