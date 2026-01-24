import { useEffect, useState } from 'react'

/**
 * Ventex "V" mark as SVG with a precise, vector-like draw animation.
 * - Plays once when `play` becomes true.
 * - No loops, no glow, no gimmicks.
 */
export default function VMark({
  className = '',
  stroke = '#f97316', // Primary orange accent
  strokeWidthOuter = 6,
  strokeWidthInner = 4,
  play = false,
  durationMs = 700,
  delayMs = 0,
  slow = false,
}) {
  const [armed, setArmed] = useState(false)

  useEffect(() => {
    if (!play) return
    // Arm on next tick to ensure CSS animations reliably start.
    const t = setTimeout(() => setArmed(true), 20)
    return () => clearTimeout(t)
  }, [play])

  const durOuter = slow ? Math.max(durationMs, 1200) : durationMs
  const durInner = slow ? Math.max(Math.round(durationMs * 0.75), 900) : Math.round(durationMs * 0.72)

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M 20 20 L 50 80 L 80 20"
        stroke={stroke}
        strokeWidth={strokeWidthOuter}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`vmark-path vmark-outer ${armed ? 'vmark-animate' : ''}`}
      />
      <path
        d="M 35 25 L 50 55 L 65 25"
        stroke={stroke}
        strokeWidth={strokeWidthInner}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`vmark-path vmark-inner ${armed ? 'vmark-animate' : ''}`}
      />

      <style jsx>{`
        .vmark-path {
          opacity: 0;
        }
        .vmark-outer {
          stroke-dasharray: 140;
          stroke-dashoffset: 140;
        }
        .vmark-inner {
          stroke-dasharray: 80;
          stroke-dashoffset: 80;
        }

        .vmark-animate.vmark-outer {
          animation: vmarkDrawOuter ${durOuter}ms cubic-bezier(0.22, 0, 0.2, 1) ${delayMs}ms forwards;
        }
        .vmark-animate.vmark-inner {
          animation: vmarkDrawInner ${durInner}ms cubic-bezier(0.22, 0, 0.2, 1) ${delayMs + 90}ms forwards;
        }

        @keyframes vmarkDrawOuter {
          0% {
            opacity: 0;
            stroke-dashoffset: 140;
          }
          1% {
            opacity: 1;
          }
          100% {
            opacity: 1;
            stroke-dashoffset: 0;
          }
        }

        @keyframes vmarkDrawInner {
          0% {
            opacity: 0;
            stroke-dashoffset: 80;
          }
          1% {
            opacity: 1;
          }
          100% {
            opacity: 1;
            stroke-dashoffset: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .vmark-path {
            opacity: 1;
            stroke-dashoffset: 0;
            animation: none !important;
          }
        }
      `}</style>
    </svg>
  )
}

