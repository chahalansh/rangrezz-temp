// 'use client';

// import React, { useEffect, useState } from 'react';

// const CurtainAnimation = ({ onStart, onFinished }) => {
//   const [animate, setAnimate] = useState(false);
//   const [imagesLoaded, setImagesLoaded] = useState(false);

//   useEffect(() => {
//     // List of all images to preload
//     const imagesToPreload = [
//       '/images/Rangrezzhome.png',
//       '/images/register2.PNG',
//       '/images/wooden planks.png',
//       '/icons/chitkara.png',
//       // Add all other PNG/image paths from your website here
//     ];

//     const preloadImage = (src) => {
//       return new Promise((resolve, reject) => {
//         const img = new Image();
//         img.onload = () => resolve();
//         img.onerror = () => resolve(); // Still resolve to continue loading other images
//         img.src = src;
//       });
//     };

//     // Preload all images
//     Promise.all(imagesToPreload.map(preloadImage))
//       .then(() => {
//         setImagesLoaded(true);
//       });
//   }, []);

//   useEffect(() => {
//     // Only start animation after images are loaded
//     if (!imagesLoaded) return;

//     // Add 4 seconds buffer after images load, then start animation after 1s delay
//     const bufferTimer = setTimeout(() => {
//       setAnimate(true);
//       if (onStart) onStart();
//     }, 5000); // 4s buffer + 1s original delay

//     // Call onFinished after 6s curtain animation (plus the 5s we waited)
//     const finishTimer = setTimeout(() => {
//       if (onFinished) onFinished();
//     }, 11000); // 4s buffer + 1s delay + 6s animation

//     return () => {
//       clearTimeout(bufferTimer);
//       clearTimeout(finishTimer);
//     };
//   }, [imagesLoaded, onStart, onFinished]);

//   const leftCurtainClasses = `absolute flex top-[-10%] w-full h-[110%] justify-start transition-transform duration-[6000ms] ${
//     animate ? '-translate-x-[150vw] scale-x-0' : '-translate-x-[5vw]'
//   }`;

//   const rightCurtainClasses = `absolute flex top-[-10%] w-full h-[110%] justify-end transition-transform duration-[6000ms] ${
//     animate ? 'translate-x-[150vw] scale-x-0' : 'translate-x-[15vw]'
//   }`;

//   const overlayClasses = `absolute top-0 left-0 w-screen h-screen bg-gradient-to-t from-black to-transparent transition-opacity duration-[3000ms] ${
//     animate ? 'opacity-0' : 'opacity-100'
//   }`;

//   const textFadeClass = `absolute z-50 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white transition-opacity duration-[2000ms] ${
//     animate ? 'opacity-0' : 'opacity-100'
//   }`;

//   return (
//     <div className="absolute inset-0 z-50 pointer-events-none">
//       {/* Fade-out Text */}
//       <div className={textFadeClass}>
//         <div className="flex flex-col items-center space-y-4">
//           <img
//             src="/icons/chitkara.png"
//             alt="Chitkara University Logo"
//             className="w-120 h-20 sm:w-160 sm:h-60"
//           />
//           <p className="mt-4 text-candle sm:text-[90.8px] tracking-widest font-rye">PRESENTS</p>
//         </div>
//       </div>

//       <div id="leftCurtain" className={leftCurtainClasses}>
//         {Array.from({ length: 12 }).map((_, i) => (
//           <div
//             key={`left-${i}`}
//             className={`w-[15vw] h-[120vh] -ml-[10vw] animate-swing origin-top-left`}
//             style={{
//               backgroundImage:
//                 'repeating-linear-gradient(to left, #dd3232 4vw, #aa1111 12vw, #ff6666 15vw)',
//               animationDelay: `-${i * 0.1}s`,
//             }}
//           />
//         ))}
//       </div>

//       <div id="rightCurtain" className={rightCurtainClasses}>
//         {Array.from({ length: 12 }).map((_, i) => (
//           <div
//             key={`right-${i}`}
//             className={`w-[15vw] h-[120vh] -ml-[10vw] animate-swing origin-top-left`}
//             style={{
//               backgroundImage:
//                 i === 11
//                   ? 'repeating-linear-gradient(to left, #dd3232 4vw, #aa1111 8vw, #ff6666 10vw)'
//                   : 'repeating-linear-gradient(to left, #dd3232 4vw, #aa1111 12vw, #ff6666 15vw)',
//               width: i === 11 ? '10vw' : '15vw',
//               animationDelay: `-${i * 0.1}s`,
//             }}
//           />
//         ))}
//       </div>

//       {/* Overlay */}
//       <div className={overlayClasses} />

//       {/* Spotlights */}
//       <div className="absolute inset-0 z-40 pointer-events-none">
//         {/* Left Bottom Spotlight */}
//         <div
//           className={`absolute w-[60vw] h-[60vh] bottom-0 left-0 bg-spotlight ${
//             animate ? 'animate-spotlight-fade-out' : 'animate-spotlight-move-side'
//           }`}
//         />

//         {/* Right Bottom Spotlight */}
//         <div
//           className={`absolute w-[60vw] h-[60vh] bottom-0 right-0 bg-spotlight ${
//             animate ? 'animate-spotlight-fade-out' : 'animate-spotlight-move-side'
//           }`}
//         />

//         {/* Top Center Spotlight */}
//         <div
//           className={`absolute w-[50vw] h-[50vh] top-0 left-[50%] bg-spotlight ${
//             animate ? 'animate-spotlight-fade-out' : 'animate-spotlight-move-top'
//           }`}
//         />
//       </div>
//     </div>
//   );
// };

// export default CurtainAnimation;

'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';

/**
 * CurtainAnimation
 * - Mounts immediately (no dynamic import flash)
 * - Keeps curtains CLOSED while we preload a ton of images under the hood
 * - Opens either when all images finish OR a max timeout hits (failsafe)
 *
 * Props:
 *  - onStart?: () => void
 *  - onFinished?: () => void
 *  - imageManifest?: string[] (extra asset paths you want preloaded)
 *  - minCoverTimeMs?: number (minimum time curtains stay closed)
 *  - maxWaitMs?: number (failsafe to open even if some images fail)
 */
const CurtainAnimation = ({
  onStart,
  onFinished,
  imageManifest = [],
  minCoverTimeMs = 1800, // keep curtains closed at least this long
  maxWaitMs = 8000,      // open anyway after this long
}) => {
  const [animate, setAnimate] = useState(false);
  const [readyToOpen, setReadyToOpen] = useState(false);

  const startedRef = useRef(false);
  const openedRef = useRef(false);

  // Default PNGs + anything you pass in via `imageManifest`
  // Put as many as you want here:
  const staticAssets = useMemo(
    () => ([
      // Known assets
      '/images/Rangrezzhome.png',
      '/images/register2.PNG',
      '/images/wooden planks.png',
      '/icons/chitkara.png',

      // --- Add your other PNGs/JPGs/SVGs here (examples) ---
      // '/images/hero-stars.png',
      // '/images/section1-bg.png',
      // '/images/section2-card1.png',
      // '/images/section2-card2.png',
      // '/images/rangmanch-banner.png',
      // '/images/raunak-1.png',
      // '/images/raunak-2.png',
      // '/images/khel-tiles.png',
      // '/images/contact-bg.png',
      // '/icons/twitter.png',
      // '/icons/instagram.png',
      // '/icons/youtube.png',
      // ------------------------------------------------------

      ...imageManifest,
    ]), [imageManifest]
  );

  // Preload helper
  const preloadImage = (src) =>
    new Promise((resolve) => {
      if (!src) return resolve();
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => resolve(); // still resolve to avoid blocking
      img.src = src;
    });

  useEffect(() => {
    // Gather *everything* currently on the page too
    const domImageSrcs = Array.from(document.images)
      .map((el) => el.getAttribute('src'))
      .filter(Boolean);

    // Unique srcs
    const allSrcs = Array.from(new Set([...staticAssets, ...domImageSrcs]));

    const minCover = new Promise((r) => setTimeout(r, minCoverTimeMs));
    const failsafe = new Promise((r) => setTimeout(r, maxWaitMs));
    const preloadAll = Promise.all(allSrcs.map(preloadImage));

    // Start event (once)
    if (!startedRef.current) {
      startedRef.current = true;
      onStart?.();
    }

    // When either preload completes or failsafe hits (whichever first),
    // we mark the curtains as ready to open.
    Promise.race([Promise.all([preloadAll, minCover]), failsafe]).then(() => {
      setReadyToOpen(true);
    });
  }, [minCoverTimeMs, maxWaitMs, staticAssets, onStart]);

  useEffect(() => {
    if (!readyToOpen || openedRef.current) return;
    openedRef.current = true;

    // Kick off the opening motion
    const openTimer = setTimeout(() => {
      setAnimate(true);
    }, 0); // open immediately when ready

    // Finish after the curtain slide duration (6000ms)
    const finishTimer = setTimeout(() => {
      onFinished?.();
    }, 6000);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(finishTimer);
    };
  }, [readyToOpen, onFinished]);

  const leftCurtainClasses =
    `absolute flex top-[-10%] w-full h-[110%] justify-start transition-transform duration-[6000ms] ` +
    (animate ? '-translate-x-[150vw] scale-x-0' : '-translate-x-[5vw]');

  const rightCurtainClasses =
    `absolute flex top-[-10%] w-full h-[110%] justify-end transition-transform duration-[6000ms] ` +
    (animate ? 'translate-x-[150vw] scale-x-0' : 'translate-x-[15vw]');

  const overlayClasses =
    `absolute top-0 left-0 w-screen h-screen bg-gradient-to-t from-black to-transparent transition-opacity duration-[3000ms] ` +
    (animate ? 'opacity-0' : 'opacity-100');

  const textFadeClass =
    `absolute z-50 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white transition-opacity duration-[2000ms] ` +
    (animate ? 'opacity-0' : 'opacity-100');

  return (
    <div className="absolute inset-0 z-[9999] pointer-events-none">
      {/* Fade-out Text */}
      <div className={textFadeClass}>
        <div className="flex flex-col items-center space-y-4">
          <img
            src="/icons/chitkara.png"
            alt="Chitkara University Logo"
            className="w-120 h-20 sm:w-160 sm:h-60"
          />
          <p className="mt-4 text-candle sm:text-[90.8px] tracking-widest font-rye">PRESENTS</p>
        </div>
      </div>

      {/* Curtains */}
      <div id="leftCurtain" className={leftCurtainClasses}>
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={`left-${i}`}
            className="w-[15vw] h-[120vh] -ml-[10vw] animate-swing origin-top-left"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to left, #dd3232 4vw, #aa1111 12vw, #ff6666 15vw)',
              animationDelay: `-${i * 0.1}s`,
            }}
          />
        ))}
      </div>

      <div id="rightCurtain" className={rightCurtainClasses}>
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={`right-${i}`}
            className="w-[15vw] h-[120vh] -ml-[10vw] animate-swing origin-top-left"
            style={{
              backgroundImage:
                i === 11
                  ? 'repeating-linear-gradient(to left, #dd3232 4vw, #aa1111 8vw, #ff6666 10vw)'
                  : 'repeating-linear-gradient(to left, #dd3232 4vw, #aa1111 12vw, #ff6666 15vw)',
              width: i === 11 ? '10vw' : '15vw',
              animationDelay: `-${i * 0.1}s`,
            }}
          />
        ))}
      </div>

      {/* Overlay */}
      <div className={overlayClasses} />

      {/* Spotlights */}
      <div className="absolute inset-0 z-40 pointer-events-none">
        {/* Left Bottom Spotlight */}
        <div
          className={`absolute w-[60vw] h-[60vh] bottom-0 left-0 bg-spotlight ${
            animate ? 'animate-spotlight-fade-out' : 'animate-spotlight-move-side'
          }`}
        />

        {/* Right Bottom Spotlight */}
        <div
          className={`absolute w-[60vw] h-[60vh] bottom-0 right-0 bg-spotlight ${
            animate ? 'animate-spotlight-fade-out' : 'animate-spotlight-move-side'
          }`}
        />

        {/* Top Center Spotlight */}
        <div
          className={`absolute w-[50vw] h-[50vh] top-0 left-[50%] bg-spotlight ${
            animate ? 'animate-spotlight-fade-out' : 'animate-spotlight-move-top'
          }`}
        />
      </div>
    </div>
  );
};

export default CurtainAnimation;
