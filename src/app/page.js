import Hero from './components/hero';
import Aboutus from './components/aboutus';
import EventCards2 from './components/MajorEvents';
import Footer from './components/Footer';
import Map from './components/Map';
import Head from 'next/head';
import ScrollToTop from './components/ScrollToTop';
import Socials from './components/Socials';
import CardSlider from './components/CardSlider';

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
      </Head>
      <Hero />
      <div>
        <Aboutus />
      </div>
      <EventCards2 />
      {/* <EventCards/> */}
      
      <Map />
      <CardSlider/>
      <Footer />

      <ScrollToTop /> 
      <Socials />
    </>
  );
}
