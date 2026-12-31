// Draws the banner of the organization's page (../banner.jpg): a crowd of speech bubbles around the BlogNews logo.
// `node banner.mjs` writes banner.html; ../banner.jpg is that page's picture at 1600 x 700, twice as dense, as a JPEG
// 2000 pixels wide.
import { readFileSync, writeFileSync } from "node:fs";
const here = new URL(".", import.meta.url);
const W = 1600,
  H = 700;
const logo = readFileSync(new URL("logo.svg", here), "utf8").replace(/^<svg[^>]*>|<\/svg>\s*$/g, "");
let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const pick = (a) => a[Math.floor(rnd() * a.length)];
const mix = (c, d, t) =>
  "#" +
  [1, 3, 5]
    .map((i) =>
      Math.round(parseInt(c.slice(i, i + 2), 16) * (1 - t) + parseInt(d.slice(i, i + 2), 16) * t)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("");
const C = {
  blue: "#2f9ae0",
  sky: "#8fd0f7",
  yellow: "#f7bf45",
  coral: "#ea6a5c",
  white: "#f3f8fd",
  orange: "#f58a3c",
  teal: "#2fb9a6",
  navy: "#2c5fae",
  violet: "#8f7be8",
};
const INK = "#122033";
const defs = new Map();
const grad = (c) => {
  const id = "g" + c.slice(1);
  defs.set(
    id,
    `<radialGradient id="${id}" cx=".34" cy=".2" r=".95"><stop offset="0" stop-color="${mix(c, "#ffffff", 0.42)}"/><stop offset=".42" stop-color="${c}"/><stop offset="1" stop-color="${mix(c, "#0b1c3c", 0.42)}"/></radialGradient>`,
  );
  return `url(#${id})`;
};
// a bubble centred on 0,0: rounded box with the logo's tail
const body = (w, h, flip) => {
  const x = -w / 2,
    y = -h / 2,
    r = Math.min(w, h) * 0.24,
    t = h * 0.24;
  const p = `M${x + r} ${y}H${-x - r}Q${-x} ${y} ${-x} ${y + r}V${-y - r}Q${-x} ${-y} ${-x - r} ${-y}H${x + w * 0.44}L${x + w * 0.2} ${-y + t}Q${x + w * 0.165} ${-y + t + 4} ${x + w * 0.165} ${-y + t - 6}V${-y}H${x + r}Q${x} ${-y} ${x} ${-y - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
  return `<path d="${p}"${flip ? ' transform="scale(-1 1)"' : ""}`;
};
const eye = (x, y, r, look = [0.2, 0.1], lid = "") =>
  `<g transform="translate(${x} ${y})"><ellipse rx="${r}" ry="${r * 1.12}" fill="#fff"/><ellipse rx="${r}" ry="${r * 1.12}" fill="url(#eyeShade)"/><circle cx="${look[0] * r}" cy="${look[1] * r}" r="${r * 0.62}" fill="${INK}"/><circle cx="${look[0] * r - r * 0.2}" cy="${look[1] * r - r * 0.25}" r="${r * 0.22}" fill="#fff"/><circle cx="${look[0] * r + r * 0.22}" cy="${look[1] * r + r * 0.24}" r="${r * 0.1}" fill="#fff" opacity=".8"/>${lid}</g>`;
const line = (d, w, c = INK) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const grin = (y, w, h) =>
  `<path d="M${-w} ${y}Q0 ${y + h * 0.35} ${w} ${y}Q${w * 0.9} ${y + h} 0 ${y + h}Q${-w * 0.9} ${y + h} ${-w} ${y}Z" fill="#5b1626"/><clipPath id="m${w}_${h}_${y}"><path d="M${-w} ${y}Q0 ${y + h * 0.35} ${w} ${y}Q${w * 0.9} ${y + h} 0 ${y + h}Q${-w * 0.9} ${y + h} ${-w} ${y}Z"/></clipPath><g clip-path="url(#m${w}_${h}_${y})"><ellipse cx="0" cy="${y + h * 1.02}" rx="${w * 0.62}" ry="${h * 0.42}" fill="#ff7f86"/><path d="M${-w} ${y - 4}Q0 ${y + h * 0.33} ${w} ${y - 4}V${y + h * 0.1}Q0 ${y + h * 0.58} ${-w} ${y + h * 0.1}Z" fill="#fff"/></g>`;
const cheeks = (x, y, r) =>
  [-1, 1]
    .map((s) => `<ellipse cx="${s * x}" cy="${y}" rx="${r}" ry="${r * 0.62}" fill="#ff5d6c" opacity=".33"/>`)
    .join("");
const faces = {
  happy: (k) =>
    eye(-44 * k, -22 * k, 31 * k) +
    eye(44 * k, -22 * k, 31 * k) +
    grin(24 * k, 40 * k, 48 * k) +
    cheeks(88 * k, 24 * k, 17 * k),
  wink: (k) =>
    eye(-42 * k, -18 * k, 33 * k, [0.22, 0]) +
    line(`M${20 * k} ${-14 * k}Q${46 * k} ${-42 * k} ${72 * k} ${-14 * k}`, 10 * k) +
    line(`M${-26 * k} ${36 * k}Q${10 * k} ${66 * k} ${42 * k} ${28 * k}`, 9 * k) +
    cheeks(86 * k, 22 * k, 17 * k),
  wow: (k) =>
    eye(-46 * k, -14 * k, 34 * k, [0.1, -0.2]) +
    eye(46 * k, -14 * k, 34 * k, [0.1, -0.2]) +
    line(
      `M${-72 * k} ${-66 * k}Q${-48 * k} ${-82 * k} ${-24 * k} ${-68 * k}M${24 * k} ${-68 * k}Q${48 * k} ${-82 * k} ${72 * k} ${-66 * k}`,
      8 * k,
    ) +
    `<ellipse cy="${54 * k}" rx="${17 * k}" ry="${23 * k}" fill="#5b1626"/><ellipse cy="${66 * k}" rx="${11 * k}" ry="${9 * k}" fill="#ff7f86"/>`,
  glasses: (k) =>
    eye(-46 * k, -14 * k, 28 * k, [0.25, 0.1]) +
    eye(46 * k, -14 * k, 28 * k, [0.25, 0.1]) +
    [-46, 46]
      .map(
        (x) =>
          `<circle cx="${x * k}" cy="${-14 * k}" r="${41 * k}" fill="#cfeaff" fill-opacity=".16" stroke="${INK}" stroke-width="${9 * k}"/><path d="M${(x - 24) * k} ${-28 * k}Q${(x - 16) * k} ${-42 * k} ${(x - 2) * k} ${-44 * k}" stroke="#fff" stroke-width="${5 * k}" stroke-linecap="round" fill="none" opacity=".85"/>`,
      )
      .join("") +
    line(
      `M${-6 * k} ${-18 * k}Q0 ${-24 * k} ${6 * k} ${-18 * k}M${-87 * k} ${-18 * k}H${-112 * k}M${87 * k} ${-18 * k}H${112 * k}`,
      8 * k,
    ) +
    line(`M${-26 * k} ${46 * k}Q0 ${68 * k} ${28 * k} ${44 * k}`, 9 * k),
  // somebody is writing: three dots
  typing: (k) =>
    [-56, 0, 56]
      .map(
        (x, i) =>
          `<g transform="translate(${x * k} ${(i === 1 ? -16 : 0) * k})"><circle r="${20 * k}" fill="${INK}"/><circle cx="${-6 * k}" cy="${-7 * k}" r="${6 * k}" fill="#fff"/></g>`,
      )
      .join("") + line(`M${-20 * k} ${46 * k}Q0 ${60 * k} ${20 * k} ${46 * k}`, 8 * k),
};
const accs = {
  headphones: (w, h, k) =>
    line(
      `M${-w / 2 + 4} ${-10 * k}C${-w / 2} ${-h * 0.86} ${w / 2} ${-h * 0.86} ${w / 2 - 4} ${-10 * k}`,
      17 * k,
      "#1b2c48",
    ) +
    line(
      `M${-w / 2 + 12} ${-40 * k}C${-w / 2 + 20} ${-h * 0.8} ${w / 2 - 20} ${-h * 0.8} ${w / 2 - 12} ${-40 * k}`,
      4 * k,
      "#5f7da8",
    ) +
    [-1, 1]
      .map(
        (s) =>
          `<rect x="${s * (w / 2) - 21 * k}" y="${-46 * k}" width="${42 * k}" height="${82 * k}" rx="${20 * k}" fill="${grad("#ea6a5c")}"/><rect x="${s * (w / 2) - 12 * k}" y="${-36 * k}" width="${7 * k}" height="${40 * k}" rx="${3.5 * k}" fill="#fff" opacity=".4"/>`,
      )
      .join(""),
  hat: (w, h, k) =>
    `<g transform="translate(${-6 * k} ${-h / 2 + 8 * k}) rotate(-7)"><ellipse cx="0" cy="0" rx="${w * 0.56}" ry="${19 * k}" fill="${grad("#6d4a33")}"/><path d="M${-w * 0.33} ${-2 * k}C${-w * 0.34} ${-84 * k} ${-w * 0.16} ${-92 * k} 0 ${-74 * k}C${w * 0.16} ${-92 * k} ${w * 0.34} ${-84 * k} ${w * 0.33} ${-2 * k}Q0 ${16 * k} ${-w * 0.33} ${-2 * k}Z" fill="${grad("#7d573d")}"/><path d="M${-w * 0.335} ${-26 * k}Q0 ${-6 * k} ${w * 0.335} ${-26 * k}V${-2 * k}Q0 ${18 * k} ${-w * 0.335} ${-2 * k}Z" fill="#2a1a12"/><g transform="translate(${w * 0.17} ${-36 * k}) rotate(12)"><rect x="${-35 * k}" y="${-22 * k}" width="${70 * k}" height="${40 * k}" rx="${4 * k}" fill="#fffdf4"/><text y="${5.5 * k}" font-family="Noto Sans, sans-serif" font-weight="800" font-size="${20 * k}" text-anchor="middle" fill="${INK}">PRESS</text></g></g>`,
  beret: (w, h, k) =>
    `<g transform="translate(${10 * k} ${-h / 2 + 4 * k}) rotate(9)"><path d="M${-w * 0.36} ${6 * k}C${-w * 0.52} ${-46 * k} ${-w * 0.1} ${-76 * k} ${w * 0.16} ${-62 * k}C${w * 0.46} ${-52 * k} ${w * 0.5} ${-8 * k} ${w * 0.34} ${8 * k}Q0 ${26 * k} ${-w * 0.36} ${6 * k}Z" fill="${grad("#c93f4c")}"/>${line(`M${6 * k} ${-64 * k}Q${4 * k} ${-80 * k} ${14 * k} ${-86 * k}`, 8 * k, "#a02c3a")}</g>`,
  pencil: (w, h, k) =>
    `<g transform="translate(${w * 0.4} ${-h * 0.42}) rotate(38)"><rect x="${-10 * k}" y="${-70 * k}" width="${20 * k}" height="${96 * k}" fill="#f7bf45"/><rect x="${-10 * k}" y="${-70 * k}" width="${7 * k}" height="${96 * k}" fill="#ffd977"/><rect x="${-10 * k}" y="${-84 * k}" width="${20 * k}" height="${16 * k}" fill="#cfd8e3"/><rect x="${-10 * k}" y="${-100 * k}" width="${20 * k}" height="${18 * k}" rx="${6 * k}" fill="#ff8c94"/></g>`,
};
const hand = (x, y, r, c) =>
  `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${grad(c)}"/><ellipse cx="${-r * 0.3}" cy="${-r * 0.38}" rx="${r * 0.34}" ry="${r * 0.2}" fill="#fff" opacity=".45"/></g>`;
const fingers = (x, y, r, c, rot = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${rot})">${[-1, 0, 1].map((i) => `<rect x="${i * r * 0.66 - r * 0.31}" y="${-r * (i ? 1.15 : 1.35)}" width="${r * 0.62}" height="${r * 1.5}" rx="${r * 0.31}" fill="${mix(c, "#0b1c3c", 0.08)}"/>`).join("")}<circle r="${r}" fill="${grad(c)}"/><ellipse cx="${-r * 0.3}" cy="${-r * 0.3}" rx="${r * 0.32}" ry="${r * 0.2}" fill="#fff" opacity=".45"/></g>`;
const props = {
  mic: (x, y, k, c) =>
    `<g transform="translate(${x} ${y}) rotate(18)"><path d="M${-13 * k} ${-6 * k}L${-9 * k} ${120 * k}H${9 * k}L${13 * k} ${-6 * k}Z" fill="#1b2c48"/><rect x="${-22 * k}" y="${-14 * k}" width="${44 * k}" height="${34 * k}" rx="${7 * k}" fill="#278dcd"/><circle cy="${-44 * k}" r="${35 * k}" fill="${grad("#8797ad")}"/><circle cy="${-44 * k}" r="${35 * k}" fill="url(#mesh)"/><ellipse cx="${-12 * k}" cy="${-58 * k}" rx="${10 * k}" ry="${7 * k}" fill="#fff" opacity=".55"/></g>` +
    hand(x - 16 * k, y + 66 * k, 27 * k, c),
  camera: (x, y, k, c) =>
    `<g transform="translate(${x} ${y}) rotate(-8)"><rect x="${-34 * k}" y="${-66 * k}" width="${60 * k}" height="${28 * k}" rx="${7 * k}" fill="#24364f"/><rect x="${-78 * k}" y="${-48 * k}" width="${156 * k}" height="${104 * k}" rx="${17 * k}" fill="${grad("#33496a")}"/><rect x="${-78 * k}" y="${-24 * k}" width="${156 * k}" height="${20 * k}" fill="#1a2a42"/><circle cy="${8 * k}" r="${43 * k}" fill="#dbe5f0"/><circle cy="${8 * k}" r="${35 * k}" fill="#0e1a2c"/><circle cy="${8 * k}" r="${25 * k}" fill="url(#lens)"/><circle cx="${-10 * k}" cy="${-3 * k}" r="${7 * k}" fill="#fff" opacity=".85"/><circle cx="${56 * k}" cy="${-34 * k}" r="${7 * k}" fill="#ea6a5c"/></g>` +
    hand(x + 80 * k, y + 12 * k, 25 * k, c),
  phone: (x, y, k, c) =>
    `<g transform="translate(${x} ${y}) rotate(12)"><rect x="${-37 * k}" y="${-68 * k}" width="${74 * k}" height="${134 * k}" rx="${13 * k}" fill="#12203a"/><rect x="${-31 * k}" y="${-60 * k}" width="${62 * k}" height="${118 * k}" rx="${7 * k}" fill="#f3f8fd"/><rect x="${-25 * k}" y="${-53 * k}" width="${50 * k}" height="${34 * k}" rx="${4 * k}" fill="#2f9ae0"/><rect x="${-25 * k}" y="${-11 * k}" width="${50 * k}" height="${6 * k}" rx="${3 * k}" fill="#8fa4bb"/><rect x="${-25 * k}" y="${1 * k}" width="${36 * k}" height="${6 * k}" rx="${3 * k}" fill="#c4d1de"/><path d="M0 ${38 * k}C${-24 * k} ${20 * k} ${-10 * k} ${8 * k} 0 ${20 * k}C${10 * k} ${8 * k} ${24 * k} ${20 * k} 0 ${38 * k}Z" fill="#ea6a5c"/></g>` +
    hand(x - 30 * k, y + 50 * k, 26 * k, c),
};
function character({ x, y, w, h = w * 0.82, c, rot = 0, face = "happy", acc, flip, prop, extra = "" }) {
  const k = w / 260;
  const id = `c${Math.round(x)}_${Math.round(y)}`;
  defs.set(id, `<clipPath id="${id}">${body(w, h, flip)}/></clipPath>`);
  const deep = mix(c, "#081631", 0.55);
  return `<g transform="translate(${x} ${y}) rotate(${rot})">
    <g transform="translate(${7 * k} ${10 * k})">${body(w, h, flip)} fill="${deep}"/></g>
    <g transform="translate(${3.5 * k} ${5 * k})">${body(w, h, flip)} fill="${mix(c, "#081631", 0.4)}"/></g>
    ${body(w, h, flip)} fill="${grad(c)}"/>
    <g clip-path="url(#${id})"><g filter="url(#soft)">${body(w, h, flip)} fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="${9 * k}"/></g>
      <ellipse cx="${-w * 0.2}" cy="${-h * 0.42}" rx="${w * 0.3}" ry="${h * 0.075}" fill="#fff" opacity=".5" filter="url(#soft)"/>
      <ellipse cx="${w * 0.1}" cy="${h * 0.62}" rx="${w * 0.6}" ry="${h * 0.24}" fill="#4db5ff" opacity=".3" filter="url(#softer)"/></g>
    ${faces[face](k)}${acc ? accs[acc](w, h, k) : ""}${prop ? props[prop[0]](prop[1] * k, prop[2] * k, k * (prop[3] ?? 1), c) : ""}${extra}</g>`;
}
const row = (n, y, w, j, hide = () => false) =>
  Array.from({ length: n }, (_, i) =>
    character({
      x: ((i + 0.5) * W) / n + (rnd() - 0.5) * 26,
      y: y + (rnd() - 0.5) * j,
      w: w * (0.9 + rnd() * 0.22),
      c: pick(Object.values(C)),
      rot: (rnd() - 0.5) * 16,
      flip: rnd() > 0.5,
      face: pick(Object.keys(faces)),
      acc: rnd() > 0.72 ? pick(["headphones", "beret", "pencil", "hat"]) : undefined,
    }),
  )
    .filter((_, i) => !hide(((i + 0.5) * W) / n))
    .join("");
const veil = (id, o) => `<rect width="${W}" height="${H}" fill="url(#${id})" opacity="${o}"/>`;

const far = row(13, 92, 122, 34),
  mid = row(10, 226, 172, 40),
  near = row(8, 372, 212, 40, (x) => Math.abs(x - W / 2) < 150);
const LW = 400,
  LH = (LW * 1171) / 1303,
  LX = W / 2 - LW / 2,
  LY = 118;
const front = [
  character({ x: 304, y: 470, w: 232, c: C.white, rot: 5, face: "glasses", acc: "pencil", flip: true }),
  character({ x: 1300, y: 476, w: 232, c: C.teal, rot: -6, face: "wow", acc: "beret" }),
  character({ x: 112, y: 552, w: 276, c: C.coral, rot: -7, face: "happy", acc: "hat", prop: ["mic", 122, 84] }),
  character({
    x: 1492,
    y: 556,
    w: 276,
    c: C.yellow,
    rot: 7,
    face: "happy",
    acc: "headphones",
    flip: true,
    prop: ["phone", -128, 74],
  }),
];
const holders = [
  character({ x: 500, y: 606, w: 262, c: C.yellow, rot: -4, face: "wink", flip: true }),
  character({ x: 1100, y: 606, w: 262, c: C.orange, rot: 5, face: "happy", prop: ["camera", 50, -34, 0.8] }),
  character({ x: 800, y: 622, w: 214, c: C.sky, rot: 0, face: "typing" }),
];
const arm = (d, c) =>
  line(d, 30, mix(c, "#081631", 0.42)) +
  line(d, 24, mix(c, "#0b1c3c", 0.1)) +
  `<g transform="translate(-4 -5)">${line(d, 6, mix(c, "#ffffff", 0.45))}</g>`;
const arms =
  arm(`M${LX - 26} 540C${LX - 34} 470 ${LX - 30} 410 ${LX - 2} ${LY + 272}`, C.yellow) +
  arm(`M${LX + LW + 26} 540C${LX + LW + 34} 470 ${LX + LW + 30} 410 ${LX + LW + 2} ${LY + 266}`, C.orange);
const hands = fingers(LX + 8, LY + 268, 27, C.yellow, 62) + fingers(LX + LW - 6, LY + 262, 27, C.orange, -62);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071533"/><stop offset=".55" stop-color="#0f3a78"/><stop offset="1" stop-color="#1b69b4"/></linearGradient>
<linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#061230"/><stop offset="1" stop-color="#0f4a92"/></linearGradient>
<radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#a9e0ff" stop-opacity=".95"/><stop offset=".45" stop-color="#4db1f5" stop-opacity=".5"/><stop offset="1" stop-color="#2f9ae0" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#040c20" stop-opacity="0"/><stop offset="1" stop-color="#040c20" stop-opacity=".62"/></radialGradient>
<radialGradient id="eyeShade" cx=".5" cy=".65" r=".6"><stop offset=".6" stop-color="#7fa3c8" stop-opacity="0"/><stop offset="1" stop-color="#5d83ad" stop-opacity=".45"/></radialGradient>
<radialGradient id="lens" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8fd0f7"/><stop offset=".5" stop-color="#2c5fae"/><stop offset="1" stop-color="#0a1428"/></radialGradient>
<pattern id="mesh" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H7M0 0V7" stroke="#22324a" stroke-width="1.6" opacity=".6"/></pattern>
<filter id="soft" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="5"/></filter>
<filter id="softer" x="-40%" y="-120%" width="180%" height="340%"><feGaussianBlur stdDeviation="17"/></filter>
<filter id="b1" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="b2" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="3.4"/></filter>
<filter id="b3" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="1.7"/></filter>
<filter id="drop" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="12" stdDeviation="14" flood-color="#030a1c" flood-opacity=".6"/></filter>
${[...defs.values()].join("")}</defs>
<rect width="${W}" height="${H}" fill="url(#sky)"/>
<g filter="url(#b1)">${far}</g>${veil("haze", 0.62)}
<g filter="url(#b2)">${mid}</g>${veil("haze", 0.46)}
<g filter="url(#b3)">${near}</g>${veil("haze", 0.3)}
<ellipse cx="${W / 2}" cy="${LY + LH * 0.45}" rx="430" ry="330" fill="url(#glow)"/>
${front.map((f) => `<g filter="url(#drop)">${f}</g>`).join("")}
<g filter="url(#drop)"><svg x="${LX}" y="${LY}" width="${LW}" height="${LH}" viewBox="0 0 1303 1171">${logo}</svg></g>
<g filter="url(#drop)">${arms}</g>
${holders.map((f) => `<g filter="url(#drop)">${f}</g>`).join("")}
<g filter="url(#drop)">${hands}</g>
<rect width="${W}" height="${H}" fill="url(#vig)"/></svg>`;
writeFileSync(
  new URL("banner.html", here),
  `<!doctype html><meta charset="utf-8"><style>body{margin:0}svg{display:block}</style>${svg}`,
);
