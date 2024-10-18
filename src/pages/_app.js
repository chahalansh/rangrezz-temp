// pages/_app.js
import Head from 'next/head';
import '../styles/globals.css';

function MyApp({ Component, pageProps }) {
    return (
        <>
            <Head>
                <link rel="icon" href="/images/logos/mask.png" />
                <title>Rangrezz</title> {/* Set your title here */}
            </Head>
            <Component {...pageProps} />
        </>
    );
}

export default MyApp;
