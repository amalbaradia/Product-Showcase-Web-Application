// pages/products/index.js
import Header from '../../components/Header';
import NavBar from '../../components/NavBar';
import Sidebar from '../../components/Sidebar';
import Footer from '../../components/Footer';
import ProductList from '../../components/ProductList';
import { ProductProvider } from '../../components/ProductContext';
import client from '../../lib/Contentful';

export default function ProductsPage({ products, total, limit, error }) {
    return (
        <div className="app-container">
            <Header />
            <NavBar />

            <main className="content">
                <div className="layout">
                    <Sidebar />

                    <section>
                        <h1>Products</h1>
                        {error && <p className="error">{error}</p>}

                        <ProductProvider initialProducts={products}>
                            <ProductList total={total} limit={limit} />
                        </ProductProvider>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export async function getStaticProps() {
    const limit = 10;
    const skip = 0;

    try {
        const res = await client.getEntries({
            content_type: 'product',
            limit,
            skip,
            order: '-sys.createdAt',
        });

        const products = res.items || [];
        const total = res.total || products.length;

        return {
            props: {
                products,
                total,
                limit,
                error: null,
            },
            revalidate: 60,
        };
    } catch (err) {
        console.error('Error fetching products from Contentful:', err.message);

        return {
            props: {
                products: [],
                total: 0,
                limit,
                error: 'Failed to load products.',
            },
        };
    }
}
