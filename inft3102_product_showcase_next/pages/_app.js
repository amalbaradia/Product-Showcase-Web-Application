// pages/_app.js
import '../styles/globals.css';
import '../styles/index.css';
import { AuthProvider } from '../components/AuthContext';

export default function App({ Component, pageProps }) {
    return (
        <AuthProvider>
            <Component {...pageProps} />
        </AuthProvider>
    );
}