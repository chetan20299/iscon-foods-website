import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/** Brand icon: a puri wearing a chef's hat in a ringed medallion. Files live in public/brand/. */
export function LogoMark({ className = 'h-10 w-10' }: { className?: string }) {
  return <img src="/brand/iscon-icon.svg" alt="" width={100} height={100} className={className} />
}

/** Horizontal logo (icon + ISCON + script Panipuri), text outlined so it renders identically everywhere. */
export function Logo({ light = false, className = 'h-12 w-auto' }: { light?: boolean; className?: string }) {
  return <img src={`/brand/iscon-logo-horizontal${light ? '-light' : ''}.svg`} alt="ISCON PANIPURI" width={271} height={104} className={className} />
}

/** Hero scene: a pani dispenser fills a puri held over a leaf plate. Plays once. */
export function PuriScene() {
  const reduce = useReducedMotion()
  const t = (delay: number, duration = 0.8) => (reduce ? { duration: 0 } : { delay, duration, ease: [0.2, 0.7, 0.2, 1] as const })

  return (
    <svg viewBox="0 0 420 440" className="h-auto w-full" role="img" aria-label="Illustration of a fresh panipuri being filled with pani from a covered dispenser">
      <defs>
        <radialGradient id="puri" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#ffd08a" />
          <stop offset=".55" stopColor="#f2a33c" />
          <stop offset="1" stopColor="#c9741a" />
        </radialGradient>
        <linearGradient id="pani" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#b8e6cb" />
          <stop offset="1" stopColor="#5fae86" />
        </linearGradient>
        <clipPath id="puriClip">
          <path d="M140 285c0-48 31-80 70-80s70 32 70 80-31 75-70 75-70-27-70-75Z" />
        </clipPath>
      </defs>

      {/* soft halo */}
      <motion.circle cx="210" cy="250" r="190" fill="#f2951b" opacity=".12" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 0.12 }} transition={t(0, 1.2)} />

      {/* dispenser */}
      <motion.g initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={t(0.1)}>
        <rect x="150" y="10" width="120" height="110" rx="22" fill="#fbf5e9" stroke="#0e3b2c" strokeWidth="4" />
        <rect x="162" y="40" width="96" height="66" rx="12" fill="url(#pani)" opacity=".9" />
        <rect x="140" y="2" width="140" height="22" rx="11" fill="#0e3b2c" />
        <path d="M198 120h24v14a12 12 0 0 1-24 0Z" fill="#0e3b2c" />
        <circle cx="236" cy="60" r="5" fill="#fbf5e9" opacity=".7" />
      </motion.g>

      {/* pani stream */}
      <motion.rect x="205" y="140" width="10" rx="5" fill="url(#pani)" initial={{ height: 0 }} animate={{ height: reduce ? 0 : [0, 92, 92, 0] }} transition={reduce ? { duration: 0 } : { delay: 0.9, duration: 1.8, times: [0, 0.25, 0.75, 1] }} />

      {/* leaf plate */}
      <motion.path d="M60 372c40-22 260-22 300 0-20 26-90 40-150 40s-130-14-150-40Z" fill="#2f7a4f" initial={{ scaleX: 0.6, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }} transition={t(0.2)} style={{ transformOrigin: '210px 380px' }} />
      <path d="M80 374c60-6 200-6 260 0" stroke="#9bd3b4" strokeWidth="2" fill="none" opacity=".6" />

      {/* puri */}
      <motion.g initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={t(0.35)}>
        <path d="M140 285c0-48 31-80 70-80s70 32 70 80-31 75-70 75-70-27-70-75Z" fill="url(#puri)" />
        <g clipPath="url(#puriClip)">
          <motion.rect x="130" width="160" height="200" fill="url(#pani)" opacity=".35" initial={{ y: 360 }} animate={{ y: 300 }} transition={reduce ? { duration: 0 } : { delay: 1.2, duration: 1.4 }} />
        </g>
        <ellipse cx="210" cy="232" rx="34" ry="13" fill="#5a2f05" />
        <motion.ellipse cx="210" cy="234" rx="28" ry="9" fill="url(#pani)" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={t(1.3, 0.6)} style={{ transformOrigin: '210px 234px' }} />
        <path d="M158 300c8 26 26 42 52 44" stroke="#fff3df" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".45" />
        <circle cx="178" cy="268" r="3" fill="#a35a10" opacity=".5" />
        <circle cx="240" cy="300" r="2.5" fill="#a35a10" opacity=".5" />
        <circle cx="226" cy="262" r="2" fill="#a35a10" opacity=".5" />
      </motion.g>

      {/* side puris */}
      <motion.g initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={t(0.55)}>
        <path d="M78 345c0-22 14-36 32-36s32 14 32 36-14 30-32 30-32-8-32-30Z" fill="url(#puri)" />
        <ellipse cx="110" cy="320" rx="14" ry="5" fill="#5a2f05" />
      </motion.g>
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={t(0.65)}>
        <path d="M278 345c0-22 14-36 32-36s32 14 32 36-14 30-32 30-32-8-32-30Z" fill="url(#puri)" />
        <ellipse cx="310" cy="320" rx="14" ry="5" fill="#5a2f05" />
      </motion.g>

      {/* mint leaves */}
      <motion.g initial={{ opacity: 0, rotate: -20 }} animate={{ opacity: 1, rotate: 0 }} transition={t(1.6)} style={{ transformOrigin: '345px 230px' }}>
        <path d="M330 240c4-24 22-34 40-30-2 20-20 34-40 30Z" fill="#2f7a4f" />
        <path d="M334 236c10-8 20-16 32-22" stroke="#9bd3b4" strokeWidth="2" fill="none" />
      </motion.g>
      <motion.g initial={{ opacity: 0, rotate: 20 }} animate={{ opacity: 1, rotate: 0 }} transition={t(1.75)} style={{ transformOrigin: '75px 220px' }}>
        <path d="M90 228c-4-22-20-30-36-26 2 18 18 30 36 26Z" fill="#2f7a4f" />
      </motion.g>
    </svg>
  )
}

/** Front view of the MODEL 01 cart (LED canopy, glass puri cylinder, fluted base, front bicycle), used until real photos are added. */
export function CartArt({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  const steel = `url(#steel${id})`
  return (
    <svg viewBox="0 0 360 260" className={className} role="img" aria-label="Illustration of the ISCON PANIPURI KART: round LED canopy, glass puri display, steel counter, wood-finish base and front bicycle">
      <defs>
        <linearGradient id={`steel${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#9aa3a0" />
          <stop offset=".45" stopColor="#eef1ef" />
          <stop offset="1" stopColor="#8d9692" />
        </linearGradient>
        <pattern id={`flute${id}`} width="9" height="10" patternUnits="userSpaceOnUse">
          <rect width="9" height="10" fill="#d08f3e" />
          <rect width="2.5" height="10" fill="#a8681f" />
        </pattern>
        <radialGradient id={`glow${id}`} cx=".5" cy="0" r="1">
          <stop offset="0" stopColor="#ffd98a" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* bicycle */}
      <g stroke="#1e2420" strokeWidth="4" fill="none" strokeLinecap="round">
        <circle cx="312" cy="214" r="28" />
        <path d="M262 176l36-26 14 64M298 150l-6-14h18" />
        <path d="M262 200l50 14" strokeWidth="3" />
      </g>
      <circle cx="312" cy="214" r="4" fill="#1e2420" />

      {/* canopy, LED rim, light cone */}
      <path d="M92 52h176l-26 88H118Z" fill={`url(#glow${id})`} />
      <rect x="78" y="20" width="204" height="32" rx="10" fill="#2a2320" />
      <rect x="78" y="48" width="204" height="5" rx="2.5" fill="#ffc861" />
      <circle cx="122" cy="56" r="3" fill="#fff4cf" /><circle cx="238" cy="56" r="3" fill="#fff4cf" />

      {/* pillars and hanging discs */}
      <rect x="104" y="53" width="7" height="90" fill={steel} />
      <rect x="249" y="53" width="7" height="90" fill={steel} />
      <path d="M86 66v14M70 66v14" stroke="#9aa3a0" strokeWidth="1.5" />
      <circle cx="78" cy="96" r="17" fill="#f2a33c" stroke="#7a4a12" strokeWidth="3" />
      <path d="M274 66v14M290 66v14" stroke="#9aa3a0" strokeWidth="1.5" />
      <circle cx="282" cy="96" r="17" fill="#f2a33c" stroke="#7a4a12" strokeWidth="3" />

      {/* glass cylinder full of puris */}
      <rect x="150" y="56" width="60" height="84" rx="6" fill="#dff2f7" opacity=".55" stroke="#c6dde3" strokeWidth="2" />
      <g fill="#f2a33c">
        {[0, 1, 2, 3, 4].map((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={165 + c * 15 + (r % 2) * 6} cy={129 - r * 15} r="7" />))}
      </g>
      <rect x="156" y="62" width="5" height="72" rx="2.5" fill="#fff" opacity=".6" />

      {/* steel pani dispenser and bowls */}
      <rect x="116" y="104" width="28" height="36" rx="5" fill={steel} />
      <rect x="120" y="98" width="20" height="8" rx="3" fill="#b9c1be" />
      <rect x="140" y="124" width="7" height="4" rx="1" fill="#7c8582" />
      <ellipse cx="226" cy="136" rx="11" ry="5" fill="#5fae86" />
      <ellipse cx="244" cy="137" rx="9" ry="4.5" fill="#7a3b1c" />

      {/* counter top with LED edge */}
      <rect x="62" y="140" width="236" height="10" rx="5" fill={steel} />
      <rect x="70" y="150" width="220" height="3" fill="#ffc861" />

      {/* fluted wood-finish base with front logo disc */}
      <path d="M72 153h216v66a8 8 0 0 1-8 8H80a8 8 0 0 1-8-8Z" fill={`url(#flute${id})`} />
      <rect x="66" y="225" width="228" height="5" rx="2.5" fill="#ffc861" />
      <circle cx="180" cy="190" r="29" fill="#fbf5e9" stroke="#0e3b2c" strokeWidth="5" />
      <circle cx="180" cy="190" r="22" fill="none" stroke="#f2951b" strokeWidth="2" />
      <path d="M169 195c0-6 5-10 11-10s11 4 11 10-5 9-11 9-11-3-11-9Z" fill="#f2951b" />
      <path d="M172 180a5 5 0 0 1 5-4 7 7 0 0 1 6 0 5 5 0 0 1 5 4 4 4 0 0 1-1 7h-14a4 4 0 0 1 0-7Z" fill="#fff" stroke="#0e3b2c" strokeWidth="1.5" />

      {/* side plant shelves */}
      <rect x="44" y="176" width="30" height="5" rx="2" fill="#a8681f" />
      <circle cx="54" cy="166" r="9" fill="#2f7a4f" /><circle cx="64" cy="168" r="7" fill="#3f9461" />
      <rect x="286" y="176" width="22" height="5" rx="2" fill="#a8681f" />
      <circle cx="296" cy="167" r="8" fill="#2f7a4f" />
    </svg>
  )
}

/** Small puri glyph for menu cards without a photo; tint varies by category. */
export function PuriGlyph({ pani = '#9bd3b4' }: { pani?: string }) {
  return (
    <svg viewBox="0 0 120 90" className="h-full w-full" aria-hidden="true">
      <path d="M22 54c0-22 17-36 38-36s38 14 38 36-17 32-38 32-38-10-38-32Z" fill="#f2a33c" />
      <ellipse cx="60" cy="30" rx="18" ry="7" fill="#5a2f05" />
      <ellipse cx="60" cy="31" rx="14" ry="4.5" fill={pani} />
      <path d="M34 60c4 12 13 19 26 20" stroke="#fff3df" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".5" />
    </svg>
  )
}
