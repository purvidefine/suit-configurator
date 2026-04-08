export default function JacketPreview({ fabricColor = '#3d3d3d', pattern = 'solid', selections = {} }) {
  const {
    model = 'two-buttons',
    jacketPockets = 'flap',
    sleeveButtons = 'four',
    jacketVents = 'double',
    buttons = 'horn-havana',
    liningConstruction = 'lined',
    lining = 'beige',
    stitching = 'no',
  } = selections;

  const isDoubleBreasted = model === 'double-breasted';
  const isThreeButtons = model === 'three-buttons';
  const isWidePointed = model === 'wide-pointed';
  const isPointedLapel = model === 'pointed-lapel';
  const isWideLapels = model === 'two-buttons-wide';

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

  const btnColor = buttons === 'horn-havana' ? '#8B6914' : buttons === 'horn-dark' ? '#3a2a1a' : '#c4a66a';
  const liningColor = lining === 'beige' ? '#d4c4a8' : lining === 'navy' ? '#1e2a4a' : '#6b1a2a';
  const sleeveCount = sleeveButtons === 'three' ? 3 : 4;

  return (
    <svg viewBox="0 0 400 520" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="jBodyGrad" x1="0" y1="0" x2="1" y2="0.5">
          <stop offset="0%" stopColor={lighten(fabricColor, 18)} />
          <stop offset="35%" stopColor={fabricColor} />
          <stop offset="65%" stopColor={fabricColor} />
          <stop offset="100%" stopColor={darken(fabricColor, 25)} />
        </linearGradient>
        <linearGradient id="jLeftSleeve" x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0%" stopColor={lighten(fabricColor, 12)} />
          <stop offset="100%" stopColor={darken(fabricColor, 20)} />
        </linearGradient>
        <linearGradient id="jRightSleeve" x1="1" y1="0" x2="0" y2="0.3">
          <stop offset="0%" stopColor={lighten(fabricColor, 8)} />
          <stop offset="100%" stopColor={darken(fabricColor, 30)} />
        </linearGradient>
        <linearGradient id="jLapelGrad" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor={lighten(fabricColor, 25)} />
          <stop offset="100%" stopColor={darken(fabricColor, 10)} />
        </linearGradient>
        <linearGradient id="jCollarGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={darken(fabricColor, 35)} />
          <stop offset="100%" stopColor={darken(fabricColor, 15)} />
        </linearGradient>
        <linearGradient id="jLiningGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={liningColor} />
          <stop offset="100%" stopColor={darken(liningColor.startsWith('#') ? liningColor : '#d4c4a8', 20)} />
        </linearGradient>
        {/* Radial highlight for chest area */}
        <radialGradient id="jChestHL" cx="0.42" cy="0.35" r="0.35">
          <stop offset="0%" stopColor={lighten(fabricColor, 30)} stopOpacity="0.12" />
          <stop offset="100%" stopColor={fabricColor} stopOpacity="0" />
        </radialGradient>
        <pattern id="jPinstripe" patternUnits="userSpaceOnUse" width="12" height="12">
          <rect width="12" height="12" fill="transparent"/>
          <line x1="6" y1="0" x2="6" y2="12" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8"/>
        </pattern>
      </defs>

      <g>
        {/* === LEFT SLEEVE === */}
        <path d="M55 92 L30 105 L10 150 L-2 230 L-8 330 L-5 410 L5 430 L65 435 L70 420 L65 330 L60 230 L55 150 Z"
          fill="url(#jLeftSleeve)"/>
        <path d="M20 200 Q35 210 50 205" fill="none" stroke={darken(fabricColor, 40)} strokeWidth="0.5" opacity="0.3"/>
        <path d="M15 280 Q30 290 55 282" fill="none" stroke={darken(fabricColor, 40)} strokeWidth="0.5" opacity="0.25"/>
        {Array.from({ length: sleeveCount }).map((_, i) => (
          <g key={`lsb-${i}`}>
            <circle cx={22 + i * 10} cy={400 - i * 2} r="3.5" fill={btnColor} stroke={darken(btnColor, 30)} strokeWidth="0.5"/>
            <circle cx={22 + i * 10} cy={400 - i * 2} r="1.2" fill="none" stroke={darken(btnColor, 40)} strokeWidth="0.3"/>
          </g>
        ))}
        <path d="M5 425 Q35 432 65 430" fill="none" stroke={darken(fabricColor, 20)} strokeWidth="0.8" opacity="0.4"/>

        {/* === RIGHT SLEEVE === */}
        <path d="M345 92 L370 105 L390 150 L402 230 L408 330 L405 410 L395 430 L335 435 L330 420 L335 330 L340 230 L345 150 Z"
          fill="url(#jRightSleeve)"/>
        <path d="M380 200 Q365 210 350 205" fill="none" stroke={darken(fabricColor, 40)} strokeWidth="0.5" opacity="0.3"/>
        <path d="M385 280 Q370 290 345 282" fill="none" stroke={darken(fabricColor, 40)} strokeWidth="0.5" opacity="0.25"/>
        {Array.from({ length: sleeveCount }).map((_, i) => (
          <g key={`rsb-${i}`}>
            <circle cx={378 - i * 10} cy={400 - i * 2} r="3.5" fill={btnColor} stroke={darken(btnColor, 30)} strokeWidth="0.5"/>
            <circle cx={378 - i * 10} cy={400 - i * 2} r="1.2" fill="none" stroke={darken(btnColor, 40)} strokeWidth="0.3"/>
          </g>
        ))}
        <path d="M395 425 Q365 432 335 430" fill="none" stroke={darken(fabricColor, 20)} strokeWidth="0.8" opacity="0.4"/>

        {/* === JACKET BODY === */}
        <path d="M55 80 L55 460 L80 465 L170 470 L200 468 L230 470 L320 465 L345 460 L345 80 L290 58 L260 47 L240 40 L220 36 L200 34 L180 36 L160 40 L140 47 L110 58 Z"
          fill="url(#jBodyGrad)"/>

        {/* Pinstripe overlay */}
        {pattern === 'pinstripe' && (
          <path d="M55 80 L55 460 L80 465 L170 470 L200 468 L230 470 L320 465 L345 460 L345 80 L290 58 L260 47 L240 40 L220 36 L200 34 L180 36 L160 40 L140 47 L110 58 Z"
            fill="url(#jPinstripe)"/>
        )}

        {/* Chest highlight for 3D roundness */}
        <path d="M55 80 L55 460 L80 465 L170 470 L200 468 L230 470 L320 465 L345 460 L345 80 L290 58 L260 47 L240 40 L220 36 L200 34 L180 36 L160 40 L140 47 L110 58 Z"
          fill="url(#jChestHL)"/>

        {/* Body side shadows for 3D depth */}
        <path d="M55 80 L55 460 L80 465 L90 460 L85 80 Z" fill={darken(fabricColor, 20)} opacity="0.15"/>
        <path d="M345 80 L345 460 L320 465 L310 460 L315 80 Z" fill={darken(fabricColor, 20)} opacity="0.2"/>

        {/* Center body shadow/fold */}
        <path d="M195 90 Q198 250 200 468" fill="none" stroke={darken(fabricColor, 30)} strokeWidth="0.6" opacity="0.2"/>

        {/* === LINING (visible at opening) === */}
        {liningConstruction !== 'unlined' && !isDoubleBreasted && (
          <>
            <path d="M160 95 L195 95 L200 465 L170 468 L160 380 Z" fill="url(#jLiningGrad)" opacity="0.6"/>
            <path d="M240 95 L205 95 L200 465 L230 468 L240 380 Z" fill="url(#jLiningGrad)" opacity="0.5"/>
          </>
        )}

        {/* === COLLAR === */}
        <path d="M120 58 L145 42 L170 36 L200 33 L230 36 L255 42 L280 58 L270 62 L250 48 L230 42 L200 39 L170 42 L150 48 L130 62 Z"
          fill="url(#jCollarGrad)"/>

        {/* === LAPELS === */}
        {isDoubleBreasted ? (
          <>
            <path d="M130 62 L150 48 L170 42 L190 39 L200 38 L200 100 L235 170 L220 175 L195 120 L175 95 L160 82 L135 75 Z"
              fill="url(#jLapelGrad)"/>
            <path d="M270 62 L250 48 L230 42 L210 39 L200 38 L200 100 L165 170 L180 175 L205 120 L225 95 L240 82 L265 75 Z"
              fill="url(#jLapelGrad)"/>
            <path d="M135 75 L160 82 L175 95 L195 120 L220 175" fill="none" stroke={darken(fabricColor, 30)} strokeWidth="0.8" opacity="0.5"/>
            <path d="M265 75 L240 82 L225 95 L205 120 L180 175" fill="none" stroke={darken(fabricColor, 30)} strokeWidth="0.8" opacity="0.5"/>
            <path d="M165 170 L160 460 L240 465 L235 170 Z" fill={fabricColor} opacity="0.3"/>
            {[220, 280, 340].map((y, i) => (
              <g key={`db-l-${i}`}>
                <circle cx={178} cy={y} r="5" fill={btnColor} stroke={darken(btnColor, 40)} strokeWidth="0.7"/>
                <circle cx={178} cy={y} r="1.8" fill="none" stroke={darken(btnColor, 50)} strokeWidth="0.4"/>
              </g>
            ))}
            {[220, 280, 340].map((y, i) => (
              <g key={`db-r-${i}`}>
                <circle cx={222} cy={y} r="5" fill={btnColor} stroke={darken(btnColor, 40)} strokeWidth="0.7"/>
                <circle cx={222} cy={y} r="1.8" fill="none" stroke={darken(btnColor, 50)} strokeWidth="0.4"/>
              </g>
            ))}
          </>
        ) : (
          <>
            <path d={
              (isWidePointed || isPointedLapel)
                ? "M130 62 L150 48 L175 40 L195 38 L200 70 L200 110 L175 160 L160 155 L170 105 L162 82 L140 72 Z"
                : isWideLapels
                  ? "M125 62 L150 46 L178 38 L198 36 L200 70 L200 115 L168 172 L150 165 L172 108 L165 82 L138 72 Z"
                  : "M130 62 L152 48 L178 40 L198 38 L200 72 L200 115 L182 158 L170 152 L178 108 L170 82 L142 72 Z"
            } fill="url(#jLapelGrad)"/>
            <path d={
              (isWidePointed || isPointedLapel)
                ? "M270 62 L250 48 L225 40 L205 38 L200 70 L200 110 L225 160 L240 155 L230 105 L238 82 L260 72 Z"
                : isWideLapels
                  ? "M275 62 L250 46 L222 38 L202 36 L200 70 L200 115 L232 172 L250 165 L228 108 L235 82 L262 72 Z"
                  : "M270 62 L248 48 L222 40 L202 38 L200 72 L200 115 L218 158 L230 152 L222 108 L230 82 L258 72 Z"
            } fill="url(#jLapelGrad)"/>

            {(isWidePointed || isPointedLapel) ? (
              <>
                <path d="M140 72 L128 62 L135 58" fill="none" stroke={darken(fabricColor, 35)} strokeWidth="1" opacity="0.6"/>
                <path d="M260 72 L272 62 L265 58" fill="none" stroke={darken(fabricColor, 35)} strokeWidth="1" opacity="0.6"/>
              </>
            ) : (
              <>
                <path d="M142 72 L133 65" fill="none" stroke={darken(fabricColor, 35)} strokeWidth="1" opacity="0.5"/>
                <path d="M258 72 L267 65" fill="none" stroke={darken(fabricColor, 35)} strokeWidth="1" opacity="0.5"/>
              </>
            )}

            <path d="M170 152 L178 108 L170 82" fill="none" stroke={darken(fabricColor, 25)} strokeWidth="0.7" opacity="0.4"/>
            <path d="M230 152 L222 108 L230 82" fill="none" stroke={darken(fabricColor, 25)} strokeWidth="0.7" opacity="0.4"/>
            <path d="M200 72 L200 468" fill="none" stroke={darken(fabricColor, 15)} strokeWidth="0.8" opacity="0.25"/>

            {isThreeButtons ? (
              [200, 270, 340].map((y, i) => (
                <g key={`sb-${i}`}>
                  <circle cx={200} cy={y} r="5" fill={btnColor} stroke={darken(btnColor, 40)} strokeWidth="0.7"/>
                  <circle cx={200} cy={y} r="1.8" fill="none" stroke={darken(btnColor, 50)} strokeWidth="0.4"/>
                </g>
              ))
            ) : (
              [240, 310].map((y, i) => (
                <g key={`sb-${i}`}>
                  <circle cx={200} cy={y} r="5" fill={btnColor} stroke={darken(btnColor, 40)} strokeWidth="0.7"/>
                  <circle cx={200} cy={y} r="1.8" fill="none" stroke={darken(btnColor, 50)} strokeWidth="0.4"/>
                </g>
              ))
            )}
          </>
        )}

        {/* Breast pocket */}
        <line x1="225" y1="168" x2="255" y2="165" stroke={darken(fabricColor, 20)} strokeWidth="1" opacity="0.5"/>

        {/* === POCKETS === */}
        {jacketPockets === 'flap' && (
          <>
            <rect x="105" y="305" width="75" height="5" rx="1" fill={darken(fabricColor, 12)} opacity="0.3"/>
            <rect x="105" y="310" width="75" height="18" rx="1" fill={darken(fabricColor, 5)} stroke={darken(fabricColor, 20)} strokeWidth="0.6" opacity="0.5"/>
            <path d="M105 328 L180 328" stroke={darken(fabricColor, 25)} strokeWidth="0.5" opacity="0.3"/>
            <rect x="220" y="305" width="75" height="5" rx="1" fill={darken(fabricColor, 12)} opacity="0.3"/>
            <rect x="220" y="310" width="75" height="18" rx="1" fill={darken(fabricColor, 5)} stroke={darken(fabricColor, 20)} strokeWidth="0.6" opacity="0.5"/>
            <path d="M220 328 L295 328" stroke={darken(fabricColor, 25)} strokeWidth="0.5" opacity="0.3"/>
          </>
        )}
        {jacketPockets === 'patch' && (
          <>
            <rect x="105" y="300" width="75" height="50" rx="3" fill={darken(fabricColor, 5)} stroke={darken(fabricColor, 15)} strokeWidth="1" opacity="0.45"/>
            <rect x="220" y="300" width="75" height="50" rx="3" fill={darken(fabricColor, 5)} stroke={darken(fabricColor, 15)} strokeWidth="1" opacity="0.45"/>
            <rect x="108" y="303" width="69" height="44" rx="2" fill="none" stroke={darken(fabricColor, 10)} strokeWidth="0.5" strokeDasharray="2,2" opacity="0.3"/>
            <rect x="223" y="303" width="69" height="44" rx="2" fill="none" stroke={darken(fabricColor, 10)} strokeWidth="0.5" strokeDasharray="2,2" opacity="0.3"/>
          </>
        )}
        {jacketPockets === 'jetted' && (
          <>
            <line x1="105" y1="312" x2="180" y2="312" stroke={darken(fabricColor, 25)} strokeWidth="1.2" opacity="0.5"/>
            <line x1="105" y1="315" x2="180" y2="315" stroke={darken(fabricColor, 15)} strokeWidth="0.5" opacity="0.3"/>
            <line x1="220" y1="312" x2="295" y2="312" stroke={darken(fabricColor, 25)} strokeWidth="1.2" opacity="0.5"/>
            <line x1="220" y1="315" x2="295" y2="315" stroke={darken(fabricColor, 15)} strokeWidth="0.5" opacity="0.3"/>
          </>
        )}

        {/* Jacket vents */}
        {jacketVents === 'double' && (
          <>
            <line x1="130" y1="420" x2="130" y2="465" stroke={darken(fabricColor, 20)} strokeWidth="0.8" opacity="0.3"/>
            <line x1="270" y1="420" x2="270" y2="465" stroke={darken(fabricColor, 20)} strokeWidth="0.8" opacity="0.3"/>
          </>
        )}
        {jacketVents === 'single' && (
          <line x1="200" y1="400" x2="200" y2="468" stroke={darken(fabricColor, 25)} strokeWidth="0.8" opacity="0.35"/>
        )}

        {/* Stitching */}
        {stitching === 'yes' && (
          <>
            <path d="M172 150 L180 106 L172 80" fill="none" stroke={lighten(fabricColor, 30)} strokeWidth="0.6" strokeDasharray="3,3" opacity="0.5"/>
            <path d="M228 150 L220 106 L228 80" fill="none" stroke={lighten(fabricColor, 30)} strokeWidth="0.6" strokeDasharray="3,3" opacity="0.5"/>
          </>
        )}

        {/* Shoulder seams */}
        <path d="M110 58 L55 82" fill="none" stroke={darken(fabricColor, 15)} strokeWidth="0.8" opacity="0.3"/>
        <path d="M290 58 L345 82" fill="none" stroke={darken(fabricColor, 15)} strokeWidth="0.8" opacity="0.3"/>

        {/* Bottom hem */}
        <path d="M55 460 L80 465 L170 470 L200 468 L230 470 L320 465 L345 460"
          fill="none" stroke={darken(fabricColor, 20)} strokeWidth="1" opacity="0.25"/>
      </g>
    </svg>
  );
}
