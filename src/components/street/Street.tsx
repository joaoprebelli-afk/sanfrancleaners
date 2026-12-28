/*
  The site's one picture: a San Francisco block drawn in elevation.
  Night = offices after closing time. Day = homes.
  Every building type matches a neighborhood page, so each area gets its own block.
*/
export type Kind = "edwardian" | "victorian" | "marina" | "apartment" | "doelger" | "warehouse" | "westlake" | "ribbon";
export type Shop = "office" | "dental" | "studio" | "salon";
export type Building = { k: Kind; c: string; w?: number; shop?: Shop; lit?: number[]; flip?: boolean };

const G = 470; // ground line
const H = 520;

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const mix = (a: string, b: string, t: number) => {
  const [x, y] = [hex(a), hex(b)];
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
};

type Tone = {
  night: boolean;
  wall: (c: string, t?: number) => string;
  trim: string;
  glass: string;
  glassHi: string;
  door: string;
  dark: string;
};

const tone = (night: boolean): Tone => ({
  night,
  wall: (c, t = 0) => {
    const s = t < 0 ? mix(c, "#20323a", -t) : mix(c, "#ffffff", t);
    return night ? mix(s, "#0b3a55", 0.6) : s;
  },
  trim: night ? "#5f8088" : "#fbfaf6",
  glass: night ? "#12404e" : "#a9cbd3",
  glassHi: night ? "#1a4d5c" : "#cbe1e5",
  door: night ? "#0c2f3a" : "#35525b",
  dark: night ? "#0a2a34" : "#2b444c",
});

const LIT = "#ffd58f";
const LIT_HI = "#ffe9bf";

/** Double-hung window with frame, sill and either a reflection (day) or a lamp-lit room (night). */
const Win = ({ x, y, w, h, t, lit, arch, plain }: { x: number; y: number; w: number; h: number; t: Tone; lit?: boolean; arch?: boolean; plain?: boolean }) => {
  const on = t.night && lit;
  const f = 3.5;
  const top = arch ? w / 2 : 0;
  const shape = (o: number) =>
    arch
      ? `M${x - o} ${y + h + o}V${y + top}a${w / 2 + o} ${w / 2 + o} 0 0 1 ${w + o * 2} 0V${y + h + o}Z`
      : `M${x - o} ${y - o}h${w + o * 2}v${h + o * 2}h${-(w + o * 2)}Z`;
  return (
    <g>
      <path d={shape(f)} fill={t.trim} />
      <path d={shape(0)} fill={on ? LIT : t.glass} />
      {on ? (
        <>
          <path d={`M${x} ${y + top}h${w * 0.24}v${h - top}h${-w * 0.24}ZM${x + w * 0.76} ${y + top}h${w * 0.24}v${h - top}h${-w * 0.24}Z`} fill="#f3b469" />
        </>
      ) : (
        <path d={`M${x} ${y + h}V${y + h * 0.62}L${x + w} ${y + h * 0.18}V${y + h * 0.52}L${x + w * 0.3} ${y + h}Z`} fill={t.glassHi} opacity={0.8} />
      )}
      {!plain && <rect x={x} y={y + h * 0.48} width={w} height={2.6} fill={t.trim} />}
      {!arch && <rect x={x - f - 3} y={y + h + f} width={w + (f + 3) * 2} height={4} fill={t.trim} />}
    </g>
  );
};

const Bucket = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M9 -20L31 -92" stroke="#e9dfcb" strokeWidth="3" strokeLinecap="round" />
    <path d="M0 -22h26l-3.6 22h-18.8Z" fill="#ff6a13" />
    <path d="M16 -22h10l-3.6 22h-9Z" fill="#dd5207" />
    <rect x="-2" y="-25" width="30" height="5" rx="2.5" fill="#ff8a45" />
  </g>
);

const SIGN: Record<Shop, string> = { office: "Office", dental: "Dental", studio: "Studio", salon: "Salon" };

/** Ground-floor storefront. It's the lit one at night, with the mop bucket inside. */
const Storefront = ({ x, w, t, shop, c, h = 122 }: { x: number; w: number; t: Tone; shop: Shop; c: string; h?: number }) => {
  const y = G - h;
  const on = t.night;
  const dw = 40;
  const gx = x + 12;
  const gw = w - dw - 38;
  const gy = y + 26;
  const gh = h - 44;
  const fl = gy + gh;
  const back = on ? "#ffdf9f" : "#dfeceb";
  const obj = on ? "#8a5f3c" : "#7b9aa1";
  const obj2 = on ? "#b98251" : "#a3bcc1";
  const wood = on ? "#5a4331" : t.wall(c, -0.45);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={on ? mix(wood, "#0d3441", 0.35) : wood} />
      <rect x={x} y={y} width={w} height={20} fill={on ? "#123c49" : t.wall(c, -0.6)} />
      <text x={gx + 4} y={y + 14.5} fontSize="13" fontWeight="650" fill={on ? "#ffe9bf" : "#fff"} style={{ letterSpacing: "0.02em" }}>
        {SIGN[shop]}
      </text>
      <rect x={gx} y={gy} width={gw} height={gh} fill={back} />
      <rect x={gx} y={fl - 13} width={gw} height={13} fill={on ? "#efb871" : "#c9dcdc"} />
      {on && <path d={`M${gx} ${gy}h${gw}v14h${-gw}Z`} fill={LIT_HI} />}
      {shop === "office" && (
        <g>
          {[0.2, 0.5].map((p) => (
            <g key={p}>
              <path d={`M${gx + gw * p} ${gy}v16`} stroke={obj} strokeWidth="1.6" />
              <path d={`M${gx + gw * p - 9} ${gy + 25}q9 -18 18 0Z`} fill={obj} />
            </g>
          ))}
          <rect x={gx + 10} y={fl - 34} width={gw * 0.46} height={4.5} fill={obj} />
          <path d={`M${gx + 15} ${fl - 30}v24M${gx + 5 + gw * 0.46} ${fl - 30}v24`} stroke={obj} strokeWidth="3" />
          <rect x={gx + 20} y={fl - 52} width={25} height={16} rx="1.5" fill={obj2} />
          <path d={`M${gx + 32} ${fl - 36}v3`} stroke={obj2} strokeWidth="4" />
          <path d={`M${gx + gw * 0.36} ${fl - 9}v-14h15v-20`} stroke={obj2} strokeWidth="4" fill="none" strokeLinejoin="round" />
        </g>
      )}
      {shop === "dental" && (
        <g>
          <path d={`M${gx + 10} ${fl - 7}v-33h${gw * 0.4}v33Z`} fill={obj2} />
          <rect x={gx + 6} y={fl - 44} width={gw * 0.4 + 8} height={6} fill={obj} />
          <rect x={gx + 20} y={gy + 14} width={gw * 0.26} height={16} rx="2" fill={on ? "#fff4dc" : "#fff"} />
          <path d={`M${gx + gw * 0.56} ${fl - 7}v-15h17v-18`} stroke={obj} strokeWidth="5" fill="none" strokeLinejoin="round" />
        </g>
      )}
      {shop === "studio" && (
        <g>
          <rect x={gx + 8} y={gy + 14} width={gw * 0.46} height={gh - 34} fill={on ? "#fff1d2" : "#f4fafa"} />
          <path d={`M${gx + 8} ${gy + 14 + (gh - 34) * 0.55}h${gw * 0.46}`} stroke={obj} strokeWidth="2.4" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={gx + 18 + i * 15} cy={fl - 13} r="6.5" fill={i === 1 ? obj2 : obj} />
          ))}
          <circle cx={gx + gw * 0.6} cy={fl - 20} r="13" fill={obj2} />
        </g>
      )}
      {shop === "salon" && (
        <g>
          {[0.17, 0.47].map((p) => (
            <g key={p}>
              <circle cx={gx + gw * p} cy={gy + 27} r="13" fill={on ? "#fff4dc" : "#fff"} stroke={obj} strokeWidth="2.4" />
              <path d={`M${gx + gw * p - 9} ${fl - 28}h18v8h-18ZM${gx + gw * p + 7} ${fl - 28}v-15`} stroke={obj} strokeWidth="4" fill={obj} strokeLinejoin="round" />
              <path d={`M${gx + gw * p} ${fl - 20}v12`} stroke={obj2} strokeWidth="4" />
            </g>
          ))}
        </g>
      )}
      <Bucket x={gx + gw - 44} y={fl - 4} s={0.78} />
      <path d={`M${gx + gw * 0.62} ${gy}v${gh}`} stroke={wood} strokeWidth="3" />
      <rect x={x + w - dw - 14} y={gy} width={dw} height={G - gy} fill={on ? "#143f4c" : t.wall(c, -0.7)} />
      <rect x={x + w - dw - 7} y={gy + 7} width={dw - 14} height={G - gy - 30} fill={on ? LIT : "#cfe1e3"} />
      <rect x={x + w - dw - 2} y={gy + 24} width={dw - 24} height={11} fill={on ? "#143f4c" : "#35525b"} />
      <circle cx={x + w - 20} cy={G - 46} r="2.4" fill="#ffb36b" />
      {on && <path d={`M${gx - 4} ${G}h${w - 16}l26 34h${-(w + 36)}Z`} fill="#ffcf85" opacity="0.28" />}
    </g>
  );
};

const Garage = ({ x, w, t, h = 64 }: { x: number; w: number; t: Tone; h?: number }) => (
  <g>
    <rect x={x - 4} y={G - h - 4} width={w + 8} height={h + 4} fill={t.trim} opacity={t.night ? 0.6 : 1} />
    <rect x={x} y={G - h} width={w} height={h} fill={t.night ? "#285260" : "#dfe6e4"} />
    {[1, 2, 3].map((i) => (
      <path key={i} d={`M${x} ${G - h + (h / 4) * i}h${w}`} stroke={t.night ? "#1b4350" : "#c2cfcd"} strokeWidth="2" />
    ))}
  </g>
);

const Door = ({ x, y, w, h, t, c }: { x: number; y: number; w: number; h: number; t: Tone; c: string }) => (
  <g>
    <rect x={x - 5} y={y - 6} width={w + 10} height={h + 6} fill={t.trim} />
    <rect x={x} y={y} width={w} height={h} fill={t.wall(c, -0.55)} />
    <rect x={x + 6} y={y + 7} width={w - 12} height={h * 0.36} fill={t.night ? LIT : t.glass} />
    <circle cx={x + w - 6} cy={y + h * 0.6} r="2" fill="#ffb36b" />
  </g>
);

/** Three-sided bay: lighter front face, darker angled cheeks. */
const Bay = ({ x, y, w, h, t, c, rows, lit, off }: { x: number; y: number; w: number; h: number; t: Tone; c: string; rows: number; lit: (i: number) => boolean; off: number }) => {
  const s = w * 0.2;
  const rh = h / rows;
  return (
    <g>
      <path d={`M${x} ${y + 8}l${s} -8h${w - s * 2}l${s} 8v${h}h${-w}Z`} fill={t.wall(c, -0.14)} />
      <rect x={x + s} y={y} width={w - s * 2} height={h + 8} fill={t.wall(c, 0.2)} />
      {Array.from({ length: rows }, (_, i) => (
        <g key={i}>
          <Win x={x + s + 9} y={y + rh * i + 20} w={w - s * 2 - 18} h={rh - 44} t={t} lit={lit(off + i)} />
          <path d={`M${x + 5} ${y + rh * i + 23}l${s - 9} -3v${rh - 44}l${-(s - 9)} 3Z`} fill={t.night && lit(off + i) ? "#e9ad63" : t.glass} />
          <path d={`M${x + w - 5} ${y + rh * i + 23}l${-(s - 9)} -3v${rh - 44}l${s - 9} 3Z`} fill={t.night && lit(off + i) ? "#c98d49" : t.glassHi} />
          <path d={`M${x - 3} ${y + rh * (i + 1) + 3}l${s} -8h${w - s * 2 + 6}l${s} 8v5h${-(w + 6)}Z`} fill={t.trim} opacity={t.night ? 0.8 : 1} />
        </g>
      ))}
    </g>
  );
};

export const WIDTH: Record<Kind, number> = {
  edwardian: 236,
  victorian: 172,
  marina: 188,
  apartment: 214,
  doelger: 164,
  warehouse: 286,
  westlake: 184,
  ribbon: 320,
};

const Facade = ({ b, x, t }: { b: Building; x: number; t: Tone }) => {
  const w = b.w ?? WIDTH[b.k];
  const c = b.c;
  const lit = (i: number) => (b.lit ?? []).includes(i);
  const cornice = (y: number, o = 8, dentils = true) => (
    <g>
      <rect x={x - o} y={y} width={w + o * 2} height={9} fill={t.trim} />
      <rect x={x - o / 2} y={y + 9} width={w + o} height={7} fill={t.wall(c, -0.2)} />
      {dentils && Array.from({ length: Math.floor(w / 14) }, (_, i) => <rect key={i} x={x + 4 + i * 14} y={y + 16} width={6} height={6} fill={t.trim} />)}
    </g>
  );
  if (b.k === "edwardian") {
    const h = 366;
    const y = G - h;
    const bw = w * 0.36;
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} fill={t.wall(c)} />
        <Bay x={x + 16} y={y + 32} w={bw} h={h - 172} t={t} c={c} rows={2} lit={lit} off={0} />
        <Bay x={x + w - 16 - bw} y={y + 32} w={bw} h={h - 172} t={t} c={c} rows={2} lit={lit} off={2} />
        {[0, 1].map((i) => (
          <Win key={i} x={x + w / 2 - 9} y={y + 58 + i * ((h - 172) / 2)} w={18} h={44} t={t} lit={lit(4 + i)} />
        ))}
        {cornice(y)}
        {b.shop ? (
          <Storefront x={x} w={w} t={t} shop={b.shop} c={c} />
        ) : (
          <>
            <rect x={x} y={G - 122} width={w} height={122} fill={t.wall(c, -0.18)} />
            <Garage x={x + 20} w={92} t={t} h={74} />
            <Door x={x + w - 74} y={G - 84} w={38} h={84} t={t} c={c} />
          </>
        )}
          </g>
    );
  }
  if (b.k === "victorian") {
    const h = 306;
    const y = G - h;
    return (
      <g>
        <path d={`M${x} ${G}V${y}L${x + w / 2} ${y - 74}L${x + w} ${y}V${G}Z`} fill={t.wall(c)} />
        <path d={`M${x - 10} ${y + 6}L${x + w / 2} ${y - 84}L${x + w + 10} ${y + 6}l-9 5L${x + w / 2} ${y - 68}L${x - 1} ${y + 11}Z`} fill={t.trim} />
        <Win x={x + w / 2 - 14} y={y - 34} w={28} h={36} t={t} lit={lit(5)} arch />
        <path d={`M${x} ${y + 12}h${w}v7h${-w}Z`} fill={t.trim} />
        <Bay x={x + 14} y={y + 28} w={w * 0.5} h={h - 112} t={t} c={c} rows={2} lit={lit} off={0} />
        <Win x={x + w - 54} y={y + 50} w={32} h={54} t={t} lit={lit(2)} arch />
        <Door x={x + w - 58} y={G - 142} w={36} h={76} t={t} c={c} />
        <Garage x={x + 18} w={74} t={t} h={58} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={x + w - 70 + i * 0.5} y={G - 66 + i * 11} width={64 + i * 1} height={11} fill={mix(t.trim, t.dark, 0.12 + i * 0.05)} />
        ))}
      </g>
    );
  }
  if (b.k === "marina") {
    const h = 236;
    const y = G - h;
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} fill={t.wall(c)} />
        <path d={`M${x - 7} ${y + 16}L${x + 3} ${y - 9}H${x + w - 3}l10 25Z`} fill={t.wall("#b9583a")} />
        {Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M${x + 6 + i * ((w - 12) / 12)} ${y - 9}l${(i - 6) * 1.3} 25`} stroke={t.wall("#93412a")} strokeWidth="2" />
        ))}
        <Win x={x + 20} y={y + 42} w={78} h={76} t={t} lit={lit(0)} arch={false} plain />
        <path d={`M${x + 46} ${y + 42}v76M${x + 72} ${y + 42}v76`} stroke={t.trim} strokeWidth="2.6" />
        <Win x={x + w - 60} y={y + 48} w={34} h={62} t={t} lit={lit(1)} arch />
        <path d={`M${x + 12} ${y + 128}h94v6h-94Z`} fill={t.wall(c, -0.35)} />
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M${x + 15 + i * 11} ${y + 112}v16`} stroke={t.dark} strokeWidth="1.8" />
        ))}
        <path d={`M${x + 13} ${y + 112}h92`} stroke={t.dark} strokeWidth="2.4" />
        <Garage x={x + 20} w={88} t={t} h={68} />
        <path d={`M${x + w - 64} ${G}v-60a22 22 0 0 1 44 0v60Z`} fill={t.trim} />
        <path d={`M${x + w - 59} ${G}v-60a17 17 0 0 1 34 0v60Z`} fill={t.wall(c, -0.6)} />
      </g>
    );
  }
  if (b.k === "doelger") {
    const h = 206;
    const y = G - h;
    return (
      <g>
        <path d={`M${x} ${G}V${y + 10}h${w * 0.18}v-10h${w * 0.4}v-14h${w * 0.24}v14h${w * 0.18}V${G}Z`} fill={t.wall(c)} />
        <path d={`M${x - 3} ${y + 6}h${w * 0.18 + 3}v8h${-(w * 0.18 + 3)}ZM${x + w * 0.16} ${y - 5}h${w * 0.42}v8h${-w * 0.42}ZM${x + w * 0.56} ${y - 19}h${w * 0.28}v8h${-w * 0.28}Z`} fill={t.wall("#c06a48")} />
        <Win x={x + 18} y={y + 32} w={76} h={62} t={t} lit={lit(0)} plain />
        <path d={`M${x + 43} ${y + 32}v62M${x + 69} ${y + 32}v62`} stroke={t.trim} strokeWidth="2.4" />
        <Win x={x + w - 48} y={y + 34} w={28} h={52} t={t} lit={lit(1)} />
        <rect x={x} y={y + 112} width={w} height={5} fill={t.wall(c, -0.2)} />
        <Garage x={x + 14} w={86} t={t} h={66} />
        <path d={`M${x + w - 54} ${G}v-52a19 19 0 0 1 38 0v52Z`} fill={t.wall(c, -0.5)} />
        <path d={`M${x + w - 48} ${G}v-50a13 13 0 0 1 26 0v50Z`} fill={t.night ? "#f3b469" : t.dark} opacity={t.night ? 0.8 : 1} />
      </g>
    );
  }
  if (b.k === "westlake") {
    const h = 186;
    const y = G - h;
    return (
      <g>
        <path d={`M${x} ${G}V${y + 24}L${x + w} ${y - 6}V${G}Z`} fill={t.wall(c)} />
        <path d={`M${x - 10} ${y + 20}L${x + w + 10} ${y - 13}v11L${x - 10} ${y + 31}Z`} fill={t.trim} />
        <path d={`M${x + w * 0.62} ${G}V${y + 12}L${x + w} ${y + 2}V${G}Z`} fill={t.wall(c, -0.16)} />
        <Win x={x + 16} y={y + 46} w={88} h={50} t={t} lit={lit(0)} plain />
        <path d={`M${x + 45} ${y + 46}v50M${x + 75} ${y + 46}v50`} stroke={t.trim} strokeWidth="2.4" />
        <Win x={x + w - 54} y={y + 40} w={36} h={34} t={t} lit={lit(1)} plain />
        <rect x={x + 8} y={y + 108} width={w * 0.62 - 12} height={6} fill={t.wall(c, -0.25)} />
        <Garage x={x + 14} w={92} t={t} h={62} />
        <Door x={x + w - 52} y={G - 78} w={34} h={78} t={t} c={c} />
      </g>
    );
  }
  if (b.k === "apartment") {
    const h = 424;
    const y = G - h;
    const cols = 4;
    const cw = (w - 28) / cols;
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} fill={t.wall(c)} />
        <rect x={x} y={y + 60} width={w} height={4} fill={t.wall(c, -0.18)} />
        {Array.from({ length: 5 }, (_, r) =>
          Array.from({ length: cols }, (_, k) => <Win key={`${r}${k}`} x={x + 14 + k * cw + 9} y={y + 34 + r * 62} w={cw - 18} h={37} t={t} lit={lit(r * cols + k)} />),
        )}
        {[1, 2, 3, 4].map((r) => (
          <g key={r}>
            <path d={`M${x + 14 + cw + 1} ${y + 16 + r * 62 + 62}h${cw * 2 - 2}`} stroke={t.dark} strokeWidth="3.4" />
            <path d={`M${x + 14 + cw + 1} ${y + r * 62 + 62}h${cw * 2 - 2}`} stroke={t.dark} strokeWidth="1.8" />
            {Array.from({ length: 11 }, (_, i) => (
              <path key={i} d={`M${x + 18 + cw + i * 8.6} ${y + r * 62 + 62}v16`} stroke={t.dark} strokeWidth="1.2" />
            ))}
          </g>
        ))}
        {[1, 2, 3].map((r) => (
          <path key={r} d={`M${x + 14 + cw + (r % 2 ? 16 : cw * 2 - 18)} ${y + 16 + r * 62 + 62}L${x + 14 + cw + (r % 2 ? cw * 2 - 18 : 16)} ${y + 78 + r * 62 + 62}`} stroke={t.dark} strokeWidth="2.6" />
        ))}
        {cornice(y, 10)}
        <rect x={x} y={G - 88} width={w} height={88} fill={t.wall(c, -0.3)} />
        <path d={`M${x + w / 2 - 44} ${G - 80}h88l12 20h-112Z`} fill={t.night ? "#a5480f" : "#ff6a13"} />
        <Door x={x + w / 2 - 21} y={G - 62} w={42} h={62} t={t} c={c} />
        <Win x={x + 18} y={G - 66} w={36} h={36} t={t} lit={lit(20)} plain />
        <Win x={x + w - 54} y={G - 66} w={36} h={36} t={t} lit={lit(21)} plain />
      </g>
    );
  }
  if (b.k === "warehouse") {
    const h = 316;
    const y = G - h;
    const cols = 3;
    const cw = (w - 20) / cols;
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} fill={t.wall(c)} />
        {Array.from({ length: 16 }, (_, r) => (
          <path key={r} d={`M${x} ${y + 22 + r * 19}h${w}`} stroke={t.wall(c, -0.12)} strokeWidth="1.4" />
        ))}
        {[0, 1].map((r) =>
          Array.from({ length: cols }, (_, k) => {
            const wx = x + 10 + k * cw + 9;
            const wy = y + 34 + r * 84;
            const ww = cw - 18;
            const on = t.night && lit(r * cols + k);
            return (
              <g key={`${r}${k}`}>
                <path d={`M${wx - 3} ${wy + 65}V${wy + 7}q${ww / 2 + 3} -20 ${ww + 6} 0V${wy + 65}Z`} fill={t.dark} />
                <path d={`M${wx} ${wy + 62}V${wy + 9}q${ww / 2} -17 ${ww} 0V${wy + 62}Z`} fill={on ? LIT : t.glass} />
                {!on && <path d={`M${wx} ${wy + 62}V${wy + 44}L${wx + ww} ${wy + 14}V${wy + 36}L${wx + ww * 0.36} ${wy + 62}Z`} fill={t.glassHi} opacity="0.8" />}
                {[1, 2, 3, 4].map((i) => (
                  <path key={i} d={`M${wx + (ww / 5) * i} ${wy}v62`} stroke={t.dark} strokeWidth="1.8" />
                ))}
                {[1, 2].map((i) => (
                  <path key={i} d={`M${wx} ${wy + i * 21}h${ww}`} stroke={t.dark} strokeWidth="1.8" />
                ))}
                <rect x={wx - 7} y={wy + 65} width={ww + 14} height={5} fill={t.trim} opacity="0.8" />
              </g>
            );
          }),
        )}
        <rect x={x - 5} y={y - 6} width={w + 10} height={12} fill={t.wall(c, -0.35)} />
        {b.shop ? <Storefront x={x} w={w} t={t} shop={b.shop} c={c} h={116} /> : <Garage x={x + 24} w={110} t={t} h={84} />}
      </g>
    );
  }
  // ribbon: two-storey office building with strip windows
  const h = 212;
  const y = G - h;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={t.wall(c)} />
      <rect x={x - 6} y={y - 5} width={w + 12} height={11} fill={t.trim} />
      <rect x={x + 14} y={y + 32} width={w - 28} height={50} fill={t.dark} />
      {Array.from({ length: 8 }, (_, i) => {
        const pw = (w - 34) / 8;
        const on = t.night && lit(i);
        return (
          <g key={i}>
            <rect x={x + 17 + i * pw} y={y + 35} width={pw - 3} height={44} fill={on ? LIT : t.glass} />
            {!on && <path d={`M${x + 17 + i * pw} ${y + 79}v-14L${x + 14 + (i + 1) * pw} ${y + 42}v17Z`} fill={t.glassHi} opacity="0.8" />}
          </g>
        );
      })}
      {b.shop && <Storefront x={x} w={w} t={t} shop={b.shop} c={c} h={114} />}
    </g>
  );
};

const Tree = ({ x, t, s = 1 }: { x: number; t: Tone; s?: number }) => {
  const a = t.night ? "#164b4b" : "#5c8f6b";
  const b = t.night ? "#1f5a57" : "#7dac80";
  return (
    <g transform={`translate(${x} ${G}) scale(${s})`}>
      <path d="M-3 0L-2 -62h5L4 0Z" fill={t.night ? "#0b2b33" : "#6d5746"} />
      <path d="M0 -146c26 0 40 20 36 42 -2 22 -18 38 -38 38s-36 -14 -36 -38c0 -24 14 -42 38 -42Z" fill={a} />
      <path d="M-6 -140c18 -2 30 12 27 28 -3 14 -16 22 -30 20 -14 -2 -22 -14 -20 -26 2 -13 11 -21 23 -22Z" fill={b} />
    </g>
  );
};

const Lamp = ({ x, t }: { x: number; t: Tone }) => (
  <g>
    <path d={`M${x} ${G}V${G - 128}`} stroke={t.night ? "#07222b" : "#40585f"} strokeWidth="4" />
    <path d={`M${x - 8} ${G - 128}h16l3 -20h-22Z`} fill={t.night ? LIT_HI : "#e8efee"} />
    <path d={`M${x - 13} ${G - 148}h26l-7 -9h-12Z`} fill={t.night ? "#07222b" : "#40585f"} />
    {t.night && <circle cx={x} cy={G - 138} r="34" fill="#ffd58f" opacity="0.16" />}
  </g>
);

export type Scene = { buildings: Building[]; trees?: number[]; lamps?: number[] };

const Backdrop = ({ W, t }: { W: number; t: Tone }) => {
  const far = t.night ? "#1d5562" : "#c3dcdc";
  const near = t.night ? "#174956" : "#a9cbc9";
  const fog = t.night ? "#3b737d" : "#ffffff";
  const m = W * 0.72;
  return (
    <g>
      <path d={`M0 ${G}V312Q${W * 0.16} 236 ${W * 0.36} 288T${W * 0.72} 236T${W} 296V${G}Z`} fill={far} />
      {/* Sutro Tower on the ridge */}
      <g stroke={far} strokeLinecap="round" fill="none">
        <path d={`M${m - 15} 246L${m - 7} 176L${m - 12} 96M${m + 15} 246L${m + 7} 176L${m + 12} 96M${m} 246V90`} strokeWidth="4.4" />
        <path d={`M${m - 13} 128h26M${m - 8} 176h16M${m - 11} 214h22`} strokeWidth="4.4" />
      </g>
      <path d={`M0 ${G}V352Q${W * 0.24} 292 ${W * 0.48} 344T${W} 330V${G}Z`} fill={near} />
      <path d={`M0 330q${W * 0.1} -20 ${W * 0.22} -4t${W * 0.24} -6t${W * 0.26} 6t${W * 0.28} -10v34q${-W * 0.2} 16 ${-W * 0.4} 4t${-W * 0.6} 4Z`} fill={fog} opacity={t.night ? 0.3 : 0.75} />
    </g>
  );
};

export const SKY = {
  night: ["#0a2c38", "#1c5260"],
  day: ["#cfe5ea", "#eef6f4"],
} as const;

/** Draws a block. Fills its parent, cropping at the sides and keeping the street at the bottom. */
const Street = ({ scene, night, className = "", label, pan = 0.5, compact = false }: { scene: Scene; night: boolean; className?: string; label?: string; pan?: number; compact?: boolean }) => {
  const t = tone(night);
  const gap = 5;
  const span = (l: Building[]) => l.reduce((s, b) => s + (b.w ?? WIDTH[b.k]) + gap, 0) - gap;
  // Short blocks repeat until they fill a wide screen; phones only ever see the middle.
  const own = span(scene.buildings);
  const list = [...scene.buildings];
  let before = 0;
  for (let i = 0; !compact && span(list) < 1560; i++) {
    const extra = scene.buildings[(i * 2 + 1) % scene.buildings.length];
    if (i % 2) list.push(extra);
    else {
      list.unshift(extra);
      before++;
    }
  }
  const inner = span(list);
  const lead = before ? span(list.slice(0, before)) + gap : 0;
  const W = inner + 60;
  let x = 30;
  const align = pan < 0.34 ? "xMin" : pan > 0.66 ? "xMax" : "xMid";
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio={`${align}YMax slice`}
      className={`block h-full w-full ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <Backdrop W={W} t={t} />
      <rect y={G} width={W} height={12} fill={night ? "#2f626d" : "#d9e0dd"} />
      <rect y={G + 12} width={W} height={5} fill={night ? "#1d4b57" : "#b4c0bd"} />
      <rect y={G + 17} width={W} height={H - G} fill={night ? "#0b2e39" : "#7f9196"} />
      {list.map((b, i) => {
        const at = x;
        x += (b.w ?? WIDTH[b.k]) + gap;
        return <Facade key={i} b={b} x={at} t={t} />;
      })}
      {(scene.trees ?? []).map((tx) => (
        <Tree key={tx} x={30 + lead + tx * own} t={t} />
      ))}
      {(scene.lamps ?? []).map((lx) => (
        <Lamp key={lx} x={30 + lead + lx * own} t={t} />
      ))}
    </svg>
  );
};

export default Street;
