// // // pages/index.jsx (Next.js)
// // // Drop this file into your Next.js project's `pages` folder (or adapt for the /app router).
// // // This component uses Tailwind CSS for styling. If you don't use Tailwind, the layout and logic still work —
// // // but you'll need to replace the classes with your own styles.


// // 'use client'
// // import { useEffect, useState } from 'react'

// // const STORAGE_KEY = 'under_construction_start_ts'
// // const DURATION_MS = 48 * 60 * 60 * 1000 // 48 hours in ms

// // export default function UnderConstruction() {
// //   const [startTs, setStartTs] = useState(null)
// //   const [now, setNow] = useState(Date.now())

// //   // initialize start timestamp on first visit
// //   useEffect(() => {
// //     try {
// //       const raw = localStorage.getItem(STORAGE_KEY)
// //       if (raw) {
// //         const parsed = Number(raw)
// //         if (!Number.isNaN(parsed)) setStartTs(parsed)
// //         else {
// //           const ts = Date.now()
// //           localStorage.setItem(STORAGE_KEY, String(ts))
// //           setStartTs(ts)
// //         }
// //       } else {
// //         const ts = Date.now()
// //         localStorage.setItem(STORAGE_KEY, String(ts))
// //         setStartTs(ts)
// //       }
// //     } catch (e) {
// //       // localStorage might be unavailable in some environments
// //       const ts = Date.now()
// //       setStartTs(ts)
// //     }
// //   }, [])

// //   // tick every second to update countdown
// //   useEffect(() => {
// //     const id = setInterval(() => setNow(Date.now()), 1000)
// //     return () => clearInterval(id)
// //   }, [])

// //   if (!startTs) {
// //     return null // or a small loader while we read localStorage
// //   }

// //   const elapsed = now - startTs
// //   const remainingMs = Math.max(0, DURATION_MS - elapsed)
// //   const isLive = remainingMs <= 0

// //   // format remainingMs into days/hours/mins/secs
// //   function format(ms) {
// //     const totalSeconds = Math.floor(ms / 1000)
// //     const days = Math.floor(totalSeconds / (24 * 3600))
// //     const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600)
// //     const minutes = Math.floor((totalSeconds % 3600) / 60)
// //     const seconds = totalSeconds % 60
// //     if (days > 0) return `${days}d ${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`
// //     return `${String(hours).padStart(2, '0')}h:${String(minutes).padStart(2, '0')}m:${String(seconds).padStart(2, '0')}s`
// //   }

// //   // Use your contact info here (pulled from memory if you want to edit)
// //   const email = 'Krishna@fashtra.com'
// //   const phone = '+918804530834' // international format for whatsapp link

// //   return (
// //     <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-6">
// //       <div className="max-w-4xl w-full bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden grid md:grid-cols-2">
// //         {/* Left: Illustration */}
// //         <div className="p-8 flex items-center justify-center">
// //           {/* Responsive modern SVG illustration (scales nicely) */}
// //           <svg viewBox="0 0 800 600" className="w-full h-auto max-h-80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
// //             <defs>
// //               <linearGradient id="g" x1="0" x2="1">
// //                 <stop offset="0" stopColor="#7c3aed" />
// //                 <stop offset="1" stopColor="#06b6d4" />
// //               </linearGradient>
// //             </defs>
// //             <rect rx="20" width="100%" height="100%" fill="url(#g)" opacity="0.08" />
// //             <g transform="translate(60,60)">
// //               <rect x="0" y="0" width="320" height="220" rx="18" fill="#fff" opacity="0.9" />
// //               <g transform="translate(20,20)">
// //                 <rect x="0" y="0" width="120" height="14" rx="6" fill="#e6e6f0" />
// //                 <rect x="0" y="28" width="260" height="14" rx="6" fill="#eef2ff" />
// //                 <rect x="0" y="56" width="200" height="14" rx="6" fill="#eef2ff" />
// //                 <circle cx="260" cy="100" r="36" fill="#fff" stroke="rgba(0,0,0,0.04)" />
// //               </g>
// //             </g>
// //             <g transform="translate(420,120)">
// //               <path d="M0 120 C40 40, 160 40, 200 120 L200 220 L0 220 Z" fill="#fff" opacity="0.95" />
// //               <rect x="20" y="20" width="160" height="24" rx="8" fill="#eef2ff" />
// //               <rect x="20" y="60" width="120" height="12" rx="6" fill="#e6e6f0" />
// //               <rect x="20" y="84" width="90" height="12" rx="6" fill="#e6e6f0" />
// //             </g>
// //           </svg>
// //         </div>

// //         {/* Right: Content */}
// //         <div className="p-8 flex flex-col justify-center gap-6">
// //           <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">We're <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-teal-400">Under Construction</span></h1>
// //           <p className="text-gray-600">We're putting the finishing touches on our website. Come back soon — we'll be live after 48 hours from your first visit.</p>

// //           <div className="flex items-center gap-4">
// //             <div className="p-4 bg-gray-50 rounded-lg">
// //               <div className="text-sm text-gray-500">Time remaining</div>
// //               <div className="text-2xl font-mono mt-1">{isLive ? '0h:00m:00s' : format(remainingMs)}</div>
// //             </div>

// //             <div className="flex-1">
// //               {isLive ? (
// //                 <div className="p-4 bg-green-50 rounded-lg border border-green-100 text-green-700 font-semibold">We are live now — welcome! 🎉</div>
// //               ) : (
// //                 <div className="text-sm text-gray-500">Started: {new Date(startTs).toLocaleString()}</div>
// //               )}
// //             </div>
// //           </div>

// //           <div className="mt-2 flex items-center gap-4">
// //             <a href={`mailto:${email}`} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border hover:shadow-sm">
// //               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 6.5C3 5.67157 3.67157 5 4.5 5H19.5C20.3284 5 21 5.67157 21 6.5V17.5C21 18.3284 20.3284 19 19.5 19H4.5C3.67157 19 3 18.3284 3 17.5V6.5Z" stroke="#374151" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M21 6.5L12 12.5L3 6.5" stroke="#374151" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
// //               <span className="text-sm text-gray-700">{email}</span>
// //             </a>

// //             <a href={`https://wa.me/${phone.replace(/[^0-9+]/g, '')}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-50 border border-green-100 hover:shadow-sm">
// //               {/* WhatsApp icon */}
// //               <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none"><path d="M21 12.002c0 4.97-4.03 9-9 9a8.93 8.93 0 0 1-4.46-1.17L3 21l1.36-4.54A8.93 8.93 0 0 1 3 12.002c0-4.97 4.03-9 9-9s9 4.03 9 9z" stroke="#075E54" strokeWidth="1" fill="#25D366"/><path d="M17.5 14.5c-.3 0-1.1-.3-2.4-1.1-1.3-.8-2.1-1.1-2.4-1.1-.3 0-1 .1-1.6.7-.6.6-.8 1.1-1 1.2-.2.1-.5.1-.8 0-.3-.2-1.1-.9-2-1.9-1.9-1.9-1.9-4.7-.1-6.6.9-.9 1.9-1.2 2.4-1.2.5 0 1 .1 1.5.7.4.5.9 1.3 1 1.5.1.2.1.5 0 .8-.1.3-.6 1.1-.6 1.3 0 .2 0 .5.6 1.1.6.6 1.4 1.1 2.3 1.4.9.3 1.5.4 1.7.6.2.1.4.4.5.7.1.3.1.6 0 .9-.1.3-.4.6-.8.6z" fill="#fff"/></svg>
// //               <span className="text-sm text-gray-700">{phone}</span>
// //             </a>
// //           </div>

// //           <div className="mt-4 text-xs text-gray-400">This countdown uses your browser's storage — if you clear site data or use a different device/browser, the 48-hour timer will start again.</div>
// //         </div>
// //       </div>
// //     </main>
// //   )
// // }








// 'use client'

// // app/page.tsx — Under Construction Page (Next.js App Router)
// // Tailwind CSS + Modern Responsive Illustration
// // Countdown ends exactly 2 days after: 01 December 2025

// import { useEffect, useState } from 'react'

// const START_DATE = new Date('2025-12-01T00:00:00').getTime() // fixed start date
// const END_DATE = START_DATE + 48 * 60 * 60 * 1000 // 48 hours later

// export default function Page() {
//   const [now, setNow] = useState(Date.now())

//   useEffect(() => {
//     const id = setInterval(() => setNow(Date.now()), 1000)
//     return () => clearInterval(id)
//   }, [])

//   const remainingMs = Math.max(0, END_DATE - now)
//   const isLive = remainingMs <= 0

//   function format(ms) {
//     const totalSeconds = Math.floor(ms / 1000)
//     const hours = Math.floor(totalSeconds / 3600)
//     const minutes = Math.floor((totalSeconds % 3600) / 60)
//     const seconds = totalSeconds % 60
//     return `${String(hours).padStart(2, '0')}h : ${String(minutes).padStart(2, '0')}m : ${String(seconds).padStart(2, '0')}s`
//   }

//   const email = 'Krishna@fashtra.com'
//   const phone = '+918804530834'

//   return (
//     <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-6 text-white">
//       <div className="max-w-5xl w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden grid md:grid-cols-2">

//         {/* Better Modern Image */}
//         <div className="p-6 flex items-center justify-center bg-black/30">
//           <img 
//             src="https://cdni.iconscout.com/illustration/free/preview/free-website-under-construction-illustration-download-in-svg-png-gif-file-formats--maintenance-laptop-characters-coding-pack-graphics-6708014.png" 
//             alt="Under Construction"
//             className="w-full h-auto rounded-xl shadow-lg"
//           />
//         </div>

//         {/* Right Section */}
//         <div className="p-8 flex flex-col justify-center gap-6">
//           <h1 className="text-4xl font-extrabold">Website Under Construction 🚧</h1>
//           <p className="text-gray-300">We started working on this website from <b>1 December 2025</b> and will be live after a 48‑hour setup window.</p>

//           <div className="mt-2 p-4 rounded-xl bg-white/10 border border-white/20">
//             {isLive ? (
//               <div className="text-green-400 font-bold text-xl">We are LIVE now! 🎉</div>
//             ) : (
//               <>
//                 <div className="text-sm text-gray-400">Time remaining</div>
//                 <div className="text-3xl font-mono mt-1">{format(remainingMs)}</div>
//               </>
//             )}
//           </div>

//           {/* Contacts */}
//           <div className="flex items-center gap-4 mt-2">
//             <a href={`mailto:${email}`} className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg flex items-center gap-2 hover:bg-white/20">
//               <span>📧</span>
//               <span>{email}</span>
//             </a>

//             <a href={`https://wa.me/${phone}`} className="px-4 py-2 bg-green-600 rounded-lg flex items-center gap-2 hover:bg-green-700">
//               <span>🟢</span>
//               <span>{phone}</span>
//             </a>
//           </div>

//         </div>
//       </div>
//     </main>
//   )
// }












// pages/index.jsx
"use client";
import { useEffect, useState } from "react";

const STORAGE_KEY = "under_construction_start_ts";
const DURATION_MS = 48 * 60 * 60 * 1000; // 48 hours

export default function UnderConstruction() {
  const [startTs, setStartTs] = useState<number | null>(null);
  // eslint-disable-next-line react-hooks/purity
  const [now, setNow] = useState(Date.now());

  // ---- Load or create timestamp ----
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = Number(raw);
        if (!Number.isNaN(parsed)) {
          setStartTs(parsed);
        } else {
          const ts = Date.now();
          localStorage.setItem(STORAGE_KEY, String(ts));
          setStartTs(ts);
        }
      } else {
        const ts = Date.now();
        localStorage.setItem(STORAGE_KEY, String(ts));
        setStartTs(ts);
      }
    } catch (e) {
      const ts = Date.now();
      setStartTs(ts);
    }
  }, []);

  // ---- Update current time every second ----
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!startTs) return null;

  const elapsed = now - startTs;
  const remainingMs = Math.max(0, DURATION_MS - elapsed);
  const isLive = remainingMs <= 0;

  function format(ms: number) {
    const totalSeconds = Math.floor(ms / 1000);
    const days = Math.floor(totalSeconds / (24 * 3600));
    const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (days > 0) {
      return `${days}d ${String(hours).padStart(2, "0")}h ${String(
        minutes
      ).padStart(2, "0")}m ${String(seconds).padStart(2, "0")}s`;
    }

    return `${String(hours).padStart(2, "0")}h:${String(minutes).padStart(
      2,
      "0"
    )}m:${String(seconds).padStart(2, "0")}s`;
  }

  // CONTACT INFO UPDATED
  const email = "jktechnology007@gmail.com";   // UPDATED EMAIL
  const phone = "+918804530834";

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-4xl w-full bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden grid md:grid-cols-2">
        
        {/* SVG ILLUSTRATION */}
        <div className="p-8 flex items-center justify-center">
          <svg
            viewBox="0 0 800 600"
            className="w-full h-auto max-h-80"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="g" x1="0" x2="1">
                <stop offset="0" stopColor="#7c3aed" />
                <stop offset="1" stopColor="#06b6d4" />
              </linearGradient>
            </defs>

            <rect rx="20" width="100%" height="100%" fill="url(#g)" opacity="0.08" />

            <g transform="translate(60,60)">
              <rect x="0" y="0" width="320" height="220" rx="18" fill="#fff" opacity="0.9" />
              <g transform="translate(20,20)">
                <rect x="0" y="0" width="120" height="14" rx="6" fill="#e6e6f0" />
                <rect x="0" y="28" width="260" height="14" rx="6" fill="#eef2ff" />
                <rect x="0" y="56" width="200" height="14" rx="6" fill="#eef2ff" />
                <circle cx="260" cy="100" r="36" fill="#fff" stroke="rgba(0,0,0,0.04)" />
              </g>
            </g>

            <g transform="translate(420,120)">
              <path d="M0 120 C40 40, 160 40, 200 120 L200 220 L0 220 Z" fill="#fff" opacity="0.95" />
              <rect x="20" y="20" width="160" height="24" rx="8" fill="#eef2ff" />
              <rect x="20" y="60" width="120" height="12" rx="6" fill="#e6e6f0" />
              <rect x="20" y="84" width="90" height="12" rx="6" fill="#e6e6f0" />
            </g>
          </svg>
        </div>

        {/* RIGHT CONTENT */}
        <div className="p-8 flex flex-col justify-center gap-6">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            We&apos;re{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-teal-400">
              Under Construction
            </span>
          </h1>

          <p className="text-gray-600">
            We&apos;re putting the finishing touches on our website.
            <br />
            <strong className="text-purple-600">We are updating our website…</strong> {/* ADDED TEXT */}
            <br />
            The site will go live 48 hours after your first visit.
          </p>

          <div className="flex items-center gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-500">Time remaining</div>
              <div className="text-2xl font-mono mt-1">
                {isLive ? "0h:00m:00s" : format(remainingMs)}
              </div>
            </div>

            <div className="flex-1">
              {isLive ? (
                <div className="p-4 bg-green-50 rounded-lg border border-green-100 text-green-700 font-semibold">
                  We are live now — welcome! 🎉
                </div>
              ) : (
                <div className="text-sm text-gray-500">
                  Started: {new Date(startTs).toLocaleString()}
                </div>
              )}
            </div>
          </div>

          {/* CONTACT BUTTONS */}
          <div className="mt-2 flex items-center gap-4">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border hover:shadow-sm"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 6.5C3 5.67157 3.67157 5 4.5 5H19.5C20.3284 5 21 5.67157 21 6.5V17.5C21 18.3284 20.3284 19 19.5 19H4.5C3.67157 19 3 18.3284 3 17.5V6.5Z"
                  stroke="#374151"
                  strokeWidth="1.2"
                />
                <path
                  d="M21 6.5L12 12.5L3 6.5"
                  stroke="#374151"
                  strokeWidth="1.2"
                />
              </svg>
              <span className="text-sm text-gray-700">{email}</span>
            </a>

            <a
              href={`https://wa.me/${phone.replace(/[^0-9+]/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-50 border border-green-100 hover:shadow-sm"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M21 12.002c0 4.97-4.03 9-9 9a8.93 8.93 0 0 1-4.46-1.17L3 21l1.36-4.54A8.93 8.93 0 0 1 3 12.002c0-4.97 4.03-9 9-9s9 4.03 9 9z"
                  stroke="#075E54"
                  strokeWidth="1"
                  fill="#25D366"
                />
                <path
                  d="M17.5 14.5c-.3 0-1.1-.3-2.4-1.1-1.3-.8-2.1-1.1-2.4-1.1-.3 0-1 .1-1.6.7-.6.6-.8 1.1-1 1.2-.2.1-.5.1-.8 0-.3-.2-1.1-.9-2-1.9-1.9-1.9-1.9-4.7-.1-6.6.9-.9 1.9-1.2 2.4-1.2.5 0 1 .1 1.5.7.4.5.9 1.3 1 1.5.1.2.1.5 0 .8-.1.3-.6 1.1-.6 1.3 0 .2 0 .5.6 1.1.6.6 1.4 1.1 2.3 1.4.9.3 1.5.4 1.7.6.2.1.4.4.5.7.1.3.1.6 0 .9-.1.3-.4.6-.8.6z"
                  fill="#fff"
                />
              </svg>
              <span className="text-sm text-gray-700">{phone}</span>
            </a>
          </div>

          <div className="mt-4 text-xs text-gray-400">
            This countdown uses your browser storage. Clearing site data resets the timer.
          </div>
        </div>
      </div>
    </main>
  );
}
