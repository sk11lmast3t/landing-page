import VMark from './VMark'

/**
 * GPU-inspired geometric footer signature.
 * Concept: parallel vectors converge and align, then the V resolves as the final element.
 * - Triggered externally via `play` (in-view once).
 * - Plays once, then remains static.
 * - SVG + CSS only; no loops; no glow; reduced-motion safe.
 */
export default function FooterSignature({ play }) {
  return (
    <div className="relative w-full flex justify-center">
      <svg
        viewBox="0 0 900 360"
        className="w-full max-w-5xl h-[260px] md:h-[320px]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        {/* Field (subtle, static) - light gray on white */}
        <g opacity="0.12" stroke="#d1d5db" strokeWidth="1">
          {Array.from({ length: 9 }).map((_, i) => {
            const y = 70 + i * 24
            return <path key={`h-${i}`} d={`M 90 ${y} L 810 ${y}`} />
          })}
          {Array.from({ length: 9 }).map((_, i) => {
            const x = 210 + i * 48
            return <path key={`v-${i}`} d={`M ${x} 60 L ${x} 300`} />
          })}
        </g>

        {/* Parallel compute lanes -> converge (animated) - neutral gray */}
        <g
          className={play ? 'sig-armed' : ''}
          stroke="#9ca3af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity="0.48"
        >
          {/* Left lanes */}
          <path className="sig-lane sig-lane-1" d="M 95 110 L 320 110 L 420 170" />
          <path className="sig-lane sig-lane-2" d="M 95 150 L 330 150 L 420 180" />
          <path className="sig-lane sig-lane-3" d="M 95 190 L 320 190 L 420 190" />
          <path className="sig-lane sig-lane-4" d="M 95 230 L 330 230 L 420 200" />

          {/* Right lanes */}
          <path className="sig-lane sig-lane-5" d="M 805 110 L 580 110 L 480 170" />
          <path className="sig-lane sig-lane-6" d="M 805 150 L 570 150 L 480 180" />
          <path className="sig-lane sig-lane-7" d="M 805 190 L 580 190 L 480 190" />
          <path className="sig-lane sig-lane-8" d="M 805 230 L 570 230 L 480 200" />
        </g>

        {/* Nodes (lock-in moment) - neutral gray */}
        <g className={play ? 'sig-armed' : ''} opacity="0.85">
          {[
            [420, 170],
            [420, 180],
            [420, 190],
            [420, 200],
            [480, 170],
            [480, 180],
            [480, 190],
            [480, 200],
          ].map(([cx, cy], idx) => (
            <circle
              key={`n-${idx}`}
              className="sig-node"
              cx={cx}
              cy={cy}
              r="2.2"
              fill="#9ca3af"
            />
          ))}
        </g>

        {/* Final V (large, centered) */}
        <g transform="translate(0 0)">
          <foreignObject x="0" y="0" width="900" height="360">
            <div
              xmlns="http://www.w3.org/1999/xhtml"
              className="w-full h-full flex items-center justify-center"
            >
              <VMark
                className="w-40 h-40 md:w-56 md:h-56"
                play={play}
                slow
                durationMs={1750}
                delayMs={600}
                strokeWidthOuter={5}
                strokeWidthInner={3.5}
                stroke="#f97316"
              />
            </div>
          </foreignObject>
        </g>
      </svg>

      <style jsx>{`
        .sig-lane {
          stroke-dasharray: 520;
          stroke-dashoffset: 520;
          opacity: 0;
        }

        /* Nodes appear as a “lock” beat, not a pulse */
        .sig-node {
          opacity: 0;
          transform-origin: center;
        }

        .sig-armed .sig-lane {
          animation: laneDraw 1325ms cubic-bezier(0.22, 0, 0.2, 1) forwards;
        }
        .sig-armed .sig-lane-1 { animation-delay: 40ms; }
        .sig-armed .sig-lane-2 { animation-delay: 90ms; }
        .sig-armed .sig-lane-3 { animation-delay: 140ms; }
        .sig-armed .sig-lane-4 { animation-delay: 190ms; }
        .sig-armed .sig-lane-5 { animation-delay: 60ms; }
        .sig-armed .sig-lane-6 { animation-delay: 110ms; }
        .sig-armed .sig-lane-7 { animation-delay: 160ms; }
        .sig-armed .sig-lane-8 { animation-delay: 210ms; }

        .sig-armed .sig-node {
          animation: nodeIn 520ms cubic-bezier(0.22, 0, 0.2, 1) 520ms forwards;
        }

        @keyframes laneDraw {
          0% {
            opacity: 0;
            stroke-dashoffset: 520;
          }
          8% {
            opacity: 1;
          }
          100% {
            opacity: 1;
            stroke-dashoffset: 0;
          }
        }

        @keyframes nodeIn {
          0% {
            opacity: 0;
            transform: scale(0.96);
          }
          100% {
            opacity: 0.85;
            transform: scale(1);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .sig-lane {
            opacity: 1 !important;
            stroke-dashoffset: 0 !important;
            animation: none !important;
          }
          .sig-node {
            opacity: 1 !important;
            animation: none !important;
          }
        }
      `}</style>
    </div>
  )
}

