'use client';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import Navbar from './components/navbar';
import Hero from './components/hero';
import Aboutus from './components/aboutus';
import Theme from './components/theme';
import Rangmanch from './components/rangmanch';
import Raunak from './components/raunak';
import Khel from './components/khel';
import Yaadein from './components/yaadein';
import Alfaaz from './components/alfaaz';
// import EventCards2 from './components/MajorEvents';
import Map from './components/Map';
import ContactUs from './components/contactus';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Socials from './components/Socials';

const CurtainAnimation = dynamic(() => import('@/app/components/curtain-animation'), { ssr: false });

export default function Home() {
  const [animationStarted, setAnimationStarted] = useState(false);
  const [animationFinished, setAnimationFinished] = useState(false);

  return (
    <>
      {/* Show Curtain only until animation finishes */}
      {!animationFinished && (
        <CurtainAnimation
          onStart={() => setAnimationStarted(true)}
          onFinished={() => setAnimationFinished(true)}
        />
      )}

      {/* Show page content as soon as animation starts */}
      {animationStarted && (
        <>
          {/* Navbar outside main content */}
          <Navbar />
          
          <main className="min-h-screen bg-black relative overflow-hidden">
            <Hero />
            <Aboutus />
            <Theme />
            <Rangmanch />
            <Raunak />
            <Khel />
            {/* <Yaadein /> */}
            {/* <Alfaaz /> */}
            <ContactUs />
            {/* <Map /> */}
            {/* <Footer /> */}
            <ScrollToTop />
            <Socials />
            {/* <Team /> */}
          </main>
        </>
      )}
    </>
  );
}
