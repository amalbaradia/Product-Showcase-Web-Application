// pages/about.js
import Header from '../components/Header';
import NavBar from '../components/NavBar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';

export default function AboutPage() {
    return (
        <div className="app-container">
            <Header />
            <NavBar />

            <main className="content">
                <div className="layout">
                    <Sidebar />

                    <section>
                        <h1>About This Project</h1>
                        <p>
                            This is the INFT3102 Assignment 2 project built with Next.js and Contentful.
                            It extends the Assignment 1 Product Showcase by using a headless CMS,
                            dynamic routing, static site generation (SSG), and pagination.
                        </p>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
}
