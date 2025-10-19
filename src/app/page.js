import Hero from './components/hero';
import Aboutus from './components/aboutus';
import EventCards2 from './components/MajorEvents';
import Footer from './components/Footer';
import Map from './components/Map';
import Head from 'next/head';
import ScrollToTop from './components/ScrollToTop';
import Socials from './components/Socials';
import CardSlider from './components/CardSlider';
import EventCards from './components/funevents';
import Team from './components/Ourteam';
export default function Home() {
  return (
    <>
      <Head>
        <meta name="description" content="India's Largest National Theatre Fest | Rangrezz'24 | Chitkara University, Punjab" />
        <meta name="keywords" content="rangrezz, chitkara, fest, theatre fest, theatre" />
        <meta property="og:title" content="Rangrezz" />
        <meta property="og:description"
          content=
          "Discover Rangrezz, an extraordinary theatre festival that brings stories to life with captivating performances, dramatic stagecraft, and immersive experiences. Join us for a celebration of the arts, featuring an exciting lineup of plays, musicals, and live performances from talented artists. Secure your tickets now to witness unforgettable shows, explore the festival schedule, and enjoy the enchanting atmosphere of theatre. Rangrezz invites theatre enthusiasts, art lovers, and culture seekers to experience the magic of live performances like never before."
        />
        <meta property="og:url" content="https://rangrezz.chitkara.edu.in" />
        <meta property="og:type" content="website" />

        {/* PWA TAGS */}
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#ffffff" />
        <meta name="background-color" content="#ffffff" />
        <meta name="application-name" content="rangrezz" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="rangrezz" />

        <link rel="apple-touch-icon" href="/images/icons/icon-192x192.png" />
        <link rel="icon" href="/images/icons/icon-72x72.png" sizes="72x72" type="image/png" />
        <link rel="icon" href="/images/icons/icon-96x96.png" sizes="96x96" type="image/png" />
        <link rel="icon" href="/images/icons/icon-128x128.png" sizes="128x128" type="image/png" />
        <link rel="icon" href="/images/icons/icon-144x144.png" sizes="144x144" type="image/png" />
        <link rel="icon" href="/images/icons/icon-152x152.png" sizes="152x152" type="image/png" />
        <link rel="icon" href="/images/icons/icon-192x192.png" sizes="192x192" type="image/png" />
        <link rel="icon" href="/images/icons/icon-384x384.png" sizes="384x384" type="image/png" />
        <link rel="icon" href="/images/icons/icon-512x512.png" sizes="512x512" type="image/png" />
      </Head>
      <Hero />
      <div>
        <Aboutus />
      </div>
      <EventCards2 />
      {/* <EventCards/> */}
      <Map />
      <Footer />
      <ScrollToTop />
      <Socials />
      {/* <Team/> */}
    </>
  );
}