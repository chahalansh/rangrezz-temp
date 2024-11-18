// "use client";
// import { useEffect, useState } from "react";

// export default function Timer() {
//   const [expiryTime, setExpiryTime] = useState("29 Nov 2024 24:00:00");
//   const [countdownTime, setCountdownTime] = useState({
//     countdownDays: "",
//     countdownHours: "",
//     countdownMinutes: "",
//     countdownSeconds: "",
//   });

//   const countdownTimer = () => {
//     const timeInterval = setInterval(() => {
//       const countdownDateTime = new Date(expiryTime).getTime();
//       const currentTime = new Date().getTime();
//       const remainingDayTime = countdownDateTime - currentTime;

//       if (isNaN(countdownDateTime)) {
//         clearInterval(timeInterval);
//         setExpiryTime(false); // Handle invalid date case
//         return;
//       }

//       if (remainingDayTime < 0) {
//         clearInterval(timeInterval);
//         setExpiryTime(false); // Timer is finished
//         return;
//       }

//       // Calculate time
//       const totalDays = Math.floor(remainingDayTime / (1000 * 60 * 60 * 24));
//       const totalHours = Math.floor(
//         (remainingDayTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
//       );
//       const totalMinutes = Math.floor(
//         (remainingDayTime % (1000 * 60 * 60)) / (1000 * 60)
//       );
//       const totalSeconds = Math.floor(
//         (remainingDayTime % (1000 * 60)) / 1000
//       );

//       const runningCountdownTime = {
//         countdownDays: totalDays,
//         countdownHours: totalHours,
//         countdownMinutes: totalMinutes,
//         countdownSeconds: totalSeconds,
//       };

//       setCountdownTime(runningCountdownTime);
//     }, 1000);
    
//     // Cleanup interval when component unmounts
//     return () => clearInterval(timeInterval);
//   };

//   useEffect(() => {
//     const cleanup = countdownTimer();
//     return cleanup; // Cleanup function to avoid memory leaks
//   }, []);

//   return (
//     <div className="">
//       <h1 className="text-[2rem] xs:text-[1.5rem] sm:text-[2rem] md:text-[3rem] lg:text-[4rem] text-[#ffebc2] font-serif">
//   {expiryTime ? 
//     `${countdownTime.countdownDays}d : ${countdownTime.countdownHours}h : ${countdownTime.countdownMinutes}m : ${countdownTime.countdownSeconds}s` 
//     : "00:00:00"}
// </h1>

//     </div>
//   );
// }

"use client";
import { useEffect, useState } from "react";

export default function Timer() {
  const [expiryTime, setExpiryTime] = useState("2024-11-29T23:59:59Z"); // ISO 8601 format
  const [countdownTime, setCountdownTime] = useState({
    countdownDays: "0",
    countdownHours: "0",
    countdownMinutes: "0",
    countdownSeconds: "0",
  });

  useEffect(() => {
    const countdownTimer = () => {
      const timeInterval = setInterval(() => {
        const countdownDateTime = new Date(expiryTime).getTime();
        const currentTime = new Date().getTime();
        const remainingDayTime = countdownDateTime - currentTime;

        if (isNaN(countdownDateTime)) {
          clearInterval(timeInterval);
          setExpiryTime(false); // Handle invalid date case
          return;
        }

        if (remainingDayTime < 0) {
          clearInterval(timeInterval);
          setExpiryTime(false); // Timer is finished
          return;
        }

        // Calculate time
        const totalDays = Math.floor(remainingDayTime / (1000 * 60 * 60 * 24));
        const totalHours = Math.floor(
          (remainingDayTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const totalMinutes = Math.floor(
          (remainingDayTime % (1000 * 60 * 60)) / (1000 * 60)
        );
        const totalSeconds = Math.floor((remainingDayTime % (1000 * 60)) / 1000);

        setCountdownTime({
          countdownDays: totalDays.toString(),
          countdownHours: totalHours.toString(),
          countdownMinutes: totalMinutes.toString(),
          countdownSeconds: totalSeconds.toString(),
        });
      }, 1000);

      return () => clearInterval(timeInterval); // Cleanup interval
    };

    const cleanup = countdownTimer();
    return cleanup; // Cleanup function
  }, [expiryTime]);

  return (
    <div>
      <h1 className="text-[2rem] xs:text-[1.5rem] sm:text-[2rem] md:text-[3rem] lg:text-[4rem] text-[#ffebc2] font-serif">
        {expiryTime
          ? `${countdownTime.countdownDays}d : ${countdownTime.countdownHours}h : ${countdownTime.countdownMinutes}m : ${countdownTime.countdownSeconds}s`
          : "00:00:00"}
      </h1>
    </div>
  );
}
