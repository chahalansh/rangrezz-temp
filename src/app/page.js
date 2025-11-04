
// 'use client';
// import { useState } from 'react';
// import dynamic from 'next/dynamic';
// import Navbar from './components/navbar';
// import Hero from './components/hero';
// import Aboutus from './components/aboutus';
// import Theme from './components/theme';
// import Rangmanch from './components/rangmanch';
// import Raunak from './components/raunak';
// import Khel from './components/khel';
// import ContactUs from './components/contactus';
// import ScrollToTop from './components/ScrollToTop';
// import Socials from './components/Socials';

// const CurtainAnimation = dynamic(() => import('./components/curtain-animation'), { ssr: false });

// export default function Home() {
//   const [animationFinished, setAnimationFinished] = useState(false);

//   return (
//     <div className="relative min-h-screen bg-black overflow-hidden">
//       {/* --- The entire site renders  under the curtain --- */}
//       <Navbar />
//       <main>
//         <Hero />
//         <Aboutus />
//         <Theme />
//         <Rangmanch />
//         <Raunak />
//         {/* <Khel /> */}
//         <ContactUs />
//         <ScrollToTop />
//         <Socials />
//       </main>

//       {/* --- Curtain Preloader (kept on top until finished) --- */}
//       {!animationFinished && (
//         <div className="fixed inset-0 z-[9999] pointer-events-none">
//           <CurtainAnimation onFinished={() => setAnimationFinished(true)} />
//         </div>
//       )}
//     </div>
//   );
// }



'use client';
import { useState } from 'react';
// ❌ Removed dynamic import to avoid the "hero glimpse" before curtains mount
// import dynamic from 'next/dynamic';

import Navbar from './components/navbar';
import Hero from './components/hero';
import Aboutus from './components/aboutus';
import Theme from './components/theme';
import Rangmanch from './components/rangmanch';
import Raunak from './components/raunak';
// import Khel from './components/khel';
import ContactUs from './components/contactus';
import ScrollToTop from './components/ScrollToTop';
import Socials from './components/Socials';

import CurtainAnimation from './components/curtain-animation'; // ✅ normal import

export default function Home() {
  const [animationFinished, setAnimationFinished] = useState(false);

  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      {/* --- The entire site renders under the curtain --- */}
      <Navbar />
      <main>
        <Hero />
        <Aboutus />
        <Theme />
        <Rangmanch />
        <Raunak />
        {/* <Khel /> */}
        <ContactUs />
        <ScrollToTop />
        <Socials />
      </main>

      {/* --- Curtain Preloader (kept on top until finished) --- */}
      {!animationFinished && (
        <div className="fixed inset-0 z-[9999] pointer-events-none">
          <CurtainAnimation
            onFinished={() => setAnimationFinished(true)}
            // optional: add extra images here to be sure they’re warmed up
            imageManifest={[
              // '/images/another-big-hero.png',
              // '/images/section-tiles/1.png',
              // '/images/section-tiles/2.png',
              // ...
            ]}
            minCoverTimeMs={1800}
            maxWaitMs={8000}
          />
        </div>
      )}
    </div>
  );
}
