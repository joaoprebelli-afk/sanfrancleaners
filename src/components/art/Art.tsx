import { useId } from "react";

/*
  Our own still life: the things a cleaner carries. Light comes from the top left, so every shape has
  a darker plane on its right and a light edge on its left.
*/
export const INK = "#0F4A38";
const C = {
  ink: INK,
  inkDark: "#0A3529",
  inkLight: "#1F6A52",
  sun: "#FFD23F",
  sunDark: "#EDB20E",
  soap: "#FF9EBB",
  soapDark: "#EC7598",
  soapLight: "#FFC9D8",
  sky: "#9ADCF5",
  skyDark: "#63BFE2",
  skyLight: "#D2F1FC",
  white: "#FFFFFF",
  paper: "#E4EEE8",
};

const burst = (cx: number, cy: number, R: number, r: number, n: number) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const a = (Math.PI * i) / n - Math.PI / 2;
    const q = i % 2 ? r : R;
    return `${(cx + q * Math.cos(a)).toFixed(1)},${(cy + q * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

export const Burst = ({ className, points = 18 }: { className?: string; points?: number }) => (
  <svg viewBox="0 0 200 200" className={className} aria-hidden>
    <polygon points={burst(100, 100, 99, 86, points)} fill="currentColor" />
  </svg>
);

const Bubble = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={C.white} />
    <path d={`M${x + r * 0.25} ${y + r * 0.8}A${r * 0.84} ${r * 0.84} 0 0 0 ${x + r * 0.8} ${y - r * 0.25}`} fill="none" stroke={C.sky} strokeWidth={Math.max(2, r * 0.13)} strokeLinecap="round" />
  </g>
);

/** 200 x 300, stands on y=300 */
const SoapBox = () => (
  <g>
    <path d="M160 34 L204 10 V280 L160 300Z" fill={C.paper} />
    <path d="M160 188 L204 168 V280 L160 300Z" fill={C.soapDark} />
    <path d="M0 34 L46 10 H204 L160 34Z" fill="#F4F9F6" />
    <path d="M62 27 L78 -8 L118 -14 L108 24Z" fill={C.paper} />
    <path d="M62 27 L78 -8 L84 25Z" fill="#CBDCD2" />
    <rect y="34" width="160" height="266" fill={C.white} />
    <rect y="188" width="160" height="112" fill={C.soap} />
    <polygon points={burst(80, 134, 77, 66, 20)} fill={C.ink} />
    <g textAnchor="middle" fontFamily="Caprasimo, serif">
      <text x="80" y="131" fontSize="28" fill={C.sun}>
        SanFran
      </text>
      <text x="80" y="157" fontSize="25" fill={C.white}>
        Cleaners
      </text>
      <text x="80" y="242" fontSize="22" fill={C.ink}>
        Homes and
      </text>
      <text x="80" y="268" fontSize="22" fill={C.ink}>
        apartments
      </text>
    </g>
  </g>
);

/** 130 x 310 */
const Spray = () => (
  <g>
    <path d="M44 66 H80 V112 C80 130 118 138 118 172 V292 Q118 306 104 306 H20 Q6 306 6 292 V172 C6 138 44 130 44 112Z" fill={C.skyLight} />
    <path d="M6 196 H118 V292 Q118 306 104 306 H20 Q6 306 6 292Z" fill={C.sky} />
    <path d="M94 142 C108 150 118 158 118 172 V292 Q118 306 104 306 H86 Q100 300 100 286 V172 C100 160 98 150 94 142Z" fill={C.skyDark} />
    <path d="M20 178 V280" stroke={C.white} strokeWidth="7" strokeLinecap="round" />
    <rect x="58" y="60" width="7" height="226" fill={C.white} opacity=".7" />
    <rect x="38" y="52" width="48" height="24" rx="5" fill={C.white} />
    <path d="M28 6 H92 Q112 6 118 24 L122 38 H86 V54 H42 V38 H28 Q20 38 20 30 V14 Q20 6 28 6Z" fill={C.soap} />
    <path d="M86 38 H122 L118 24 Q114 12 102 8 Q104 26 86 28Z" fill={C.soapDark} />
    <rect x="6" y="12" width="16" height="18" rx="4" fill={C.ink} />
    <path d="M40 38 C40 58 30 62 24 78" stroke={C.soapDark} strokeWidth="10" strokeLinecap="round" fill="none" />
    <rect x="26" y="208" width="66" height="54" rx="6" fill={C.white} />
    <path d="M59 218 C70 234 76 240 76 246 A17 17 0 0 1 42 246 C42 240 48 234 59 218Z" fill={C.skyDark} transform="translate(12 46) scale(.8)" />
  </g>
);

/** 250 x 130 */
const Sponge = ({ body = C.soap, dark = C.soapDark }: { body?: string; dark?: string }) => (
  <g>
    <path d="M14 44 Q14 34 26 34 H224 Q238 34 238 48 V112 Q238 130 220 130 H32 Q14 130 14 112Z" fill={body} />
    <path d="M206 34 H224 Q238 34 238 48 V112 Q238 130 220 130 H196 Q212 126 212 108 V52 Q212 40 206 34Z" fill={dark} />
    {[
      [42, 70, 9, 6],
      [78, 98, 12, 8],
      [104, 64, 6, 4],
      [132, 88, 9, 7],
      [168, 66, 11, 7],
      [184, 106, 7, 5],
      [48, 110, 6, 4],
      [150, 114, 8, 4],
    ].map(([x, y, a, b]) => (
      <ellipse key={`${x}${y}`} cx={x} cy={y} rx={a} ry={b} fill={dark} />
    ))}
    <path d="M10 22 Q10 6 28 6 H224 Q242 6 242 22 V46 H10Z" fill={C.ink} />
    <path d="M212 6 H224 Q242 6 242 22 V46 H212Z" fill={C.inkDark} />
    <path d="M26 15 H150" stroke={C.inkLight} strokeWidth="5" strokeLinecap="round" />
  </g>
);

/** 240 x 230 */
const Bucket = () => (
  <g>
    <path d="M22 66 C22 -26 218 -26 218 66" fill="none" stroke="#2F8A6C" strokeWidth="9" />
    <rect x="96" y="-10" width="48" height="16" rx="8" fill={C.soap} />
    {[
      [44, 52, 24],
      [82, 38, 30],
      [128, 44, 26],
      [166, 34, 28],
      [200, 54, 20],
    ].map(([x, y, r]) => (
      <Bubble key={x} x={x} y={y} r={r} />
    ))}
    <path d="M12 60 H228 L204 218 Q202 230 190 230 H50 Q38 230 36 218Z" fill={C.sky} />
    <path d="M176 60 H228 L204 218 Q202 230 190 230 H150 Q164 228 166 214Z" fill={C.skyDark} />
    <path d="M42 88 L56 196" stroke={C.white} strokeWidth="8" strokeLinecap="round" />
    <rect x="4" y="54" width="232" height="20" rx="10" fill={C.white} />
    <path d="M176 54 H226 A10 10 0 0 1 226 74 H176Z" fill={C.paper} />
  </g>
);

/** 280 x 300: a pane of glass with one clean pass through the fog */
const Pane = () => (
  <g>
    <rect x="10" y="4" width="244" height="292" rx="6" fill={C.white} />
    <rect x="28" y="22" width="208" height="256" fill={C.skyDark} />
    <circle cx="176" cy="84" r="30" fill={C.sun} />
    <path d="M28 236 Q80 176 124 222 T236 196 V278 H28Z" fill={C.ink} />
    <path d="M28 22 H236 V278 H196 V96 H76 V278 H28Z" fill={C.white} opacity=".72" />
    <path d="M124 22 V96 M236 22 V278" stroke={C.paper} strokeWidth="6" />
    <path d="M64 84 H208 V104 H64Z" fill={C.inkDark} transform="translate(0 116)" />
    <path d="M64 194 H208 V204 H64Z" fill={C.soap} />
    <path d="M128 218 H144 L150 296 Q150 306 136 306 Q122 306 122 296Z" fill={C.soap} />
    <path d="M138 218 H144 L150 296 Q150 306 136 306 Q142 300 141 290Z" fill={C.soapDark} />
  </g>
);

/** 230 x 260 */
const Keys = () => (
  <g>
    <circle cx="112" cy="52" r="42" fill="none" stroke={C.ink} strokeWidth="11" />
    <g transform="rotate(16 112 96)">
      <circle cx="112" cy="124" r="34" fill={C.sunDark} />
      <circle cx="112" cy="112" r="10" fill={C.white} />
      <path d="M100 150 H124 V242 L112 254 L100 242 V230 H86 V214 H100 V200 H90 V184 H100Z" fill={C.sunDark} />
      <path d="M116 156 V244 L124 236 V150Z" fill="#C98F00" />
    </g>
    <g transform="rotate(-30 112 92)">
      <rect x="72" y="100" width="80" height="150" rx="12" fill={C.soap} />
      <path d="M132 100 H140 Q152 100 152 112 V238 Q152 250 140 250 H128 Q136 246 136 234 V112Z" fill={C.soapDark} />
      <circle cx="112" cy="118" r="9" fill={C.white} />
      <path d="M90 196 L112 176 L134 196 V224 H90Z" fill={C.white} />
      <rect x="106" y="204" width="12" height="20" fill={C.ink} />
    </g>
  </g>
);

/** 170 x 330 */
const Broom = () => (
  <g>
    <rect x="78" y="0" width="16" height="200" rx="8" fill={C.soap} />
    <path d="M88 0 H86 Q94 0 94 8 V200 H88Z" fill={C.soapDark} />
    <path d="M58 188 H114 L136 236 H36Z" fill={C.ink} />
    <path d="M94 188 H114 L136 236 H104Z" fill={C.inkDark} />
    <path d="M36 236 H136 L160 330 H12Z" fill={C.sun} />
    <path d="M108 236 H136 L160 330 H124Z" fill={C.sunDark} />
    <path d="M58 250 L44 326 M80 250 L76 326 M100 250 L106 326" stroke={C.sunDark} strokeWidth="5" strokeLinecap="round" />
  </g>
);

export type ArtName = "home" | "spray" | "bucket" | "sponge" | "pane" | "keys" | "broom" | "box";

const At = ({ x, y, s = 1, children }: { x: number; y: number; s?: number; children: React.ReactNode }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>
);

const Shade = ({ x, w }: { x: number; w: number }) => <ellipse cx={x} cy="356" rx={w} ry="11" fill={C.inkDark} opacity=".2" />;

const SCENES: Record<ArtName, { box: string; el: React.ReactNode }> = {
  home: {
    box: "0 0 620 372",
    el: (
      <>
        <Shade x={330} w={280} />
        <At x={24} y={62} s={0.95}>
          <Spray />
        </At>
        <At x={352} y={128}>
          <Bucket />
        </At>
        <At x={166} y={22} s={1.1}>
          <SoapBox />
        </At>
        <At x={322} y={262} s={0.74}>
          <Sponge />
        </At>
        <Bubble x={150} y={334} r={24} />
        <Bubble x={186} y={346} r={14} />
        <Bubble x={538} y={344} r={18} />
        <Bubble x={440} y={60} r={14} />
        <Bubble x={486} y={26} r={9} />
        <Bubble x={128} y={34} r={11} />
      </>
    ),
  },
  spray: {
    box: "0 0 360 372",
    el: (
      <>
        <Shade x={180} w={150} />
        <At x={64} y={20} s={1.08}>
          <Spray />
        </At>
        <At x={150} y={262} s={0.74}>
          <Sponge />
        </At>
        <Bubble x={44} y={336} r={20} />
        <Bubble x={250} y={150} r={16} />
        <Bubble x={292} y={108} r={9} />
      </>
    ),
  },
  bucket: {
    box: "0 0 360 372",
    el: (
      <>
        <Shade x={180} w={160} />
        <At x={40} y={64} s={1.24}>
          <Bucket />
        </At>
        <Bubble x={40} y={340} r={18} />
        <Bubble x={322} y={338} r={22} />
        <Bubble x={296} y={356} r={11} />
      </>
    ),
  },
  sponge: {
    box: "0 0 360 372",
    el: (
      <>
        <Shade x={180} w={165} />
        <g transform="rotate(-8 180 230)">
          <At x={14} y={164} s={1.32}>
            <Sponge />
          </At>
        </g>
        {[
          [36, 336, 24],
          [84, 350, 18],
          [132, 338, 28],
          [190, 350, 20],
          [240, 336, 28],
          [292, 348, 20],
          [328, 334, 16],
          [250, 116, 20],
          [196, 84, 11],
          [288, 68, 13],
        ].map(([x, y, r]) => (
          <Bubble key={`${x}`} x={x} y={y} r={r} />
        ))}
      </>
    ),
  },
  pane: {
    box: "0 0 360 372",
    el: (
      <>
        <Shade x={176} w={150} />
        <At x={36} y={20} s={1.13}>
          <Pane />
        </At>
        <Bubble x={322} y={340} r={18} />
        <Bubble x={34} y={346} r={14} />
      </>
    ),
  },
  keys: {
    box: "0 0 360 372",
    el: (
      <>
        <Shade x={176} w={130} />
        <At x={42} y={16} s={1.28}>
          <Keys />
        </At>
      </>
    ),
  },
  broom: {
    box: "0 0 360 372",
    el: (
      <>
        <Shade x={176} w={150} />
        <At x={36} y={16} s={1.03}>
          <Broom />
        </At>
        <At x={176} y={182} s={0.76}>
          <Bucket />
        </At>
        <Bubble x={186} y={346} r={13} />
      </>
    ),
  },
  box: {
    box: "0 0 360 372",
    el: (
      <>
        <Shade x={180} w={160} />
        <At x={36} y={24} s={1.1}>
          <SoapBox />
        </At>
        <At x={176} y={262} s={0.7}>
          <Sponge />
        </At>
        <Bubble x={40} y={344} r={16} />
        <Bubble x={300} y={120} r={15} />
        <Bubble x={326} y={76} r={8} />
      </>
    ),
  },
};

export const Art = ({ name, label, className }: { name: ArtName; label?: string; className?: string }) => (
  <svg viewBox={SCENES[name].box} className={className} preserveAspectRatio="xMidYMax meet" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
    {SCENES[name].el}
  </svg>
);

const FOAM: [number, number, number][] = [
  [0, 32, 22],
  [36, 38, 18],
  [74, 30, 27],
  [118, 40, 17],
  [156, 32, 24],
  [196, 42, 14],
  [228, 34, 22],
  [268, 40, 18],
  [300, 32, 22],
];

/** Foam line between two color fields. `className` sets the color of the section that follows. */
export const Foam = ({ className }: { className: string }) => {
  const id = `foam${useId().replace(/:/g, "")}`;
  return (
    <svg aria-hidden overflow="visible" className={`-mb-px block h-[46px] w-full ${className}`} style={{ clipPath: "inset(0 0 -4px 0)" }}>
      <defs>
        <g id={id} fill="currentColor">
          {FOAM.map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} />
          ))}
        </g>
      </defs>
      {Array.from({ length: 13 }, (_, i) => (
        <use key={i} href={`#${id}`} x={i * 300} />
      ))}
      <rect y="36" width="100%" height="14" fill="currentColor" />
    </svg>
  );
};
