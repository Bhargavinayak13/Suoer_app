// import React, { useState, useEffect } from "react";
// import { useStore } from "../store/useStore";

// // ─── TIMER WIDGET (Figma style - up/down arrows) ──────────────────────────────
// export const TimerWidget = () => {
//   const [hours, setHours] = useState(5);
//   const [minutes, setMinutes] = useState(9);
//   const [seconds, setSeconds] = useState(0);
//   const [total, setTotal] = useState(0);
//   const [initTotal, setInitTotal] = useState(0);
//   const [running, setRunning] = useState(false);

//   const CIRCUMFERENCE = 2 * Math.PI * 54;

//   useEffect(() => {
//     if (!running || total <= 0) return;
//     const timer = setInterval(() => {
//       setTotal((t) => {
//         if (t <= 1) { setRunning(false); alert("⏰ Timer finished!"); return 0; }
//         return t - 1;
//       });
//     }, 1000);
//     return () => clearInterval(timer);
//   }, [running]);

//   const displayH = Math.floor(total / 3600);
//   const displayM = Math.floor((total % 3600) / 60);
//   const displayS = total % 60;
//   const progress = initTotal > 0 ? (total / initTotal) * CIRCUMFERENCE : CIRCUMFERENCE;

//   const handleStart = () => {
//     if (running) return;
//     const t = hours * 3600 + minutes * 60 + seconds;
//     if (t <= 0) return;
//     setTotal(t); setInitTotal(t); setRunning(true);
//   };

//   const ArrowBtn = ({ onClick, dir }) => (
//     <button onClick={onClick} disabled={running}
//       className="text-gray-400 hover:text-white disabled:opacity-30 text-base leading-none">
//       {dir === "up" ? "▲" : "▼"}
//     </button>
//   );

//   return (
//     <div className="bg-gray-900 rounded-3xl p-5 shadow-xl">
//       <div className="flex items-center gap-4">
//         {/* Circle */}
//         <div className="relative w-28 h-28 flex-shrink-0">
//           <svg className="transform -rotate-90 w-28 h-28" viewBox="0 0 120 120">
//             <circle cx="60" cy="60" r="54" fill="none" stroke="#1f2937" strokeWidth="7" />
//             <circle cx="60" cy="60" r="54" fill="none" stroke="#f87171" strokeWidth="7"
//               strokeDasharray={`${running ? progress : CIRCUMFERENCE} ${CIRCUMFERENCE}`}
//               strokeLinecap="round" />
//           </svg>
//           <div className="absolute inset-0 flex items-center justify-center">
//             <p className="text-white text-sm font-bold font-mono">
//               {String(running ? displayH : hours).padStart(2,"0")}:
//               {String(running ? displayM : minutes).padStart(2,"0")}:
//               {String(running ? displayS : seconds).padStart(2,"0")}
//             </p>
//           </div>
//         </div>

//         {/* Controls */}
//         <div className="flex-1">
//           <div className="flex gap-5 mb-3 justify-center">
//             {[
//               { label: "Hours",   val: hours,   setter: setHours,   max: 23 },
//               { label: "Minutes", val: minutes, setter: setMinutes, max: 59 },
//               { label: "Seconds", val: seconds, setter: setSeconds, max: 59 },
//             ].map(({ label, val, setter, max }) => (
//               <div key={label} className="flex flex-col items-center gap-1">
//                 <span className="text-gray-400 text-xs">{label}</span>
//                 <ArrowBtn dir="up" onClick={() => setter((v) => Math.min(max, v + 1))} />
//                 <span className="text-white font-bold text-xl w-8 text-center">
//                   {String(val).padStart(2, "0")}
//                 </span>
//                 <ArrowBtn dir="down" onClick={() => setter((v) => Math.max(0, v - 1))} />
//               </div>
//             ))}
//           </div>
//           <button onClick={handleStart} disabled={running}
//             className="w-full bg-gradient-to-r from-red-400 to-orange-400 text-white py-2 rounded-xl font-bold text-sm disabled:opacity-50">
//             Start
//           </button>
//           <div className="grid grid-cols-2 gap-2 mt-2">
//             <button onClick={() => setRunning(false)} disabled={!running}
//               className="bg-gray-700 hover:bg-gray-600 text-white py-1.5 rounded-xl font-bold text-xs disabled:opacity-40">
//               Pause
//             </button>
//             <button onClick={() => { setRunning(false); const t = hours*3600+minutes*60+seconds; setTotal(t); setInitTotal(t); }}
//               className="bg-gray-700 hover:bg-gray-600 text-white py-1.5 rounded-xl font-bold text-xs">
//               Reset
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // ─── NOTES WIDGET ──────────────────────────────────────────────────────────────
// export const NotesWidget = () => {
//   const notes = useStore((state) => state.notes);
//   const setNotes = useStore((state) => state.setNotes);
//   return (
//     <div className="bg-yellow-400 rounded-3xl p-6 shadow-xl h-full flex flex-col">
//       <h2 className="text-2xl font-bold text-gray-900 mb-4">All notes</h2>
//       <textarea
//         value={notes}
//         onChange={(e) => setNotes(e.target.value)}
//         placeholder="This is how I am going to learn MERN Stack in next 3 months."
//         className="flex-1 bg-yellow-200 text-gray-900 p-4 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-yellow-600 placeholder-gray-600 font-medium text-sm min-h-[300px]"
//       />
//       <button onClick={() => setNotes("")}
//         className="mt-4 w-full bg-yellow-600 hover:bg-yellow-700 text-white py-2 rounded-xl font-bold transition-colors">
//         Clear
//       </button>
//     </div>
//   );
// };

// // ─── NEWS WIDGET ───────────────────────────────────────────────────────────────
// export const NewsWidget = () => {
//   const [index, setIndex] = useState(0);
//   const articles = [
//     {
//       title: "Want to climb Mount Everest?",
//       desc: "In the years since human beings first reached the summit of Mount Everest in 1953, climbing the world's highest mountain has changed dramatically. Today, hundreds of mountaineers manage the feat each year thanks to improvements in knowledge, technology, and the significant infrastructure provided by commercially guided expeditions that provide a veritable highway up the mountain for those willing to accept both the......",
//       source: "Travel Updates", date: "2-20-2023", time: "07:35 PM",
//       img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
//     },
//     {
//       title: "Technology Breakthrough in AI",
//       desc: "New AI systems are making major advances in healthcare and medicine. Scientists announce a breakthrough in artificial intelligence that will transform how we work and live in the future.",
//       source: "Tech Today", date: "2-21-2023", time: "09:15 AM",
//       img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&h=400&fit=crop",
//     },
//     {
//       title: "Climate Summit Reaches Deal",
//       desc: "World leaders make a historic agreement to combat climate change. Global commitment to reduce emissions marks a turning point in environmental policy across nations.",
//       source: "News World", date: "2-22-2023", time: "03:45 PM",
//       img: "https://images.unsplash.com/photo-1569163139394-de4798aa62b2?w=600&h=400&fit=crop",
//     },
//   ];

//   useEffect(() => {
//     const t = setInterval(() => setIndex((i) => (i + 1) % articles.length), 5000);
//     return () => clearInterval(t);
//   }, []);

//   const article = articles[index];
//   return (
//     <div className="bg-white rounded-3xl overflow-hidden shadow-2xl h-full flex flex-col">
//       <div className="relative">
//         <img src={article.img} alt="news" className="w-full h-52 object-cover" />
//         <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
//           <h3 className="text-white font-bold text-xl leading-tight">{article.title}</h3>
//           <p className="text-gray-300 text-xs mt-1">{article.date} | {article.time}</p>
//         </div>
//       </div>
//       <div className="p-5 flex-1 flex flex-col">
//         <p className="text-gray-700 text-sm leading-relaxed flex-1">{article.desc}</p>
//         <div className="border-t border-gray-200 pt-4 mt-4">
//           <p className="text-gray-500 text-xs font-semibold mb-2">{article.source}</p>
//           <div className="flex gap-2">
//             {articles.map((_, idx) => (
//               <div key={idx} onClick={() => setIndex(idx)}
//                 className={`h-1 flex-1 rounded-full cursor-pointer transition-all ${idx === index ? "bg-blue-500" : "bg-gray-300"}`} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };
import React, { useState, useEffect } from "react";
import { useStore } from "../store/useStore";

/* PROFILE */

export const ProfileWidget = ({ user, categories }) => {
  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-5 h-[180px]">

      <div className="flex gap-4">

        <img
          src="https://i.pravatar.cc/150"
          alt=""
          className="w-24 h-24 rounded-3xl object-cover border-4 border-white"
        />

        <div>
          <h3 className="text-white text-xl font-bold">
            {user.name || "KK Vinay"}
          </h3>

          <p className="text-gray-200 text-sm">
            {user.email || "vinay090@gmail.com"}
          </p>

          <p className="text-white text-3xl font-bold mt-2">
            {user.username || "vinay060"}
          </p>
        </div>

      </div>

      <div className="flex flex-wrap gap-2 mt-4">

        {(categories.length
          ? categories
          : ["Horror", "Thriller", "Action", "Fiction"]
        ).map((cat) => (
          <span
            key={cat}
            className="bg-white/20 px-4 py-1 rounded-full text-white text-xs"
          >
            {cat}
          </span>
        ))}

      </div>

    </div>
  );
};

/* WEATHER */

export const WeatherWidget = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(t);
  }, []);

  return (
    <div>

      <div className="bg-pink-500 text-white flex justify-between px-4 py-2 rounded-t-2xl font-bold">
        <span>{time.toLocaleDateString()}</span>
        <span>
          {time.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>

      <div className="bg-[#11194d] rounded-b-2xl p-4">

        <div className="flex justify-between items-center">

          <div className="text-center">
            <div className="text-5xl">🌧️</div>
            <p className="text-white text-sm">
              Heavy Rain
            </p>
          </div>

          <div>
            <h2 className="text-white text-4xl font-bold">
              24°C
            </h2>
          </div>

          <div className="text-white text-sm">
            <p>3.7 km/h</p>
            <p>Wind</p>
          </div>

        </div>

        <div className="grid grid-cols-2 mt-4 text-white text-sm">

          <div>
            <p>1010 mbar</p>
            <span className="text-xs">Pressure</span>
          </div>

          <div>
            <p>83%</p>
            <span className="text-xs">Humidity</span>
          </div>

        </div>

      </div>

    </div>
  );
};

/* TIMER */

export const TimerWidget = () => {
  const [seconds, setSeconds] = useState(18540);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const t = setInterval(() => {
      setSeconds((s) => s - 1);
    }, 1000);

    return () => clearInterval(t);
  }, [running]);

  const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");

  return (
    <div className="bg-[#16193a] rounded-3xl p-6 h-[230px]">

      <div className="flex justify-between items-center">

        <div className="w-40 h-40 rounded-full border-[10px] border-red-400 flex items-center justify-center">
          <span className="text-white text-3xl font-bold">
            {h}:{m}:{s}
          </span>
        </div>

        <div className="text-white">
          <p>Hours</p>
          <p className="text-4xl">05</p>
        </div>

        <div className="text-white">
          <p>Minutes</p>
          <p className="text-4xl">09</p>
        </div>

        <div className="text-white">
          <p>Seconds</p>
          <p className="text-4xl">00</p>
        </div>

      </div>

      <button
        onClick={() => setRunning(true)}
        className="mt-4 w-full bg-red-400 py-2 rounded-full text-white font-bold"
      >
        Start
      </button>

    </div>
  );
};

/* NOTES */

export const NotesWidget = () => {
  const notes = useStore((s) => s.notes);
  const setNotes = useStore((s) => s.setNotes);

  return (
    <div className="bg-[#f5ca5c] h-[560px] rounded-3xl p-6">

      <h2 className="text-4xl font-bold mb-5">
        All notes
      </h2>

      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="w-full h-[430px] bg-transparent resize-none outline-none"
      />

    </div>
  );
};

/* NEWS */

export const NewsWidget = () => {
  const [article, setArticle] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/1")
      .then((r) => r.json())
      .then((d) => setArticle(d));
  }, []);

  if (!article) return null;

  return (
    <div className="bg-white rounded-3xl overflow-hidden h-[560px]">

      <div className="relative">

        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3"
          className="w-full h-[280px] object-cover"
          alt=""
        />

        <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-4">
          <h2 className="text-white text-3xl font-bold">
            Want to climb Mount Everest?
          </h2>
        </div>

      </div>

      <div className="p-5">

        <p className="text-gray-700 leading-7">
          {article.body}
        </p>

      </div>

    </div>
  );
};