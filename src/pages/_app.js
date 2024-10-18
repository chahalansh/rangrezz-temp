// pages/_app.js
import Head from 'next/head';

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
