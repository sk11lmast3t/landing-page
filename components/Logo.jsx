import { useEffect, useState } from 'react';

export default function Logo({ className = "", iconSize = "w-12 h-12", textSize = "text-2xl", taglineSize = "text-[0.5rem]" }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Icon Container */}
      <div className={`relative ${iconSize} flex-shrink-0`}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Outer V */}
          <path
            d="M 20 20 L 50 80 L 80 20"
            stroke="#58a6ff"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`path-v ${mounted ? 'animate' : ''}`}
          />
          {/* Inner V */}
          <path
            d="M 35 25 L 50 55 L 65 25"
            stroke="#58a6ff"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`path-v-inner ${mounted ? 'animate' : ''}`}
          />
        </svg>
      </div>

      {/* Text Container */}
      <div className="flex flex-col justify-center">
        <div className="flex items-baseline leading-none">
          <span className={`${textSize} font-bold text-[#58a6ff] tracking-tight`}>ventex</span>
          <span className={`${textSize} font-bold text-[#58a6ff] ml-1`}>AI</span>
        </div>
        <span className={`${taglineSize} font-bold text-white tracking-[0.2em] uppercase leading-none mt-1 pl-[2px]`}>
          Shape Reality
        </span>
      </div>

      <style jsx>{`
        .path-v {
          stroke-dasharray: 140; /* Approx length of outer V */
          stroke-dashoffset: 140;
          opacity: 0;
        }
        
        .path-v-inner {
          stroke-dasharray: 80; /* Approx length of inner V */
          stroke-dashoffset: 80;
          opacity: 0;
        }

        .animate {
          animation: draw 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        /* Delay the inner v slightly for a "converging" feel */
        .path-v-inner.animate {
          animation-delay: 0.1s;
        }

        @keyframes draw {
          0% {
            stroke-dashoffset: 140; /* Start hidden */
            opacity: 0;
          }
          1% {
            opacity: 1;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
