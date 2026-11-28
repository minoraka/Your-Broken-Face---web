import { useId } from 'react'
import { PRINTS } from '../data/products'

/**
 * Рисует мокап товара в SVG: силуэт вещи + принт из артов группы.
 * Когда появятся настоящие фото — замените на <img src=...>.
 */
const SHAPES = {
  tee: 'M100,40 L125,32 Q150,50 175,32 L200,40 L252,76 L232,114 L205,100 L205,266 L95,266 L95,100 L68,114 L48,76 Z',
  longsleeve:
    'M100,40 L125,32 Q150,50 175,32 L200,40 L232,72 L264,204 L240,212 L205,112 L205,266 L95,266 L95,112 L60,212 L36,204 L68,72 Z',
}
SHAPES.hoodie = SHAPES.longsleeve

function Fabric({ id, path }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-shade`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".12" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".35" />
        </linearGradient>
      </defs>
      <path d={path} fill={`url(#${id}-shade)`} />
    </>
  )
}

function Garment({ type, color, print, id }) {
  const path = SHAPES[type]
  const isLogo = print === 'logo'
  const box = isLogo ? { x: 104, y: 76, w: 92, h: 44 } : type === 'hoodie' ? { x: 112, y: 90, w: 76, h: 76 } : { x: 108, y: 66, w: 84, h: 96 }
  return (
    <g>
      {type === 'hoodie' && (
        <path d="M112,44 Q150,0 188,44 Q150,64 112,44 Z" fill={color} stroke="#000" strokeOpacity=".5" />
      )}
      <path d={path} fill={color} stroke="#000" strokeOpacity=".55" strokeWidth="1.5" />
      <path d="M125,32 Q150,50 175,32 Q150,60 125,32 Z" fill="#000" opacity=".35" />
      <defs>
        <clipPath id={`${id}-print`}>
          <rect x={box.x} y={box.y} width={box.w} height={box.h} rx="2" />
        </clipPath>
      </defs>
      <image
        href={PRINTS[print]}
        x={box.x}
        y={box.y}
        width={box.w}
        height={box.h}
        preserveAspectRatio={isLogo ? 'xMidYMid meet' : 'xMidYMid slice'}
        clipPath={`url(#${id}-print)`}
        opacity=".95"
      />
      {type === 'hoodie' && (
        <>
          <path d="M113,200 L187,200 L196,246 L104,246 Z" fill="#000" opacity=".2" stroke="#000" strokeOpacity=".4" />
          <line x1="140" y1="46" x2="138" y2="84" stroke="#ddd" strokeWidth="2" />
          <line x1="160" y1="46" x2="162" y2="84" stroke="#ddd" strokeWidth="2" />
        </>
      )}
      <Fabric id={id} path={path} />
    </g>
  )
}

function Cd({ print }) {
  return (
    <g>
      <defs>
        <radialGradient id="disc" cx=".5" cy=".5" r=".5">
          <stop offset=".12" stopColor="#222" />
          <stop offset=".14" stopColor="#ddd" />
          <stop offset=".5" stopColor="#c7f" />
          <stop offset=".75" stopColor="#9f6" />
          <stop offset="1" stopColor="#eee" />
        </radialGradient>
      </defs>
      <circle cx="198" cy="150" r="92" fill="url(#disc)" stroke="#555" />
      <circle cx="198" cy="150" r="12" fill="#2a1638" />
      <rect x="36" y="52" width="196" height="196" fill="#111" />
      <image href={PRINTS[print]} x="44" y="56" width="188" height="188" preserveAspectRatio="xMidYMid slice" />
      <rect x="36" y="52" width="10" height="196" fill="#000" opacity=".6" />
      <polygon points="46,52 150,52 46,170" fill="#fff" opacity=".18" />
      <rect x="36" y="52" width="196" height="196" fill="none" stroke="#fff" strokeOpacity=".5" />
    </g>
  )
}

function Poster({ print, wide }) {
  const w = wide ? 236 : 176
  const h = wide ? 160 : 232
  const x = 150 - w / 2
  const y = 150 - h / 2
  return (
    <g transform="rotate(-3 150 150)">
      <rect x={x + 6} y={y + 8} width={w} height={h} fill="#000" opacity=".45" />
      <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} fill="#f4f0e8" />
      <image href={PRINTS[print]} x={x} y={y} width={w} height={h} preserveAspectRatio="xMidYMid slice" />
      <rect x={x + w / 2 - 26} y={y - 16} width="52" height="20" fill="#e7ff9a" opacity=".7" transform={`rotate(4 ${x + w / 2} ${y})`} />
    </g>
  )
}

function Cap({ color, id }) {
  return (
    <g>
      <defs>
        <pattern id={`${id}-mesh`} width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0,0 L6,6 M6,0 L0,6" stroke="#000" strokeOpacity=".35" />
        </pattern>
      </defs>
      <path d="M62,176 Q62,78 150,72 Q238,78 238,176 Z" fill={color} stroke="#000" strokeOpacity=".5" />
      <path d="M170,74 Q238,80 238,176 L190,176 Z" fill={`url(#${id}-mesh)`} />
      <path d="M150,72 L150,176" stroke="#000" strokeOpacity=".3" />
      <circle cx="150" cy="73" r="5" fill={color} stroke="#000" strokeOpacity=".5" />
      <image href={PRINTS.logo} x="80" y="108" width="120" height="48" preserveAspectRatio="xMidYMid meet" />
      <path d="M50,176 Q150,160 262,180 Q282,200 250,210 Q150,194 50,196 Z" fill={color} stroke="#000" strokeOpacity=".6" />
      <path d="M50,176 Q150,160 262,180 Q150,172 50,186 Z" fill="#fff" opacity=".12" />
    </g>
  )
}

function Patch({ print, id }) {
  return (
    <g>
      <defs>
        <clipPath id={`${id}-c`}>
          <circle cx="150" cy="150" r="96" />
        </clipPath>
      </defs>
      <circle cx="154" cy="156" r="108" fill="#000" opacity=".4" />
      <circle cx="150" cy="150" r="108" fill="#a6ef1a" />
      <image href={PRINTS[print]} x="40" y="20" width="220" height="260" preserveAspectRatio="xMidYMid slice" clipPath={`url(#${id}-c)`} />
      <circle cx="150" cy="150" r="102" fill="none" stroke="#3d0f5c" strokeWidth="4" strokeDasharray="3 3" />
    </g>
  )
}

function Stickers() {
  const items = [
    { p: 'partyhard', x: 40, y: 40, r: -10, s: 110 },
    { p: 'zombie', x: 160, y: 30, r: 8, s: 100 },
    { p: 'girl', x: 30, y: 160, r: 6, s: 100 },
    { p: 'moshordie', x: 150, y: 150, r: -6, s: 110 },
  ]
  return (
    <g>
      {items.map((it) => (
        <g key={it.p} transform={`rotate(${it.r} ${it.x + it.s / 2} ${it.y + it.s / 2})`}>
          <rect x={it.x - 5} y={it.y - 5} width={it.s + 10} height={it.s + 10} rx="14" fill="#fff" />
          <image href={PRINTS[it.p]} x={it.x} y={it.y} width={it.s} height={it.s} preserveAspectRatio="xMidYMid slice" />
        </g>
      ))}
      <g transform="rotate(-8 150 150)">
        <rect x="60" y="122" width="180" height="56" rx="12" fill="#1a0a24" stroke="#fff" strokeWidth="5" />
        <image href={PRINTS.logo} x="66" y="124" width="168" height="52" />
      </g>
    </g>
  )
}

function Mug({ print, id }) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-m`} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".35" />
          <stop offset=".3" stopColor="#fff" stopOpacity=".25" />
          <stop offset=".6" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".45" />
        </linearGradient>
      </defs>
      <path d="M200,110 Q262,110 258,165 Q254,214 200,212" fill="none" stroke="#eee" strokeWidth="18" />
      <rect x="64" y="80" width="148" height="164" rx="10" fill="#f2f2f2" />
      <image href={PRINTS[print]} x="82" y="100" width="112" height="124" preserveAspectRatio="xMidYMid slice" />
      <rect x="64" y="80" width="148" height="164" rx="10" fill={`url(#${id}-m)`} />
      <ellipse cx="138" cy="82" rx="74" ry="8" fill="#ccc" />
    </g>
  )
}

function Tote() {
  return (
    <g>
      <path d="M110,110 Q110,40 150,40 Q190,40 190,110" fill="none" stroke="#e9e0cf" strokeWidth="10" />
      <rect x="62" y="104" width="176" height="170" fill="#efe6d5" stroke="#000" strokeOpacity=".3" />
      <rect x="80" y="160" width="140" height="60" fill="#1b0b26" />
      <image href={PRINTS.logo} x="84" y="162" width="132" height="56" />
    </g>
  )
}

export default function MerchImage({ product, colorId, className = '' }) {
  const id = useId().replace(/:/g, '')
  const { type, print, wide } = product.mockup
  const color = (product.colors?.find((c) => c.id === colorId) ?? product.colors?.[0])?.hex ?? '#141016'
  let inner
  if (type in SHAPES) inner = <Garment type={type} color={color} print={print} id={id} />
  else if (type === 'cd') inner = <Cd print={print} />
  else if (type === 'poster') inner = <Poster print={print} wide={wide} />
  else if (type === 'cap') inner = <Cap color={color} id={id} />
  else if (type === 'patch') inner = <Patch print={print} id={id} />
  else if (type === 'stickers') inner = <Stickers />
  else if (type === 'mug') inner = <Mug print={print} id={id} />
  else inner = <Tote />
  return (
    <svg className={`merch-img ${className}`} viewBox="0 0 300 300" role="img" aria-label={product.name}>
      {inner}
    </svg>
  )
}
