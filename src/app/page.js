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
// import Yaadein from './components/yaadein';
// import Alfaaz from './components/alfaaz';
// import Map from './components/Map';
// import ContactUs from './components/contactus';
// import Footer from './components/Footer';
// import ScrollToTop from './components/ScrollToTop';
// import Socials from './components/Socials';
// import Team from './components/team'; // Add this import

// const CurtainAnimation = dynamic(() => import('./components/curtain-animation'), { ssr: false });

// export default function Home() {
//   const [animationStarted, setAnimationStarted] = useState(false);
//   const [animationFinished, setAnimationFinished] = useState(false);

//   return (
//     <>
//       {!animationFinished && (
//         <CurtainAnimation
//           onStart={() => setAnimationStarted(true)}
//           onFinished={() => setAnimationFinished(true)}
//         />
//       )}

//       {animationStarted && (
//         <>
//           <Navbar />
          
//           <main className="min-h-screen bg-black relative overflow-hidden">
//             <Hero />
//             <Aboutus />
//             <Theme />
//             <Rangmanch />
//             <Raunak />
//             <Khel />
//             {/* <Yaadein /> */}
//             {/* <Alfaaz /> */}
//             <ContactUs />
//             <ScrollToTop />
//             <Socials />
//           </main>
//         </>
//       )}
//     </>
//   );
// }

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
import ContactUs from './components/contactus';
import ScrollToTop from './components/ScrollToTop';
import Socials from './components/Socials';

const CurtainAnimation = dynamic(() => import('./components/curtain-animation'), { ssr: false });

export default function Home() {
  const [animationFinished, setAnimationFinished] = useState(false);

  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      {/* --- The entire site renders immediately under the curtain --- */}
      <Navbar />
      <main>
        <Hero />
        <Aboutus />
        <Theme />
        <Rangmanch />
        <Raunak />
        <Khel />
        <ContactUs />
        <ScrollToTop />
        <Socials />
      </main>

      {/* --- Curtain Preloader (kept on top until finished) --- */}
      {!animationFinished && (
        <div className="fixed inset-0 z-[9999] pointer-events-none">
          <CurtainAnimation onFinished={() => setAnimationFinished(true)} />
        </div>
      )}
    </div>
  );
}
