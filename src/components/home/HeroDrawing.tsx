import { MascotPupils } from './MascotPupils';

const RING_TEXT = 'WEBSITES • AI RECEPTIONISTS • AUTOMATION • AI VIDEO • SOFTWARE • SUPPORT • ';

/** Small service icons orbiting the mascot, placed on the 100px orbit around (200,150). */
const planets = [
  {
    at: [123, 86],
    bg: 'fill-paper',
    icon: <rect className="fill-brand-navy" x="-10" y="-7" width="20" height="14" rx="3" />,
  },
  {
    at: [300, 159],
    bg: 'fill-rule',
    icon: (
      <path
        className="fill-none stroke-brand-navy"
        strokeWidth="3"
        d="M-8 0 c0 -6 6 -6 8 0 c2 6 8 6 8 0 c0 -6 -6 -6 -8 0 c-2 6 -8 6 -8 0Z"
      />
    ),
  },
  {
    at: [250, 237],
    bg: 'fill-rule',
    icon: <path className="fill-brand-navy" d="M-9 -7 h18 v11 h-10 l-6 5 v-5 h-2 Z" />,
  },
  {
    at: [123, 214],
    bg: 'fill-paper',
    icon: <path className="fill-brand-navy" d="M-4 -7 L-4 7 L8 0 Z" />,
  },
];

/**
 * Hero art: a small gold AI helper waving from the centre, the services
 * orbiting it, and a ring of words that turns slowly. The mascot waves once
 * on load, again on hover, blinks now and then, and its eyes follow the cursor.
 */
export function HeroDrawing() {
  return (
    <div className="mx-auto w-full max-w-[620px]" aria-hidden="true">
      <svg viewBox="0 0 400 300" className="block w-full" strokeLinecap="round">
        <defs>
          <path id="hero-ring" d="M200 150 m-128 0 a128 128 0 1 1 256 0 a128 128 0 1 1 -256 0" />
        </defs>

        <rect className="fill-brand-navy" width="400" height="300" rx="22" />
        <circle className="fill-none stroke-rule" cx="200" cy="150" r="100" strokeWidth="2" strokeDasharray="3 8" />

        <g className="hero-ring">
          <text className="font-display fill-brand-gold" fontSize="12.5" fontWeight="900">
            <textPath href="#hero-ring" textLength="796" lengthAdjust="spacing">
              {RING_TEXT}
            </textPath>
          </text>
        </g>

        {planets.map(({ at: [x, y], bg, icon }, i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle className={bg} r="18" />
            {icon}
          </g>
        ))}

        <g className="hero-mascot">
          <line className="stroke-paper" x1="200" y1="102" x2="200" y2="82" strokeWidth="5" />
          <circle className="fill-brand-gold" cx="200" cy="76" r="8" />
          <path
            className="fill-brand-gold"
            d="M200 100 C240 100 254 122 254 156 C254 194 236 206 200 206 C164 206 146 194 146 156 C146 122 160 100 200 100 Z"
          />
          <g className="hero-arm">
            <path className="stroke-brand-gold" d="M250 152 L274 120" strokeWidth="13" />
            <circle className="fill-brand-gold" cx="277" cy="115" r="10" />
          </g>
          <g className="hero-blink">
            <ellipse className="fill-white" cx="183" cy="145" rx="12" ry="14" />
            <ellipse className="fill-white" cx="217" cy="145" rx="12" ry="14" />
            <MascotPupils />
          </g>
          <path className="fill-none stroke-brand-navy" d="M182 176 Q200 192 218 176" strokeWidth="6" />
          <circle className="fill-paper" cx="166" cy="170" r="6" opacity="0.45" />
          <circle className="fill-paper" cx="234" cy="170" r="6" opacity="0.45" />
        </g>
      </svg>
    </div>
  );
}
