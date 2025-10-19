'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Hero from './components/hero';
import Aboutus from './components/aboutus';
import EventCards2 from './components/MajorEvents';
import Map from './components/Map';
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
        <main className="min-h-screen bg-black relative overflow-hidden">
          <Hero />
          <Aboutus />
          <EventCards2 />
          {/* <EventCards /> */}
          <Map />
          <Footer />
          <ScrollToTop />
          <Socials />
          {/* <Team /> */}
        </main>
      )}
    </>
  );
}



// // ✅ Metadata API
// export const metadata = {
//   title: 'Rangrezz',
//   description:
//     "India's Largest National Theatre Fest | Rangrezz'24 | Chitkara University, Punjab",
//   keywords: [
//     'rangrezz',
//     'chitkara',
//     'fest',
//     'theatre fest',
//     'theatre',
//   ],
//   openGraph: {
//     title: 'Rangrezz',
//     description:
//       'Discover Rangrezz, an extraordinary theatre festival that brings stories to life with captivating performances, dramatic stagecraft, and immersive experiences...',
//     url: 'https://rangrezz.chitkara.edu.in',
//     type: 'website',
//   },
//   themeColor: '#ffffff',
//   manifest: '/manifest.json',
//   icons: {
//     icon: '/images/icons/icon-192x192.png',
//     apple: '/images/icons/icon-192x192.png',
//   },
// };

