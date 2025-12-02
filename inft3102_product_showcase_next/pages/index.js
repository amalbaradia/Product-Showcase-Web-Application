// pages/index.js
import Header from '../components/Header';
import NavBar from '../components/NavBar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';

export default function HomePage() {
    return (
        <div className="app-container">
            <Header />
            <NavBar />

            <main className="content">
                <div className="layout">
                    <Sidebar />

                    <section className="home-section">
                        <h1>Welcome to Our Product Showcase</h1>
                        <p>
                            Browse curated products, explore dynamic Contentful-powered pages,
                            and view product details using our fully modular Next.js application.
                        </p>

                        <a href="/products" className="btn-primary">
                            View Products
                        </a>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
}
