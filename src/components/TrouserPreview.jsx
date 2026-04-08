export default function TrouserPreview({ fabricColor = '#3d3d3d', pattern = 'solid', selections = {} }) {
  const {
    hemWidth = 'medium',
    turnUp = 'none',
    tailoredWaistband = 'elegant-white',
    trousersPleats = 'one',
    belt = 'belt-loops',
    backPockets = 'with',
    coinPocket = 'without',
    suspenderButtons = 'without',
    flyFront = 'zipper',
  } = selections;

  const darken = (hex, amt) => {
    let c = hex.replace('#', '');
    if (c.length === 3) c = c[0]+c[0]+c[1]+c[1]+c[2]+c[2];
    const num = parseInt(c, 16);
    const r = Math.max(0, (num >> 16) - amt);
    const g = Math.max(0, ((num >> 8) & 0x00FF) - amt);
    const b = Math.max(0, (num & 0x0000FF) - amt);
    return `rgb(${r},${g},${b})`;
  };
  const lighten = (hex, amt) => {
    let c = hex.replace('#', '');
    if (c.length === 3) c = c[0]+c[0]+c[1]+c[1]+c[2]+c[2];
    const num = parseInt(c, 16);
    const r = Math.min(255, (num >> 16) + amt);
    const g = Math.min(255, ((num >> 8) & 0x00FF) + amt);
    const b = Math.min(255, (num & 0x0000FF) + amt);
    return `rgb(${r},${g},${b})`;
  };

  const waistbandColor = tailoredWaistband === 'elegant-white' ? '#e8e2d8' : fabricColor;
  const hemOffset = hemWidth === 'narrow' ? 8 : hemWidth === 'wide' ? -8 : 0;
  const hasTurnUp = turnUp !== 'none';
  const turnUpHeight = turnUp === '3cm' ? 12 : turnUp === '4cm' ? 16 : 0;

  return (
    <svg viewBox="0 0 340 520" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="trouserBodyGrad" x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0%" stopColor={lighten(fabricColor, 15)} />
          <stop offset="30%" stopColor={fabricColor} />
          <stop offset="70%" stopColor={fabricColor} />
          <stop offset="100%" stopColor={darken(fabricColor, 22)} />
        </linearGradient>
        <linearGradient id="trouserLegLeft" x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor={lighten(fabricColor, 12)} />
          <stop offset="50%" stopColor={fabricColor} />
          <stop offset="100%" stopColor={darken(fabricColor, 18)} />
        </linearGradient>
        <linearGradient id="trouserLegRight" x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor={lighten(fabricColor, 8)} />
          <stop offset="45%" stopColor={fabricColor} />
          <stop offset="100%" stopColor={darken(fabricColor, 25)} />
        </linearGradient>
        <linearGradient id="waistbandGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lighten(waistbandColor, 10)} />
          <stop offset="100%" stopColor={darken(waistbandColor, 10)} />
        </linearGradient>
        <pattern id="trouserPinstripe" patternUnits="userSpaceOnUse" width="12" height="12">
          <rect width="12" height="12" fill="transparent"/>
          <line x1="6" y1="0" x2="6" y2="12" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8"/>
        </pattern>
      </defs>

      <g>
        {/* === WAISTBAND === */}
        <path d="M75 18 L75 48 L265 48 L265 18 Q260 12 240 10 L200 8 L170 8 L100 10 Q80 12 75 18 Z"
          fill="url(#waistbandGrad)" stroke={darken(waistbandColor, 20)} strokeWidth="0.5"/>

        {/* Waistband stitching */}
        <path d="M80 20 L260 20" fill="none" stroke={darken(waistbandColor, 15)} strokeWidth="0.4" opacity="0.4"/>
        <path d="M78 44 L262 44" fill="none" stroke={darken(waistbandColor, 15)} strokeWidth="0.4" opacity="0.4"/>

        {/* Waistband button */}
        <circle cx="170" cy="30" r="5" fill="#c4a66a" stroke="#8B6914" strokeWidth="0.7"/>
        <circle cx="170" cy="30" r="1.8" fill="none" stroke="#6b4f10" strokeWidth="0.4"/>

        {/* === BELT LOOPS === */}
        {belt === 'belt-loops' && (
          <>
            {[100, 130, 160, 195, 225, 250].map((x) => (
              <rect key={`bl-${x}`} x={x} y="12" width="5" height="40" rx="1"
                fill={fabricColor} stroke={darken(fabricColor, 15)} strokeWidth="0.5" opacity="0.7"/>
            ))}
          </>
        )}

        {/* === SIDE ADJUSTERS === */}
        {belt === 'side-adjusters' && (
          <>
            {/* Left adjuster */}
            <rect x="82" y="25" width="22" height="10" rx="2" fill={darken(fabricColor, 10)} stroke={darken(fabricColor, 25)} strokeWidth="0.5" opacity="0.7"/>
            <circle cx="88" cy="30" r="2" fill="#c4a66a" stroke="#8B6914" strokeWidth="0.4"/>
            <circle cx="98" cy="30" r="2" fill="#c4a66a" stroke="#8B6914" strokeWidth="0.4"/>
            {/* Right adjuster */}
            <rect x="236" y="25" width="22" height="10" rx="2" fill={darken(fabricColor, 10)} stroke={darken(fabricColor, 25)} strokeWidth="0.5" opacity="0.7"/>
            <circle cx="242" cy="30" r="2" fill="#c4a66a" stroke="#8B6914" strokeWidth="0.4"/>
            <circle cx="252" cy="30" r="2" fill="#c4a66a" stroke="#8B6914" strokeWidth="0.4"/>
          </>
        )}

        {/* === SUSPENDER BUTTONS === */}
        {suspenderButtons === 'with' && (
          <>
            <circle cx="110" cy="16" r="3.5" fill="#c4a66a" stroke="#8B6914" strokeWidth="0.5"/>
            <circle cx="170" cy="14" r="3.5" fill="#c4a66a" stroke="#8B6914" strokeWidth="0.5"/>
            <circle cx="230" cy="16" r="3.5" fill="#c4a66a" stroke="#8B6914" strokeWidth="0.5"/>
          </>
        )}

        {/* === LEFT LEG === */}
        <path d={`M75 48 L${68 + hemOffset} 120 L${60 + hemOffset} 250 L${55 + hemOffset} 380 L${58 + hemOffset} ${hasTurnUp ? 490 - turnUpHeight : 495} L${135 - hemOffset} ${hasTurnUp ? 490 - turnUpHeight : 495} L${140 - hemOffset} 380 L${148 - hemOffset} 250 L${155 - hemOffset} 120 L170 48 Z`}
          fill="url(#trouserLegLeft)"/>

        {/* === RIGHT LEG === */}
        <path d={`M170 48 L${185 + hemOffset} 120 L${192 + hemOffset} 250 L${200 + hemOffset} 380 L${205 + hemOffset} ${hasTurnUp ? 490 - turnUpHeight : 495} L${282 - hemOffset} ${hasTurnUp ? 490 - turnUpHeight : 495} L${280 - hemOffset} 380 L${278 - hemOffset} 250 L${272 - hemOffset} 120 L265 48 Z`}
          fill="url(#trouserLegRight)"/>

        {/* Pinstripe overlay */}
        {pattern === 'pinstripe' && (
          <>
            <path d={`M75 48 L${68 + hemOffset} 120 L${60 + hemOffset} 250 L${55 + hemOffset} 380 L${58 + hemOffset} 495 L${135 - hemOffset} 495 L${140 - hemOffset} 380 L${148 - hemOffset} 250 L${155 - hemOffset} 120 L170 48 Z`}
              fill="url(#trouserPinstripe)"/>
            <path d={`M170 48 L${185 + hemOffset} 120 L${192 + hemOffset} 250 L${200 + hemOffset} 380 L${205 + hemOffset} 495 L${282 - hemOffset} 495 L${280 - hemOffset} 380 L${278 - hemOffset} 250 L${272 - hemOffset} 120 L265 48 Z`}
              fill="url(#trouserPinstripe)"/>
          </>
        )}

        {/* === CREASE LINES (center of each leg) === */}
        <line x1="108" y1="60" x2={`${96 + hemOffset/2}`} y2={hasTurnUp ? 488 - turnUpHeight : 492}
          stroke={darken(fabricColor, 15)} strokeWidth="0.6" opacity="0.15"/>
        <line x1="232" y1="60" x2={`${244 - hemOffset/2}`} y2={hasTurnUp ? 488 - turnUpHeight : 492}
          stroke={darken(fabricColor, 15)} strokeWidth="0.6" opacity="0.15"/>

        {/* === PLEATS === */}
        {trousersPleats === 'one' && (
          <>
            <path d="M120 48 L116 95" fill="none" stroke={darken(fabricColor, 20)} strokeWidth="0.8" opacity="0.3"/>
            <path d="M220 48 L224 95" fill="none" stroke={darken(fabricColor, 20)} strokeWidth="0.8" opacity="0.3"/>
          </>
        )}
        {trousersPleats === 'two' && (
          <>
            <path d="M115 48 L112 95" fill="none" stroke={darken(fabricColor, 20)} strokeWidth="0.8" opacity="0.3"/>
            <path d="M130 48 L128 90" fill="none" stroke={darken(fabricColor, 18)} strokeWidth="0.7" opacity="0.25"/>
            <path d="M215 48 L218 95" fill="none" stroke={darken(fabricColor, 20)} strokeWidth="0.8" opacity="0.3"/>
            <path d="M230 48 L232 90" fill="none" stroke={darken(fabricColor, 18)} strokeWidth="0.7" opacity="0.25"/>
          </>
        )}

        {/* === FLY === */}
        <path d="M170 48 L168 130" fill="none" stroke={darken(fabricColor, 22)} strokeWidth="1" opacity="0.35"/>
        {flyFront === 'button' && (
          <>
            <circle cx="168" cy="65" r="2.5" fill="#c4a66a" stroke="#8B6914" strokeWidth="0.4" opacity="0.7"/>
            <circle cx="168" cy="80" r="2.5" fill="#c4a66a" stroke="#8B6914" strokeWidth="0.4" opacity="0.7"/>
            <circle cx="168" cy="95" r="2.5" fill="#c4a66a" stroke="#8B6914" strokeWidth="0.4" opacity="0.7"/>
          </>
        )}

        {/* === POCKET OPENINGS === */}
        <path d="M82 52 Q95 70 118 62" fill="none" stroke={darken(fabricColor, 18)} strokeWidth="1" opacity="0.4"/>
        <path d="M258 52 Q245 70 222 62" fill="none" stroke={darken(fabricColor, 18)} strokeWidth="1" opacity="0.4"/>

        {/* === COIN POCKET === */}
        {coinPocket === 'with' && (
          <path d="M90 68 Q98 80 108 74" fill="none" stroke={darken(fabricColor, 15)} strokeWidth="0.8" opacity="0.35"/>
        )}

        {/* === INSEAM SHADOW === */}
        <path d={`M${135 - hemOffset} ${hasTurnUp ? 488 - turnUpHeight : 492} Q170 250 ${205 + hemOffset} ${hasTurnUp ? 488 - turnUpHeight : 492}`}
          fill="none" stroke={darken(fabricColor, 15)} strokeWidth="0.5" opacity="0.1"/>

        {/* === SIDE SHADOWS for 3D depth === */}
        <path d="M75 48 L68 120 L60 250 L55 380 L58 490 L65 490 L68 380 L72 250 L78 120 L82 48 Z"
          fill={darken(fabricColor, 20)} opacity="0.12"/>
        <path d="M265 48 L272 120 L278 250 L280 380 L282 490 L275 490 L272 380 L268 250 L262 120 L258 48 Z"
          fill={darken(fabricColor, 25)} opacity="0.15"/>

        {/* === KNEE FOLD SHADOWS === */}
        <path d="M70 280 Q100 290 140 282" fill="none" stroke={darken(fabricColor, 20)} strokeWidth="0.5" opacity="0.15"/>
        <path d="M200 282 Q240 290 270 280" fill="none" stroke={darken(fabricColor, 20)} strokeWidth="0.5" opacity="0.15"/>

        {/* === TURN-UPS === */}
        {hasTurnUp && (
          <>
            {/* Left turn-up */}
            <rect x={55 + hemOffset} y={490 - turnUpHeight} width={80 - hemOffset * 2} height={turnUpHeight + 5} rx="1"
              fill={lighten(fabricColor, 8)} stroke={darken(fabricColor, 15)} strokeWidth="0.5"/>
            <line x1={58 + hemOffset} y1={490 - turnUpHeight} x2={132 - hemOffset} y2={490 - turnUpHeight}
              stroke={darken(fabricColor, 25)} strokeWidth="0.8" opacity="0.4"/>
            {/* Right turn-up */}
            <rect x={205 + hemOffset} y={490 - turnUpHeight} width={80 - hemOffset * 2} height={turnUpHeight + 5} rx="1"
              fill={lighten(fabricColor, 8)} stroke={darken(fabricColor, 15)} strokeWidth="0.5"/>
            <line x1={208 + hemOffset} y1={490 - turnUpHeight} x2={282 - hemOffset} y2={490 - turnUpHeight}
              stroke={darken(fabricColor, 25)} strokeWidth="0.8" opacity="0.4"/>
          </>
        )}

        {/* === HEM LINES === */}
        {!hasTurnUp && (
          <>
            <line x1={58 + hemOffset} y1="493" x2={135 - hemOffset} y2="493"
              stroke={darken(fabricColor, 18)} strokeWidth="0.7" opacity="0.3"/>
            <line x1={205 + hemOffset} y1="493" x2={282 - hemOffset} y2="493"
              stroke={darken(fabricColor, 18)} strokeWidth="0.7" opacity="0.3"/>
          </>
        )}

        {/* === SUBTLE HIGHLIGHTS === */}
        <ellipse cx="108" cy="150" rx="20" ry="50" fill={lighten(fabricColor, 15)} opacity="0.06"/>
        <ellipse cx="235" cy="160" rx="18" ry="45" fill={lighten(fabricColor, 12)} opacity="0.05"/>
      </g>
    </svg>
  );
}
