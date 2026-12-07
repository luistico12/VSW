import "./modulepreload-polyfill-B5Qt9EMX.js";
const P = Math.PI * 2,
  Xt = Math.sqrt(3),
  f = 910,
  N = 2,
  x = f / 130;
let $e = null;
function Yt() {
  return typeof AudioContext > "u"
    ? null
    : ($e || ($e = new AudioContext()),
      $e.state === "suspended" && $e.resume().catch(() => {}),
      $e);
}
let yt = 0;
function nt(t) {
  const n = Yt();
  if (!n) return;
  const o = n.currentTime;
  if (t === "sweep") {
    if (o - yt < 0.1) return;
    yt = o;
    const s = 0.05,
      l = n.createBuffer(
        1,
        Math.max(1, Math.floor(n.sampleRate * s)),
        n.sampleRate,
      ),
      i = l.getChannelData(0);
    for (let g = 0; g < i.length; g++)
      i[g] = (Math.random() * 2 - 1) * (1 - g / i.length) * 0.5;
    const r = n.createBufferSource();
    r.buffer = l;
    const c = n.createBiquadFilter();
    ((c.type = "bandpass"), (c.frequency.value = 1100));
    const d = n.createGain();
    ((d.gain.value = 0.05),
      r.connect(c).connect(d).connect(n.destination),
      r.start(o),
      r.stop(o + s));
  } else {
    const s = n.createOscillator();
    ((s.type = "triangle"), (s.frequency.value = 740));
    const l = n.createGain();
    (l.gain.setValueAtTime(0.12, o),
      l.gain.exponentialRampToValueAtTime(0.001, o + 0.2),
      s.connect(l).connect(n.destination),
      s.start(o),
      s.stop(o + 0.2));
  }
}
const ne = 190,
  ae = 190,
  ie = 6,
  ot = 1,
  M = ne * ie,
  O = ae * ot,
  S = Xt * f,
  le = S * (M + 0.5),
  re = 1.5 * f * (O - 1) + 2 * f,
  h = 1040,
  wt = le + h * 2,
  kt = re + h * 2,
  Kt = 1180,
  Ke = f * 2.8,
  Lt = f * 3.2,
  Mt = 1,
  E = 10,
  Y = (2 * f) / E,
  Ye = [40, 62, 90, 126, 172],
  He = [
    {
      id: "kehrer",
      name: "Kehrer",
      note: "Handbesen, schmal aber wendig",
      cost: 0,
      speed: 1,
      width: 2.2,
      length: 2.7,
      ride: "foot",
    },
    {
      id: "walze",
      name: "Großwalze",
      note: "Breite Walze, nimmt viel Staub mit",
      cost: 260,
      speed: 0.86,
      width: 3.9,
      length: 2.6,
      ride: "walze",
    },
    {
      id: "shuttle",
      name: "Crew-Shuttle",
      note: "Schnell zwischen den Regionen",
      cost: 420,
      speed: 1.28,
      width: 1.9,
      length: 2.5,
      ride: "shuttle",
    },
    {
      id: "glider",
      name: "Schwebegleiter",
      note: "Schnell und schmal, für lange Bahnen",
      cost: 760,
      speed: 1.5,
      width: 2.1,
      length: 3.1,
      ride: "glider",
    },
    {
      id: "jumper",
      name: "Springer",
      note: "Weite Bahn mit hohem Tempo",
      cost: 1200,
      speed: 1.3,
      width: 3,
      length: 3.2,
      ride: "jumper",
    },
  ],
  Ze = {
    brush: {
      name: "Breitere Düse",
      note: "Breiterer und längerer Saugstrahl",
      tab: "werkzeuge",
      costs: [80, 180, 380, 740],
    },
    tank: {
      name: "Größerer Tank",
      note: "Mehr Staub pro Fahrt",
      tab: "tanks",
      costs: [60, 140, 300, 620],
    },
    drones: {
      name: "Saugdrohnen",
      note: "Reinigen selbstständig neben dir",
      tab: "reinigung",
      costs: [240, 600, 1300],
    },
    boots: {
      name: "Schnellere Stiefel",
      note: "Mehr Tempo zu Fuß",
      tab: "anzug",
      costs: [90, 240, 560],
    },
    suit: {
      name: "Strahlenschutz",
      note: "Strahlung baut sich langsamer auf",
      tab: "anzug",
      costs: [150, 420, 960],
    },
    range: {
      name: "Funkreichweite",
      note: "Größerer Radius an Verkaufszentrale und Terminals",
      tab: "logistik",
      costs: [120, 320, 700],
    },
    econ: {
      name: "Handelslizenz",
      note: "+10 % Erlös pro Stufe beim Verkauf",
      tab: "wirtschaft",
      costs: [200, 600, 1500],
    },
  },
  Et = {
    engine: { name: "VM-X Motor", costs: [300, 820, 1900] },
    turbo: { name: "Turbo", costs: [260, 760, 1700] },
  },
  TABS = [
    ["werkzeuge", "Werkzeuge"],
    ["tanks", "Tanks"],
    ["reinigung", "Reinigung"],
    ["anzug", "Anzug"],
    ["logistik", "Logistik"],
    ["wirtschaft", "Wirtschaft"],
    ["ausruestung", "Ausrüstung"],
  ],
  DEVICES = [
    {
      id: "pistole",
      name: "Pistolensauger",
      note: "Kompakt, schmaler Strahl",
      w: 1,
      l: 1,
      cost: 0,
    },
    {
      id: "rucksack",
      name: "Rucksacksauger",
      note: "Breiterer Strahl, mehr Reichweite",
      w: 1.35,
      l: 1.2,
      cost: 400,
    },
    {
      id: "industrie",
      name: "Industriesauger",
      note: "Große Düse für ganze Bahnen",
      w: 1.8,
      l: 1.45,
      cost: 1200,
    },
    {
      id: "schwebe",
      name: "Schwebesauger",
      note: "Breit, weit und leicht zu führen",
      w: 2.3,
      l: 1.7,
      cost: 3000,
    },
  ],
  SLOT_COSTS = [120, 200, 320, 500, 800, 1200, 1800],
  TRAVEL_COST = 100,
  TOTAL_CELLS = ne * ie * ae * ot;
function Zt() {
  const t = document.getElementById("field");
  if (!(t instanceof HTMLCanvasElement)) throw new Error("#field fehlt");
  const n = t.getContext("2d");
  if (!n) throw new Error("Canvas 2D nicht verfügbar");
  return { canvas: t, ctx: n };
}
const { canvas: te, ctx: e } = Zt();
function v(t) {
  const n = document.getElementById(t);
  if (!n) throw new Error(`#${t} fehlt`);
  return n;
}
const ge = v("minimap");
function Jt() {
  const t = ge.getContext("2d");
  if (!t) throw new Error("Minikarte nicht verfügbar");
  return t;
}
const p = {
    hud: v("hud"),
    cleanLabel: v("clean-label"),
    cleanFill: v("clean-fill"),
    regionName: v("region-name"),
    regionLabel: v("region-label"),
    regionFill: v("region-fill"),
    ride: v("ride"),
    coins: v("coins"),
    tankLabel: v("tank-label"),
    tankFill: v("tank-fill"),
    sell: v("sell"),
    sellNote: v("sell-note"),
    trade: v("trade"),
    tradeClose: v("trade-close"),
    tradeTabs: v("trade-tabs"),
    tradeContent: v("trade-content"),
    tradeCoins: v("trade-coins"),
    tradeSell: v("trade-sell"),
    tradeSellNote: v("trade-sell-note"),
    outpost: v("outpost"),
    outpostName: v("outpost-name"),
    outpostCoins: v("outpost-coins"),
    outpostClose: v("outpost-close"),
    planetCanvas: v("planet-canvas"),
    travelPanel: v("travel-panel"),
    decon: v("decon"),
    postTabs: v("post-tabs"),
    postContent: v("post-content"),
    hotbar: v("hotbar"),
    prompt: v("prompt"),
    promptText: v("prompt-text"),
    tankCap: v("tank-cap"),
    gaugePct: v("gauge-pct"),
    deviceName: v("device-name"),
    radLabel: v("rad-label"),
    radFill: v("rad-fill"),
    weightCompact: v("weight-compact"),
    clock: v("clock"),
    solLabel: v("sol-label"),
    sectorsLabel: v("sectors-label"),
    regionLine: v("region-line"),
    regionLinePct: v("region-line-pct"),
    wpSellDist: v("wp-sell-dist"),
    wpSellArrow: v("wp-sell-arrow"),
    wpGarageDist: v("wp-garage-dist"),
    wpGarageArrow: v("wp-garage-arrow"),
    garage: v("garage"),
    garageClose: v("garage-close"),
    map: v("map"),
    mapClose: v("map-close"),
    mapCanvas: v("map-canvas"),
    build: v("build"),
    buildClose: v("build-close"),
    buildList: v("build-list"),
    vehList: v("veh-list"),
    vehUpgrades: v("veh-upgrades"),
    toast: v("toast"),
    intro: v("intro"),
    news: v("news"),
    newsOpen: v("news-open"),
    newsClose: v("news-close"),
    menuHowto: v("menu-howto"),
    pause: v("pause"),
    start: v("start"),
    resume: v("resume"),
    restart: v("restart"),
  },
  _e = {};
const Qt = [
  {
    name: "Atla Regio",
    note: "Startsektor, feste Basaltebene",
    dust: [151, 92, 44],
    clean: [243, 226, 196],
    seed: 4311,
  },
  {
    name: "Aphrodite Terra",
    note: "Hochland, feiner Staub",
    dust: [170, 96, 64],
    clean: [248, 224, 204],
    seed: 8123,
  },
  {
    name: "Ishtar Terra",
    note: "Schwefelfelder",
    dust: [148, 120, 38],
    clean: [240, 230, 184],
    seed: 3301,
  },
  {
    name: "Maxwell Montes",
    note: "Höhenrücken, grauer Staub",
    dust: [112, 98, 92],
    clean: [226, 218, 210],
    seed: 7717,
  },
  {
    name: "Lakshmi Planum",
    note: "Basaltbecken, letzte Genehmigung",
    dust: [118, 62, 60],
    clean: [235, 208, 199],
    seed: 9001,
  },
  {
    name: "Venera Planitia",
    note: "Tiefebene, feiner Staub",
    dust: [130, 80, 50],
    clean: [240, 215, 200],
    seed: 6207,
  },
];
function T(t, n, o) {
  return t < n ? n : t > o ? o : t;
}
function z(t, n) {
  const o = Math.sin(t * 127.1 + n * 311.7) * 43758.5453;
  return o - Math.floor(o);
}
function pt(t, n, o) {
  const s = t / o,
    l = n / o,
    i = Math.floor(s),
    r = Math.floor(l),
    c = s - i,
    d = l - r,
    g = c * c * (3 - 2 * c),
    y = d * d * (3 - 2 * d),
    u = z(i, r),
    m = z(i + 1, r),
    k = z(i, r + 1),
    L = z(i + 1, r + 1);
  return (u + (m - u) * g) * (1 - y) + (k + (L - k) * g) * y;
}
function Be(t, n) {
  const o = h + S * (t + (n & 1 ? 0.5 : 0)) + S / 2,
    s = h + f + 1.5 * f * n;
  return { x: o, y: s };
}
function ce(t, n) {
  return Math.floor(n / ae) * ie + Math.floor(t / ne);
}
const I = Qt.map((t, n) => {
    const o = (n % ie) * ne,
      s = Math.floor(n / ie) * ae,
      l = s + ae / 2;
    return {
      name: t.name,
      note: t.note,
      dust: t.dust,
      clean: t.clean,
      seed: t.seed,
      col0: o,
      row0: s,
      laneH: {
        x: h + S * o + S / 2,
        y: h + f + 1.5 * f * l,
        len: S * (ne - 1),
      },
      laneV: {
        x: h + S * (o + ne / 2) + S / 2,
        y: h + f + 1.5 * f * s,
        len: 1.5 * f * (ae - 1),
      },
    };
  }),
  me = I.map((t, n) => {
    const o = Be(t.col0 + Math.floor(ne / 2), t.row0 + Math.floor(ae / 2));
    return { x: o.x, y: o.y, region: n };
  }),
  Je = Be(Math.floor(M / 2), Math.floor(O / 2));
me.push({ x: Je.x, y: Je.y, region: ce(Math.floor(M / 2), Math.floor(O / 2)) });
const mt = Be(I[0].col0 + 24, I[0].row0 + 13),
  j = { x: mt.x, y: mt.y },
  Z = new Float32Array(M * O),
  Ee = new Float32Array(M * O),
  de = new Uint8Array(M * O * E * E);
const POST_W = 220,
  POST_H = 150,
  posts = me.map((d, i) => {
    const cx = d.x + 3000,
      cy = d.y - 1100;
    return {
      id: i,
      region: d.region,
      x: cx,
      y: cy,
      door: { x: cx, y: cy + (POST_H / 2 + 14) * N },
      name:
        i === me.length - 1
          ? "Startposten Zentrum"
          : `Posten ${I[d.region]?.name ?? i + 1}`,
    };
  }),
  POST_ENTER = 300,
  distDoor = (t) => Math.hypot(b.x - t.door.x, b.y - t.door.y);
function nearPost() {
  let t = -1,
    n = POST_ENTER;
  for (let o = 0; o < posts.length; o++) {
    const s = distDoor(posts[o]);
    s < n && ((n = s), (t = o));
  }
  return t;
}
function Te(t, n, o, s) {
  return ((n * M + t) * E + o) * E + s;
}
const Pe = new Array(E * E).fill(!1);
for (let t = 0; t < E; t++)
  for (let n = 0; n < E; n++) {
    const o = -f + (n + 0.5) * Y,
      s = -f + (t + 0.5) * Y,
      l = [];
    for (let r = 0; r < 6; r++) {
      const c = (Math.PI / 180) * (60 * r - 30);
      l.push([Math.cos(c) * f, Math.sin(c) * f]);
    }
    let i = !1;
    for (let r = 0, c = 5; r < 6; c = r++) {
      const d = l[r][0],
        g = l[r][1],
        y = l[c][0],
        u = l[c][1];
      g > s != u > s && o < ((y - d) * (s - g)) / (u - g) + d && (i = !i);
    }
    Pe[t * E + n] = i;
  }
function en(t, n, o) {
  const s = [];
  for (let i = 0; i < 6; i++) {
    const r = (Math.PI / 180) * (60 * i - 30);
    s.push([Math.cos(r) * o, Math.sin(r) * o]);
  }
  let l = !1;
  for (let i = 0, r = 5; i < 6; r = i++) {
    const c = s[i][0],
      d = s[i][1],
      g = s[r][0],
      y = s[r][1];
    d > n != y > n && t < ((g - c) * (n - d)) / (y - d) + c && (l = !l);
  }
  return l;
}
const be = new Float64Array(I.length),
  se = new Float64Array(I.length),
  Qe = I.map(() => !1),
  b = { x: 0, y: 0, facing: Math.PI / 2 },
  q = { x: 0, y: 0 },
  B = { active: !1, x: 0, y: 0 },
  w = new Set(),
  a = {
    phase: "intro",
    coins: 0,
    tank: 0,
    brushLevel: 0,
    tankLevel: 0,
    bootsLevel: 0,
    dronesLevel: 0,
    engineLevel: 0,
    turboLevel: 0,
    time: 0,
    cleaned: 0,
    region: 0,
    depotIndex: -1,
    depotDistance: 1 / 0,
    garageDistance: 1 / 0,
    vehicle: "kehrer",
    owned: ["kehrer"],
    radiation: 0,
    hotbarSlots: 3,
    activeSlot: 0,
    hotbar: ["pistole", null, null, null, null, null, null, null, null, null],
    suitLevel: 0,
    rangeLevel: 0,
    econLevel: 0,
    visitedOutposts: [],
    boostT: 0,
    boostCd: 0,
    outpostIndex: -1,
    postCooldown: 0,
  },
  oe = [],
  ye = [],
  Le = [];
let Ce = 0,
  ve = 0,
  he = 1,
  Oe = 800,
  Ae = 600,
  Re = 800,
  We = 600,
  pe = 1;
const D = { x0: 0, y0: 0, x1: 0, y1: 0 },
  at = () => He.find((t) => t.id === a.vehicle) ?? He[0],
  ee = () => Ye[a.tankLevel] ?? Ye[Ye.length - 1],
  activeDevice = () => {
    const t = a.hotbar[a.activeSlot];
    return (a.activeSlot < a.hotbarSlots && DEVICES.find((n) => n.id === t)) || null;
  },
  tn = () => activeDevice()?.w ?? 1,
  tl = () => activeDevice()?.l ?? 1,
  Ct = (t) => t.width * f * 0.16 * (1 + 0.14 * a.brushLevel) * tn(),
  Tt = (t) => t.length * f * 0.16 * (1 + 0.1 * a.brushLevel) * tl(),
  nn = () => (a.radiation >= 1 ? 0.1 : 1 - 0.9 * a.radiation),
  on = () =>
    Kt * (1 + 0.1 * a.bootsLevel) * nn() * (a.boostT > 0 ? 1.55 : 1),
  depotRange = () => Ke * (1 + 0.15 * a.rangeLevel),
  sellMult = () => Mt * (1 + 0.1 * a.econLevel),
  an = () => 1 + 0.09 * a.engineLevel,
  sn = () => 1 + 0.18 * a.turboLevel,
  Pt = (t) => a[t + "Level"] ?? 0,
  ln = (t, n) => {
    a[t + "Level"] = n;
  };
function Ne(t, n, o) {
  return t > D.x0 - o && t < D.x1 + o && n > D.y0 - o && n < D.y1 + o;
}
function rn() {
  Le.length = 0;
  const t = ["silo", "solar", "mast", "dock", "shelter"];
  (I.forEach((n, o) => {
    for (let s = 0; s < 9; s++) {
      const l = n.col0 + Math.floor(z(o * 31 + s, 7) * (ne - 6)) + 3,
        i = n.row0 + Math.floor(z(o * 17 + s, 13) * (ae - 6)) + 3,
        r = Be(l, i),
        c = me[o];
      if (
        Math.hypot(r.x - c.x, r.y - c.y) < 1200 * x ||
        Math.abs(r.y - n.laneH.y) < 420 * x ||
        Math.abs(r.x - n.laneV.x) < 420 * x
      )
        continue;
      const d = t[Math.floor(z(s + 41, o + 3) * t.length) % t.length] ?? "silo";
      Le.push({
        kind: d,
        x: r.x,
        y: r.y,
        rot: z(s + 5, o + 9) * P,
        scale: 0.85 + z(s + 2, o + 4) * 0.4,
        region: o,
      });
    }
  }),
    Le.push({
      kind: "walze",
      x: j.x - 760 * x,
      y: j.y + 620 * x,
      rot: 0,
      scale: 1,
      region: 0,
    }),
    Le.push({
      kind: "shuttle",
      x: j.x + 760 * x,
      y: j.y + 600 * x,
      rot: Math.PI / 2,
      scale: 1,
      region: 0,
    }),
    Le.push({
      kind: "glider",
      x: j.x + 1560 * x,
      y: j.y + 640 * x,
      rot: 0,
      scale: 1,
      region: 0,
    }));
}
function st() {
  ((Ce = 0), (ve = 0), be.fill(0), se.fill(0), Qe.fill(!1));
  for (let n = 0; n < O; n++)
    for (let o = 0; o < M; o++) {
      const s = n * M + o,
        l = I[ce(o, n)],
        r =
          0.36 +
          0.56 *
            (0.6 * pt(o + l.seed, n + (l.seed % 97), 4.4) +
              0.4 * pt(o - l.seed, n * 0.8 + l.seed, 1.9)) +
          (z(o, n) - 0.5) * 0.05,
        c = Math.max(6, Math.min(30, r * 30));
      for (let g = 0; g < E; g++)
        for (let y = 0; y < E; y++) de[Te(o, n, g, y)] = Pe[g * E + y] ? 1 : 0;
      ((Ee[s] = c), (Z[s] = c), (Ce += c), (ve += c));
      const d = ce(o, n);
      ((be[d] += c), (se[d] += c));
    }
  ((a.coins = 0),
    (a.tank = 0),
    (a.brushLevel = 0),
    (a.tankLevel = 0),
    (a.bootsLevel = 0),
    (a.dronesLevel = 0),
    (a.engineLevel = 0),
    (a.turboLevel = 0),
    (a.cleaned = 0),
    (a.time = 0),
    (a.region = 0),
    (a.depotIndex = -1),
    (a.depotDistance = 1 / 0),
    (a.vehicle = "kehrer"),
    (a.owned = ["kehrer"]),
    (a.radiation = 0),
    (a.hotbarSlots = 3),
    (a.activeSlot = 0),
    (a.hotbar = ["pistole", null, null, null, null, null, null, null, null, null]),
    (a.suitLevel = 0),
    (a.rangeLevel = 0),
    (a.econLevel = 0),
    (a.visitedOutposts = []),
    (a.boostT = 0),
    (a.boostCd = 0),
    (a.outpostIndex = -1),
    (a.postCooldown = 0),
    (oe.length = 0),
    (ye.length = 0));
  const t = Je;
  ((b.x = t.x),
    (b.y = t.y),
    (b.facing = Math.PI / 2),
    (B.active = !1),
    (B.x = b.x),
    (B.y = b.y),
    w.clear(),
    It(),
    je(!0),
    (et = ""),
    J(!0));
}
const qe = "vs2d.save.v1";
function cn(t) {
  const n = new Uint8Array(t.length);
  for (let l = 0; l < t.length; l++)
    n[l] = Math.max(0, Math.min(255, Math.round((t[l] / 30) * 255)));
  let o = "";
  const s = 32768;
  for (let l = 0; l < n.length; l += s)
    o += String.fromCharCode(...n.subarray(l, l + s));
  return btoa(o);
}
function dn(t) {
  if (typeof t != "string" || t.length === 0) return null;
  try {
    const n = atob(t);
    if (n.length !== Z.length) return null;
    const o = new Float32Array(Z.length);
    for (let s = 0; s < n.length; s++) o[s] = (n.charCodeAt(s) / 255) * 30;
    return o;
  } catch {
    return null;
  }
}
function Se() {
  try {
    const t = {
      coins: a.coins,
      tank: a.tank,
      brushLevel: a.brushLevel,
      tankLevel: a.tankLevel,
      bootsLevel: a.bootsLevel,
      dronesLevel: a.dronesLevel,
      engineLevel: a.engineLevel,
      turboLevel: a.turboLevel,
      cleaned: a.cleaned,
      time: a.time,
      region: a.region,
      vehicle: a.vehicle,
      owned: a.owned,
      radiation: a.radiation,
      hotbarSlots: a.hotbarSlots,
      activeSlot: a.activeSlot,
      hotbar: a.hotbar,
      suitLevel: a.suitLevel,
      rangeLevel: a.rangeLevel,
      econLevel: a.econLevel,
      visitedOutposts: a.visitedOutposts,
      playerX: b.x,
      playerY: b.y,
      playerFacing: b.facing,
      dust: cn(Z),
    };
    localStorage.setItem(qe, JSON.stringify(t));
  } catch {}
}
function fn() {
  try {
    const t = localStorage.getItem(qe);
    if (!t) return !1;
    const n = JSON.parse(t);
    if (!n || typeof n != "object") return !1;
    ((a.coins = Number(n.coins) || 0),
      (a.tank = Number(n.tank) || 0),
      (a.brushLevel = Number(n.brushLevel) || 0),
      (a.tankLevel = Number(n.tankLevel) || 0),
      (a.bootsLevel = Number(n.bootsLevel) || 0),
      (a.dronesLevel = Number(n.dronesLevel) || 0),
      (a.engineLevel = Number(n.engineLevel) || 0),
      (a.turboLevel = Number(n.turboLevel) || 0),
      (a.cleaned = Number(n.cleaned) || 0),
      (a.time = Number(n.time) || 0),
      (a.region = Number(n.region) || 0),
      (a.vehicle = n.vehicle || "kehrer"),
      (a.owned = Array.isArray(n.owned) ? n.owned : ["kehrer"]),
      (a.radiation = T(Number(n.radiation) || 0, 0, 1)),
      (a.hotbarSlots = T(Math.round(Number(n.hotbarSlots) || 3), 3, 10)),
      (a.activeSlot = T(Math.round(Number(n.activeSlot) || 0), 0, 9)),
      (a.hotbar = Array.from({ length: 10 }, (o, s) =>
        Array.isArray(n.hotbar) &&
        DEVICES.some((l) => l.id === n.hotbar[s])
          ? n.hotbar[s]
          : s === 0 && !Array.isArray(n.hotbar)
            ? "pistole"
            : null,
      )),
      (a.suitLevel = Number(n.suitLevel) || 0),
      (a.rangeLevel = Number(n.rangeLevel) || 0),
      (a.econLevel = Number(n.econLevel) || 0),
      (a.visitedOutposts = Array.isArray(n.visitedOutposts)
        ? n.visitedOutposts.filter((o) => Number.isInteger(o) && o >= 0 && o < posts.length)
        : []),
      typeof n.playerX == "number" && (b.x = n.playerX),
      typeof n.playerY == "number" && (b.y = n.playerY),
      typeof n.playerFacing == "number" && (b.facing = n.playerFacing));
    const o = dn(n.dust);
    if (o) {
      (Z.set(o), (Ce = 0), (ve = 0), be.fill(0), se.fill(0));
      for (let s = 0; s < O; s++)
        for (let l = 0; l < M; l++) {
          const i = s * M + l,
            r = Ee[i],
            c = Z[i];
          ((Ce += r), (ve += c));
          const d = ce(l, s);
          ((be[d] += r), (se[d] += c));
        }
      for (let s = 0; s < O; s++)
        for (let l = 0; l < M; l++) {
          const i = s * M + l,
            r = Ee[i],
            d = Z[i] > r * 0.01;
          for (let g = 0; g < E; g++)
            for (let y = 0; y < E; y++)
              de[Te(l, s, g, y)] = Pe[g * E + y] && d ? 1 : 0;
        }
    }
    return (je(!0), J(!0), !0);
  } catch {
    return !1;
  }
}
function je(t = !1) {
  const n = h - 460,
    o = h + le + 460 - Re,
    s = h - 460,
    l = h + re + 460 - We,
    i = o <= n ? (wt - Re) / 2 : T(b.x - Re / 2 + lookX, n, o),
    r = l <= s ? (kt - We) / 2 : T(b.y - We / 2 + lookY, s, l);
  (t
    ? ((q.x = i), (q.y = r))
    : ((q.x += (i - q.x) * 0.14), (q.y += (r - q.y) * 0.14)),
    (D.x0 = q.x),
    (D.y0 = q.y),
    (D.x1 = q.x + Re),
    (D.y1 = q.y + We));
}
function It() {
  let t = -1,
    n = 1 / 0;
  for (let o = 0; o < me.length; o++) {
    const s = me[o],
      l = Math.hypot(b.x - s.x, b.y - s.y);
    l < n && ((n = l), (t = o));
  }
  ((a.depotIndex = t),
    (a.depotDistance = n),
    (a.garageDistance = Math.hypot(b.x - j.x, b.y - j.y)));
}
function xe() {
  return a.depotIndex >= 0 && a.depotDistance < depotRange();
}
function Ue() {
  return a.garageDistance < Lt;
}
function ze(t, n, o) {
  e.beginPath();
  for (let s = 0; s < 6; s++) {
    const l = (Math.PI / 180) * (60 * s - 30),
      i = t + Math.cos(l) * o,
      r = n + Math.sin(l) * o;
    s === 0 ? e.moveTo(i, r) : e.lineTo(i, r);
  }
  e.closePath();
}
function C(t, n, o, s, l) {
  (e.beginPath(), e.roundRect(t, n, o, s, l));
}
function un() {
  const t = e.createRadialGradient(
    h + le / 2,
    h + re / 2,
    900,
    h + le / 2,
    h + re / 2,
    Math.max(le, re) * 0.7,
  );
  (t.addColorStop(0, "rgba(255, 172, 104, 0.12)"),
    t.addColorStop(1, "rgba(255, 172, 104, 0)"),
    (e.fillStyle = t),
    e.fillRect(-h, -h, wt + h, kt + h),
    C(h - 620 * x, h - 620 * x, le + 1240 * x, re + 1240 * x, 120 * x),
    (e.fillStyle = "#2c1b14"),
    e.fill(),
    (e.lineWidth = 3),
    (e.strokeStyle = "rgba(255, 214, 170, 0.1)"),
    e.stroke());
}
function hn() {
  const t = T(Math.floor((D.y0 - h - f) / (1.5 * f)) - 1, 0, O - 1),
    n = T(Math.ceil((D.y1 - h) / (1.5 * f)) + 1, 0, O - 1),
    o = T(Math.floor((D.x0 - h - S) / S) - 1, 0, M - 1),
    s = T(Math.ceil((D.x1 - h) / S) + 1, 0, M - 1);
  for (let l = t; l <= n; l++) {
    const i = l & 1 ? S / 2 : 0,
      r = h + f + 1.5 * f * l;
    for (let c = o; c <= s; c++) {
      const d = l * M + c,
        g = I[ce(c, l)],
        y = h + S * c + i + S / 2;
      (ze(y, r, f + 1.5),
        (e.fillStyle = `rgb(${g.clean[0]} ${g.clean[1]} ${g.clean[2]})`),
        e.fill(),
        e.save(),
        ze(y, r, f + 0.5),
        e.clip());
      for (let m = 0; m < E; m++)
        for (let k = 0; k < E; k++) {
          const L = Te(c, l, m, k);
          if (!de[L] || !Pe[m * E + k]) continue;
          const R = -f + (k + 0.5) * Y,
            W = -f + (m + 0.5) * Y,
            H = (z(c + k, l + m) - 0.5) * 8,
            F = Math.round(g.dust[0] + H),
            V = Math.round(g.dust[1] + H * 0.8),
            U = Math.round(g.dust[2] + H * 0.6),
            K = e.createRadialGradient(y + R, r + W, 0, y + R, r + W, Y * 1.35);
          (K.addColorStop(0, `rgba(${F}, ${V}, ${U}, 0.95)`),
            K.addColorStop(0.6, `rgba(${F}, ${V}, ${U}, 0.7)`),
            K.addColorStop(1, `rgba(${F}, ${V}, ${U}, 0)`),
            (e.fillStyle = K),
            e.beginPath(),
            e.arc(y + R, r + W, Y * 1.35, 0, P),
            e.fill());
        }
      if ((e.restore(), Z[d] <= 0.01)) {
        const m = z(d + 7, 31),
          k = z(d + 13, 41);
        e.fillStyle = "rgba(255, 240, 220, 0.18)";
        for (let L = 0; L < 3; L++) {
          const R = z(d + L * 7, 61),
            W = z(d + L * 11, 71);
          (e.beginPath(),
            e.arc(
              y + (R - 0.5) * f * 1.2,
              r + (W - 0.5) * f * 1.2,
              (2 + m * 3) * N * 0.25,
              0,
              P,
            ),
            e.fill());
        }
        ((e.strokeStyle = "rgba(120, 90, 70, 0.25)"),
          (e.lineWidth = 1 * N * 0.4),
          e.beginPath(),
          e.moveTo(y + (m - 0.5) * f * 0.9, r + (k - 0.5) * f * 0.9),
          e.lineTo(
            y + (z(d + 19, 53) - 0.5) * f * 0.7,
            r + (m - 0.5) * f * 0.7,
          ),
          e.stroke());
      }
      (ze(y, r, f + 0.5),
        (e.strokeStyle = "rgba(0,0,0,0.18)"),
        (e.lineWidth = 1),
        e.stroke());
    }
  }
}
function gn() {
  e.save();
  for (let t = 1; t < ie; t++) {
    const n = h + S * ne * t;
    n < D.x0 - 120 * x ||
      n > D.x1 + 120 * x ||
      (e.beginPath(),
      e.moveTo(n, h),
      e.lineTo(n, h + re),
      (e.lineWidth = 60 * x * 0.5),
      (e.strokeStyle = "rgba(30, 16, 9, 0.26)"),
      e.stroke(),
      (e.lineWidth = 9 * x * 0.5),
      e.setLineDash([110 * x, 90 * x]),
      (e.strokeStyle = "rgba(255, 226, 178, 0.36)"),
      e.stroke(),
      e.setLineDash([]));
  }
  for (let t = 1; t < ot; t++) {
    const n = h + f + 1.5 * f * (ae * t) - 0.75 * f;
    n < D.y0 - 120 * x ||
      n > D.y1 + 120 * x ||
      (e.beginPath(),
      e.moveTo(h, n),
      e.lineTo(h + le, n),
      (e.lineWidth = 60 * x * 0.5),
      (e.strokeStyle = "rgba(30, 16, 9, 0.26)"),
      e.stroke(),
      (e.lineWidth = 9 * x * 0.5),
      e.setLineDash([110 * x, 90 * x]),
      (e.strokeStyle = "rgba(255, 226, 178, 0.36)"),
      e.stroke(),
      e.setLineDash([]));
  }
  e.restore();
}
function yn() {
  e.textAlign = "center";
  for (const t of I) {
    const n = h + S * (t.col0 + ne / 2) + S / 2,
      o = h + f + 1.5 * f * (t.row0 + ae / 2);
    Ne(n, o, 2600 * x) &&
      ((e.font = `800 ${Math.round(58 * N * 0.9)}px 'Bricolage Grotesque', 'Instrument Sans', sans-serif`),
      (e.fillStyle = "rgba(52, 27, 14, 0.17)"),
      e.fillText(t.name, n, o),
      (e.font = `500 ${Math.round(20 * N * 0.9)}px 'Instrument Sans', sans-serif`),
      (e.fillStyle = "rgba(52, 27, 14, 0.2)"),
      e.fillText(t.note, n, o + Math.round(34 * N * 0.9)));
  }
}
function pn() {
  e.save();
  for (const t of I) {
    const n = t.laneH;
    n.y > D.y0 - 120 * x &&
      n.y < D.y1 + 120 * x &&
      (e.beginPath(),
      e.moveTo(n.x, n.y),
      e.lineTo(n.x + n.len, n.y),
      (e.lineWidth = 42 * x * 0.5),
      (e.strokeStyle = "rgba(44, 23, 12, 0.16)"),
      e.stroke(),
      (e.lineWidth = 15 * x * 0.5),
      e.setLineDash([110 * x, 150 * x]),
      (e.strokeStyle = "rgba(233, 186, 82, 0.5)"),
      e.stroke(),
      e.setLineDash([]));
    const o = t.laneV;
    o.x > D.x0 - 120 * x &&
      o.x < D.x1 + 120 * x &&
      (e.beginPath(),
      e.moveTo(o.x, o.y),
      e.lineTo(o.x, o.y + o.len),
      (e.lineWidth = 42 * x * 0.5),
      (e.strokeStyle = "rgba(44, 23, 12, 0.16)"),
      e.stroke(),
      (e.lineWidth = 15 * x * 0.5),
      e.setLineDash([110 * x, 150 * x]),
      (e.strokeStyle = "rgba(233, 186, 82, 0.5)"),
      e.stroke(),
      e.setLineDash([]));
  }
  e.restore();
}
function Dt(t) {
  switch (
    ((e.lineWidth = 2.4), (e.strokeStyle = "rgba(42, 22, 14, 0.82)"), t)
  ) {
    case "silo": {
      (e.beginPath(),
        e.arc(0, 0, 27, 0, P),
        (e.fillStyle = "#f1e6d2"),
        e.fill(),
        e.stroke(),
        e.beginPath(),
        e.arc(0, 0, 12, 0, P),
        (e.fillStyle = "rgba(90, 92, 230, 0.75)"),
        e.fill(),
        e.stroke());
      break;
    }
    case "solar": {
      (C(-42, -25, 84, 50, 7),
        (e.fillStyle = "#2f3159"),
        e.fill(),
        e.stroke(),
        (e.strokeStyle = "rgba(170, 176, 255, 0.5)"),
        (e.lineWidth = 1.6));
      for (let n = 1; n < 4; n++)
        (e.beginPath(),
          e.moveTo(-42 + (84 / 4) * n, -24),
          e.lineTo(-42 + (84 / 4) * n, 24),
          e.stroke());
      break;
    }
    case "mast": {
      (e.beginPath(),
        e.arc(0, 0, 10, 0, P),
        (e.fillStyle = "#f4ead8"),
        e.fill(),
        e.stroke(),
        e.beginPath());
      for (let n = 0; n < 3; n++) {
        const o = (n / 3) * P;
        (e.moveTo(0, 0), e.lineTo(Math.cos(o) * 36, Math.sin(o) * 36));
      }
      ((e.lineWidth = 2),
        (e.strokeStyle = "rgba(42, 22, 14, 0.6)"),
        e.stroke());
      break;
    }
    case "dock": {
      (C(-37, -24, 74, 48, 9), (e.fillStyle = "#efe2cb"), e.fill(), e.stroke());
      for (const n of [-17, 17])
        (e.beginPath(),
          e.arc(n, 0, 12, 0, P),
          (e.fillStyle = "rgba(141, 88, 48, 0.5)"),
          e.fill());
      break;
    }
    case "shelter": {
      (ze(0, 0, 32),
        (e.fillStyle = "#f4e9d6"),
        e.fill(),
        e.stroke(),
        C(-20, -6, 40, 12, 5),
        (e.fillStyle = "rgba(90, 92, 230, 0.55)"),
        e.fill());
      break;
    }
    case "glider": {
      (e.beginPath(),
        e.moveTo(30, 0),
        e.lineTo(-6, -14),
        e.lineTo(-26, -7),
        e.lineTo(-26, 7),
        e.lineTo(-6, 14),
        e.closePath(),
        (e.fillStyle = "#f3f1ff"),
        e.fill(),
        e.stroke(),
        C(-14, -4, 22, 8, 4),
        (e.fillStyle = "rgba(86, 88, 220, 0.8)"),
        e.fill());
      break;
    }
    default: {
      (C(-34, -14, 68, 28, 13),
        (e.fillStyle = "#f7edda"),
        e.fill(),
        e.stroke(),
        C(-10, -8, 20, 16, 6),
        (e.fillStyle = "rgba(72, 74, 168, 0.82)"),
        e.fill());
      break;
    }
  }
}
function $t() {
  (C(-36, -16, 72, 32, 9),
    (e.fillStyle = "#f6ecd9"),
    e.fill(),
    e.stroke(),
    C(-36, -16, 24, 32, 9),
    (e.fillStyle = "#e0a63a"),
    e.fill(),
    e.stroke(),
    C(2, -9, 22, 18, 5),
    (e.fillStyle = "rgba(70, 72, 150, 0.85)"),
    e.fill());
  for (const t of [-10, 10]) {
    const n = a.time * 6;
    (e.beginPath(),
      e.arc(34, t, 8, 0, P),
      (e.fillStyle = "#f2c15a"),
      e.fill(),
      e.stroke(),
      e.beginPath());
    for (let o = 0; o < 3; o++) {
      const s = n + (o / 3) * Math.PI;
      (e.moveTo(34, t),
        e.lineTo(34 + Math.cos(s) * 7.4, t + Math.sin(s) * 7.4));
    }
    ((e.lineWidth = 1.6),
      (e.strokeStyle = "rgba(42, 22, 14, 0.6)"),
      e.stroke(),
      (e.lineWidth = 2.4),
      (e.strokeStyle = "rgba(42, 22, 14, 0.82)"));
  }
}
function mn() {
  for (const t of Le)
    Ne(t.x, t.y, 700) &&
      (e.save(),
      e.translate(t.x, t.y),
      e.rotate(t.rot),
      e.scale(N * t.scale, N * t.scale),
      (e.fillStyle = "rgba(38, 18, 8, 0.2)"),
      e.beginPath(),
      e.ellipse(6, 14, 34, 12, 0, 0, P),
      e.fill(),
      t.kind === "walze" ? $t() : Dt(t.kind),
      e.restore());
}
function bn() {
  const t = Ue(),
    n = t ? 0.5 + 0.5 * Math.sin(a.time * 4) : 0;
  (e.beginPath(),
    e.arc(j.x, j.y, Lt, 0, P),
    (e.fillStyle = t
      ? "rgba(106, 108, 255, 0.18)"
      : "rgba(255, 247, 233, 0.1)"),
    e.fill(),
    e.save(),
    e.setLineDash([46, 54]),
    (e.lineDashOffset = -a.time * 60),
    (e.lineWidth = 8),
    (e.strokeStyle = t
      ? `rgba(82, 84, 232, ${0.5 + n * 0.4})`
      : "rgba(70, 40, 24, 0.26)"),
    e.stroke(),
    e.restore(),
    e.save(),
    e.translate(j.x, j.y),
    e.scale(N, N),
    (e.fillStyle = "rgba(40, 18, 8, 0.2)"),
    e.beginPath(),
    e.ellipse(0, 34, 74, 16, 0, 0, P),
    e.fill(),
    (e.lineWidth = 2.4),
    (e.strokeStyle = "rgba(42, 22, 14, 0.85)"),
    C(-70, -46, 140, 84, 10),
    (e.fillStyle = "#f6ecda"),
    e.fill(),
    e.stroke(),
    C(-70, -64, 140, 20, 7),
    (e.fillStyle = "#e0a63a"),
    e.fill(),
    e.stroke(),
    C(-52, -14, 104, 52, 6),
    (e.fillStyle = "rgba(58, 60, 132, 0.82)"),
    e.fill(),
    e.stroke(),
    (e.fillStyle = "rgba(255, 255, 255, 0.35)"),
    C(-52, -14, 104, 10, 4),
    e.fill(),
    (e.fillStyle = "rgba(42, 22, 14, 0.88)"),
    (e.textAlign = "center"),
    (e.font = "600 13px 'Bricolage Grotesque', 'Instrument Sans', sans-serif"),
    e.fillText("Garage", 0, 66),
    e.restore());
}
function vn(t, n) {
  const o = I[t.region],
    s = a.depotIndex === n && a.depotDistance < depotRange(),
    l = s ? 0.5 + 0.5 * Math.sin(a.time * 4) : 0;
  (e.beginPath(),
    e.arc(t.x, t.y, depotRange(), 0, P),
    (e.fillStyle = s
      ? "rgba(106, 108, 255, 0.2)"
      : "rgba(255, 247, 233, 0.12)"),
    e.fill(),
    e.save(),
    e.setLineDash([46, 54]),
    (e.lineDashOffset = -a.time * 60),
    (e.lineWidth = 8),
    (e.strokeStyle = s
      ? `rgba(82, 84, 232, ${0.5 + l * 0.4})`
      : "rgba(70, 40, 24, 0.26)"),
    e.stroke(),
    e.restore(),
    e.save(),
    e.translate(t.x, t.y),
    e.scale(N, N),
    (e.fillStyle = "rgba(40, 18, 8, 0.18)"),
    e.beginPath(),
    e.ellipse(0, 30, 60, 13, 0, 0, P),
    e.fill(),
    C(-60, 12, 120, 19, 7),
    (e.fillStyle = "#f4e9d6"),
    e.fill(),
    (e.lineWidth = 2.2),
    (e.strokeStyle = "rgba(42, 22, 14, 0.82)"),
    e.stroke());
  const i = 48,
    r = 50,
    c = -i / 2,
    d = -34;
  (C(c, d, i, r, 8),
    (e.fillStyle = "rgba(255, 255, 255, 0.5)"),
    e.fill(),
    (e.lineWidth = 2.2),
    e.stroke());
  const g = s ? T(a.tank / ee(), 0, 1) : 0;
  if (g > 0.005) {
    (e.save(), C(c, d, i, r, 8), e.clip());
    const u = e.createLinearGradient(c, d + r, c, d);
    (u.addColorStop(0, "#c8842f"),
      u.addColorStop(1, "#eec46a"),
      (e.fillStyle = u),
      e.fillRect(c, d + r * (1 - g), i, r * g),
      (e.fillStyle = "rgba(255, 226, 158, 0.9)"),
      e.fillRect(c, d + r * (1 - g), i, 2.5),
      e.restore());
  }
  (C(c + 5, d + 6, 5, r - 14, 3),
    (e.fillStyle = "rgba(255, 255, 255, 0.4)"),
    e.fill());
  const y = 84;
  (C(-y / 2, d - 22, y, 14, 5),
    (e.fillStyle = "#f6ecda"),
    e.fill(),
    (e.lineWidth = 2),
    (e.strokeStyle = "rgba(42, 22, 14, 0.82)"),
    e.stroke(),
    e.save(),
    C(-y / 2 + 2, d - 20, y - 4, 10, 3),
    e.clip());
  for (let u = 0; u < 5; u++)
    ((e.fillStyle =
      u % 2 === 0 ? "rgba(90, 92, 230, 0.9)" : "rgba(255, 255, 255, 0.8)"),
      e.fillRect(-y / 2 + u * 17, d - 22, 17, 14));
  (e.restore(),
    (e.fillStyle = "rgba(42, 22, 14, 0.88)"),
    (e.textAlign = "center"),
    (e.font =
      "600 12.5px 'Bricolage Grotesque', 'Instrument Sans', sans-serif"),
    e.fillText("Verkaufszentrale", 0, 50),
    (e.fillStyle = "rgba(42, 22, 14, 0.5)"),
    (e.font = "500 11px 'Instrument Sans', sans-serif"),
    e.fillText(o.name, 0, 66),
    e.restore());
}
function drawPost(t) {
  const n = nearPost() === t.id,
    o = n ? 0.5 + 0.5 * Math.sin(a.time * 4) : 0;
  (e.save(),
    e.beginPath(),
    e.arc(t.door.x, t.door.y, POST_ENTER, 0, P),
    (e.fillStyle = n ? "rgba(94, 234, 212, 0.18)" : "rgba(255, 247, 233, 0.08)"),
    e.fill(),
    e.setLineDash([40, 50]),
    (e.lineDashOffset = -a.time * 50),
    (e.lineWidth = 7),
    (e.strokeStyle = n
      ? `rgba(30, 150, 140, ${0.5 + o * 0.4})`
      : "rgba(70, 40, 24, 0.22)"),
    e.stroke(),
    e.restore(),
    e.save(),
    e.translate(t.x, t.y),
    e.scale(N, N),
    (e.fillStyle = "rgba(40, 18, 8, 0.2)"),
    e.beginPath(),
    e.ellipse(6, POST_H / 2 + 6, 128, 18, 0, 0, P),
    e.fill(),
    (e.lineWidth = 2.4),
    (e.strokeStyle = "rgba(42, 22, 14, 0.85)"),
    e.beginPath(),
    e.moveTo(78, -POST_H / 2),
    e.lineTo(78, -POST_H / 2 - 40),
    e.stroke(),
    e.beginPath(),
    e.arc(78, -POST_H / 2 - 44, 6, 0, P),
    (e.fillStyle = a.visitedOutposts.includes(t.id) ? "#5eead4" : "#f4ead8"),
    e.fill(),
    e.stroke(),
    C(-POST_W / 2, -POST_H / 2, POST_W, POST_H, 12),
    (e.fillStyle = "#f6ecda"),
    e.fill(),
    e.stroke(),
    C(-POST_W / 2, -POST_H / 2, POST_W, 28, 10),
    (e.fillStyle = "#e0a63a"),
    e.fill(),
    e.stroke());
  for (const s of [-78, -34, 34, 78])
    (C(s - 15, -26, 30, 26, 5),
      (e.fillStyle = "rgba(58, 60, 132, 0.82)"),
      e.fill(),
      e.stroke());
  (C(-24, 14, 48, POST_H / 2 - 14, 7),
    (e.fillStyle = n ? "#5eead4" : "rgba(35, 54, 70, 0.92)"),
    e.fill(),
    e.stroke(),
    (e.fillStyle = "rgba(42, 22, 14, 0.9)"),
    (e.textAlign = "center"),
    (e.font = "600 14px 'Bricolage Grotesque', 'Instrument Sans', sans-serif"),
    e.fillText("Handelsposten", 0, -POST_H / 2 + 19),
    (e.fillStyle = "rgba(42, 22, 14, 0.55)"),
    (e.font = "500 11px 'Instrument Sans', sans-serif"),
    e.fillText(I[t.region]?.name ?? "", 0, POST_H / 2 + 30),
    e.restore());
}
function xn(t, n, o) {
  const s = t * 0.42,
    l = t * 0.5;
  (e.save(), e.translate(b.x, b.y), e.rotate(b.facing));
  const i = e.createLinearGradient(0, 0, n, 0);
  (i.addColorStop(
    0,
    o ? "rgba(190, 96, 66, 0.22)" : "rgba(255, 248, 232, 0.3)",
  ),
    i.addColorStop(1, "rgba(255, 248, 232, 0)"),
    e.beginPath(),
    e.moveTo(0, -s),
    e.lineTo(n, -l),
    e.lineTo(n, l),
    e.lineTo(0, s),
    e.closePath(),
    (e.fillStyle = i),
    e.fill());
  const r = f * 0.14;
  (C(n - r * 0.4, -l, r * 0.8, l * 2, r * 0.4),
    (e.fillStyle = o ? "rgba(196, 84, 52, 0.75)" : "rgba(233, 186, 82, 0.85)"),
    e.fill(),
    (e.lineWidth = 3),
    (e.strokeStyle = "rgba(42, 22, 14, 0.7)"),
    e.stroke(),
    e.restore());
}
function Sn() {
  ((e.lineWidth = 2.2),
    (e.strokeStyle = "rgba(42, 22, 14, 0.88)"),
    C(-19, -8, 12, 16, 5),
    (e.fillStyle = "#fdf8ef"),
    e.fill(),
    e.stroke());
  const t = T(a.tank / ee(), 0, 1);
  (t > 0.02 &&
    (e.save(),
    C(-19, -8, 12, 16, 5),
    e.clip(),
    (e.fillStyle = "#d79a3d"),
    e.fillRect(-19, 8 - 16 * t, 12, 16 * t),
    e.restore()),
    C(8, -5.5, 18, 11, 4),
    (e.fillStyle = "#f6efe1"),
    e.fill(),
    e.stroke(),
    C(25, -7.5, 5, 15, 2.5),
    (e.fillStyle = "rgba(42, 22, 14, 0.9)"),
    e.fill());
  const n = e.createRadialGradient(-5, -7, 2, 0, 0, 16);
  (n.addColorStop(0, "#fffdf8"),
    n.addColorStop(1, "#e2cda9"),
    e.beginPath(),
    e.arc(0, 0, 12, 0, P),
    (e.fillStyle = n),
    e.fill(),
    (e.lineWidth = 2.4),
    (e.strokeStyle = "rgba(42, 22, 14, 0.9)"),
    e.stroke(),
    e.beginPath(),
    e.arc(7, 0, 4.4, 0, P),
    (e.fillStyle = "rgba(52, 54, 130, 0.92)"),
    e.fill());
}
function wn() {
  const t = at(),
    n = a.tank >= ee() - 0.001;
  if (
    (((a.phase === "play" && !n && isSucking()) || n) &&
      xn(Ct(t), Tt(t), n),
    e.save(),
    e.translate(b.x, b.y),
    (e.fillStyle = "rgba(40, 18, 8, 0.22)"),
    e.beginPath(),
    e.ellipse(4, 34, 46 * N * 0.4, 14 * N * 0.4, 0, 0, P),
    e.fill(),
    e.restore(),
    e.save(),
    e.translate(b.x, b.y),
    t.ride === "foot")
  )
    (e.rotate(b.facing), e.scale(N * 1.5, N * 1.5), Sn());
  else {
    e.rotate(b.facing);
    const s = N * (t.width / 2.2) * 0.86;
    (e.scale(s, s),
      (e.lineWidth = 2.4),
      (e.strokeStyle = "rgba(42, 22, 14, 0.88)"),
      t.ride === "walze"
        ? $t()
        : Dt(t.ride === "glider" ? "glider" : "shuttle"));
  }
  e.restore();
}
function kn() {
  const t = Math.min(a.dronesLevel, 3);
  for (let n = 0; n < t; n++) {
    const o = a.time * 0.9 + (n / Math.max(1, t)) * P,
      s = b.x + Math.cos(o) * f * 1.6,
      l = b.y + Math.sin(o) * f * 1.6;
    (e.save(),
      e.translate(s, l),
      e.rotate(o + Math.PI / 2),
      e.scale(N * 0.9, N * 0.9),
      (e.fillStyle = "rgba(90, 92, 230, 0.85)"),
      e.beginPath(),
      e.ellipse(0, 0, 10, 6, 0, 0, P),
      e.fill(),
      (e.strokeStyle = "rgba(42, 22, 14, 0.7)"),
      (e.lineWidth = 2),
      e.stroke(),
      e.restore());
  }
}
function Ln() {
  for (const t of oe)
    Ne(t.x, t.y, 60 * x) &&
      ((e.globalAlpha = T(t.life, 0, 1) * 0.8),
      (e.fillStyle = "#5b2f16"),
      e.beginPath(),
      e.arc(t.x, t.y, 6 * x, 0, P),
      e.fill());
  e.globalAlpha = 1;
}
function Mn() {
  e.textAlign = "center";
  for (const t of ye)
    ((e.globalAlpha = T(t.life, 0, 1)),
      (e.font =
        "600 52px 'Bricolage Grotesque', 'Instrument Sans', sans-serif"),
      (e.fillStyle = "#2c1a12"),
      (e.strokeStyle = "rgba(255, 250, 240, 0.9)"),
      (e.lineWidth = 9),
      e.strokeText(t.text, t.x, t.y),
      e.fillText(t.text, t.x, t.y));
  e.globalAlpha = 1;
}
function En() {
  const t = Jt(),
    n = ge.width,
    o = ge.height;
  (t.setTransform(1, 0, 0, 1, 0, 0), t.clearRect(0, 0, n, o));
  const s = Math.max(3, n * 0.016),
    l = Math.max(2, n * 0.01),
    i = (n - l * 2 - s * (I.length - 1)) / I.length,
    r = o - l * 2;
  I.forEach((c, d) => {
    const g = be[d],
      y = g > 0 ? 1 - se[d] / g : 0,
      u = Math.round(c.dust[0] + (c.clean[0] - c.dust[0]) * y),
      m = Math.round(c.dust[1] + (c.clean[1] - c.dust[1]) * y),
      k = Math.round(c.dust[2] + (c.clean[2] - c.dust[2]) * y),
      L = l + d * (i + s);
    if (
      (t.beginPath(),
      t.roundRect(L, l, i, r, Math.min(8, i * 0.2)),
      (t.fillStyle = `rgb(${u} ${m} ${k})`),
      t.fill(),
      (t.lineWidth = a.region === d ? 2.5 : 1),
      (t.strokeStyle =
        a.region === d ? "rgba(90, 92, 230, 0.95)" : "rgba(36, 20, 15, 0.25)"),
      t.stroke(),
      a.region === d)
    ) {
      const R = T((b.x - (h + S * c.col0)) / (S * ne), 0, 1);
      (t.beginPath(),
        t.moveTo(L + i * R, l + 2),
        t.lineTo(L + i * R, l + r - 2),
        (t.lineWidth = 2.4),
        (t.strokeStyle = "rgba(255, 250, 240, 0.95)"),
        t.stroke());
    }
  });
}
function Rt() {
  e.setTransform(he, 0, 0, he, 0, 0);
  const t = e.createLinearGradient(0, 0, 0, Ae);
  (t.addColorStop(0, "#22130c"),
    t.addColorStop(1, "#120a07"),
    (e.fillStyle = t),
    e.fillRect(0, 0, Oe, Ae),
    e.save(),
    e.scale(pe, pe),
    e.translate(-q.x, -q.y),
    un(),
    hn(),
    pn(),
    gn(),
    yn(),
    mn(),
    Ne(j.x, j.y, 900) && bn());
  for (let n = 0; n < me.length; n++) {
    const o = me[n];
    Ne(o.x, o.y, 900) && vn(o, n);
  }
  for (const o of posts) Ne(o.x, o.y, 900) && drawPost(o);
  (wn(), kn(), Ln(), Mn(), e.restore(), En());
}
function lt(t, n) {
  let o = 0,
    s = 0;
  for (let l = 0; l < E; l++)
    for (let i = 0; i < E; i++) {
      const r = -f + (i + 0.5) * Y,
        c = -f + (l + 0.5) * Y;
      en(r, c, f) && (s++, de[Te(t, n, l, i)] && o++);
    }
  return { dusty: o, total: s };
}
function Wt(t, n) {
  const o = n * M + t,
    { dusty: s, total: l } = lt(t, n);
  if (l === 0) return ((Z[o] = 0), !1);
  const i = Z[o] <= 0;
  Z[o] = Ee[o] * (s / l);
  const r = s === 0;
  return (
    !i &&
      r &&
      ((a.coins += 6),
      ye.push({
        x: h + S * t + (n & 1 ? S / 2 : 0) + S / 2,
        y: h + f + 1.5 * f * n - 60,
        life: 1,
        text: "+6",
      }),
      nt("complete")),
    r
  );
}
function Cn(t, n, o, s, l, i, r, c) {
  const d = Math.cos(o),
    g = Math.sin(o),
    y = s / 2,
    u = l + f,
    m = T(Math.floor((n - u - h - f) / (1.5 * f)) - 1, 0, O - 1),
    k = T(Math.ceil((n + u - h) / (1.5 * f)) + 1, 0, O - 1),
    L = T(Math.floor((t - u - h - S) / S) - 1, 0, M - 1),
    R = T(Math.ceil((t + u - h) / S) + 1, 0, M - 1);
  let W = 0,
    H = -1,
    F = 1 / 0,
    V = 0,
    U = 0,
    K = !1;
  for (let A = m; A <= k; A++) {
    const Q = A & 1 ? S / 2 : 0,
      X = h + f + 1.5 * f * A;
    for (let _ = L; _ <= R; _++) {
      const fe = A * M + _,
        Ge = Ee[fe];
      if (Ge <= 0) continue;
      const Ve = h + S * _ + Q + S / 2;
      let we = 0;
      for (let Ie = 0; Ie < E; Ie++)
        for (let De = 0; De < E; De++) {
          const ut = Te(_, A, Ie, De);
          if (!de[ut]) continue;
          const Ht = -f + (De + 0.5) * Y,
            _t = -f + (Ie + 0.5) * Y;
          if (!Pe[Ie * E + De]) continue;
          const qt = Ve + Ht,
            jt = X + _t,
            ht = qt - t,
            gt = jt - n,
            ke = ht * d + gt * g;
          if (ke < 0 || ke > l) continue;
          const Ut = -ht * g + gt * d,
            Vt = y * (0.74 + 0.26 * T(ke / l, 0, 1));
          Math.abs(Ut) > Vt ||
            ((de[ut] = 0),
            we++,
            (K = !0),
            (V += ke),
            U++,
            ke < F && ((F = ke), (H = fe)));
        }
      if (we === 0) continue;
      const { total: dt } = lt(_, A),
        ft = dt + we,
        Xe = (ft > 0 ? Ge / ft : 0) * we;
      ((W += Xe), (ve -= Xe), (se[ce(_, A)] -= Xe), Wt(_, A));
    }
  }
  if (K && H >= 0) {
    const A = H % M,
      Q = Math.floor(H / M),
      X = Be(A, Q),
      _ = U > 0 ? V / U : l * 0.5;
    for (let fe = 0; fe < 3; fe++)
      oe.push({
        x: X.x + (Math.random() - 0.5) * f * 0.6,
        y: X.y + (Math.random() - 0.5) * f * 0.6,
        vx: -d * _ * 4 + (Math.random() - 0.5) * 80,
        vy: -g * _ * 4 + (Math.random() - 0.5) * 80,
        life: 1,
      });
    nt("sweep");
  }
  return W;
}
function Tn(t, n, o, s, l) {
  const i = T(Math.floor((n - o - h - f) / (1.5 * f)) - 1, 0, O - 1),
    r = T(Math.ceil((n + o - h) / (1.5 * f)) + 1, 0, O - 1),
    c = T(Math.floor((t - o - h - S) / S) - 1, 0, M - 1),
    d = T(Math.ceil((t + o - h) / S) + 1, 0, M - 1);
  let g = 0,
    y = !1;
  for (let u = i; u <= r; u++) {
    const m = u & 1 ? S / 2 : 0,
      k = h + f + 1.5 * f * u;
    for (let L = c; L <= d; L++) {
      const R = u * M + L,
        W = Ee[R];
      if (W <= 0) continue;
      const H = h + S * L + m + S / 2;
      let F = 0;
      for (let Q = 0; Q < E; Q++)
        for (let X = 0; X < E; X++) {
          const _ = Te(L, u, Q, X);
          if (!de[_]) continue;
          const fe = -f + (X + 0.5) * Y,
            Ge = -f + (Q + 0.5) * Y;
          if (!Pe[Q * E + X]) continue;
          const Ve = H + fe,
            we = k + Ge;
          Math.hypot(Ve - t, we - n) > o || ((de[_] = 0), F++, (y = !0));
        }
      if (F === 0) continue;
      const { total: V } = lt(L, u),
        U = V + F,
        A = (U > 0 ? W / U : 0) * F;
      ((g += A), (ve -= A), (se[ce(L, u)] -= A), Wt(L, u));
    }
  }
  return (y && nt("sweep"), g);
}
function rt() {
  const t = a.tank * sellMult();
  if (!xe() || a.tank < 0.01) return !1;
  const n = me[a.depotIndex],
    o = I[n.region] ?? I[0];
  return (
    (a.coins += t),
    (a.tank = 0),
    ye.push({ x: n.x, y: n.y - 180, life: 1, text: `+${t.toFixed(2)}` }),
    G(`+${t.toFixed(2)} Münzen · ${o.name}`),
    J(!0),
    Se(),
    !0
  );
}
function At(t) {
  if (!canShop()) {
    G("Verkaufsterminal aufsuchen");
    return;
  }
  const n = Pt(t),
    o = Ze[t].costs;
  if (n >= o.length) return;
  const s = o[n];
  a.coins < s ||
    ((a.coins -= s),
    ln(t, n + 1),
    G(`${Ze[t].name} · Stufe ${n + 1}`),
    J(!0),
    refreshShops(),
    Se());
}
function Pn(t) {
  if (a.owned.includes(t.id)) ((a.vehicle = t.id), G(`${t.name} fährt vor`));
  else if (a.coins >= t.cost)
    ((a.coins -= t.cost),
      (a.owned = [...a.owned, t.id]),
      (a.vehicle = t.id),
      G(`${t.name} gekauft`),
      Se());
  else return;
  (it(), J(!0));
}
function it() {
  p.vehList.replaceChildren();
  for (const n of He) {
    const o = a.owned.includes(n.id),
      s = a.vehicle === n.id,
      l = document.createElement("div");
    l.className = "veh";
    const i = document.createElement("div");
    i.className = "veh-text";
    const r = document.createElement("p");
    ((r.className = "veh-name"), (r.textContent = n.name));
    const c = document.createElement("p");
    ((c.className = "veh-note"), (c.textContent = n.note), i.append(r, c));
    const d = document.createElement("button");
    ((d.type = "button"),
      (d.className = "veh-buy"),
      s
        ? ((d.textContent = "Unterwegs"), (d.disabled = !0))
        : o
          ? (d.textContent = "Fahren")
          : ((d.textContent = `${n.cost} Münzen`),
            (d.disabled = a.coins < n.cost)),
      d.addEventListener("click", () => Pn(n)),
      l.append(i, d),
      p.vehList.append(l));
  }
  p.vehUpgrades.replaceChildren();
  const t = document.createElement("p");
  ((t.className = "veh-title"),
    (t.textContent = "VM-X Tuning"),
    p.vehUpgrades.append(t));
  for (const n of ["engine", "turbo"]) {
    const o = Et[n],
      s = n === "engine" ? a.engineLevel : a.turboLevel,
      l = document.createElement("div");
    l.className = "veh";
    const i = document.createElement("div");
    i.className = "veh-text";
    const r = document.createElement("p");
    ((r.className = "veh-name"), (r.textContent = o.name));
    const c = document.createElement("p");
    ((c.className = "veh-note"),
      (c.textContent =
        s >= o.costs.length
          ? "Maximalstufe"
          : `Stufe ${s} von ${o.costs.length}`),
      i.append(r, c));
    const d = document.createElement("button");
    if (((d.type = "button"), (d.className = "veh-buy"), s >= o.costs.length))
      ((d.textContent = "Max"), (d.disabled = !0));
    else {
      const g = o.costs[s];
      ((d.textContent = `${g} Münzen`), (d.disabled = a.coins < g));
    }
    (d.addEventListener("click", () => In(n)),
      l.append(i, d),
      p.vehUpgrades.append(l));
  }
}
function In(t) {
  if (!Ue()) {
    G("Garage aufsuchen");
    return;
  }
  const n = Et[t],
    o = t === "engine" ? a.engineLevel : a.turboLevel;
  if (o >= n.costs.length) return;
  const s = n.costs[o];
  a.coins < s ||
    ((a.coins -= s),
    t === "engine" ? (a.engineLevel += 1) : (a.turboLevel += 1),
    G(`${n.name} · Stufe ${o + 1}`),
    it(),
    J(!0),
    Se());
}
function Dn(t, n) {
  const o = T(Math.round((n - h - f) / (1.5 * f)), 0, O - 1),
    s = T(Math.round((t - h - S / 2) / S), 0, M - 1);
  return ce(s, o);
}
let moveIn = !1,
  suckHeld = !1,
  lookX = 0,
  lookY = 0,
  lookDrag = !1;
const Me = { x: 0, y: 0 };
function isSucking() {
  return (
    a.phase === "play" &&
    !!activeDevice() &&
    (B.active || moveIn || suckHeld || w.has("space"))
  );
}
function $n(t) {
  ((a.time += t),
    (a.radiation = Math.min(
      1,
      a.radiation + t * 0.002 * (1 - 0.25 * a.suitLevel),
    )),
    (a.boostT = Math.max(0, a.boostT - t)),
    (a.boostCd = Math.max(0, a.boostCd - t)),
    (a.postCooldown = Math.max(0, a.postCooldown - t)),
    lookDrag ||
      ((lookX *= 0.88),
      (lookY *= 0.88),
      Math.abs(lookX) + Math.abs(lookY) < 2 && ((lookX = 0), (lookY = 0))));
  let n = 0,
    o = 0,
    mag = 1;
  ((w.has("w") || w.has("arrowup")) && (o -= 1),
    (w.has("s") || w.has("arrowdown")) && (o += 1),
    (w.has("a") || w.has("arrowleft")) && (n -= 1),
    (w.has("d") || w.has("arrowright")) && (n += 1));
  n === 0 &&
    o === 0 &&
    Math.hypot(Me.x, Me.y) > 0.18 &&
    ((n = Me.x), (o = Me.y), (mag = Math.min(1, Math.hypot(n, o))));
  moveIn = n !== 0 || o !== 0;
  const s = at(),
    l = w.has("shift") && a.turboLevel > 0 ? sn() : 1,
    i = on() * s.speed * an() * l;
  let r = 0,
    c = 0;
  if (n !== 0 || o !== 0) {
    B.active = !1;
    const u = Math.hypot(n, o) || 1;
    ((r = (n / u) * i * mag), (c = (o / u) * i * mag));
  } else if (B.active) {
    const u = B.x - b.x,
      m = B.y - b.y,
      k = Math.hypot(u, m);
    k > 12 && ((r = (u / k) * i), (c = (m / k) * i));
  }
  ((b.x = T(b.x + r * t, h + f * 0.7, h + le - f * 0.7)),
    (b.y = T(b.y + c * t, h + f * 0.7, h + re - f * 0.7)),
    (r !== 0 || c !== 0) && (b.facing = Math.atan2(c, r)));
  const d = Dn(b.x, b.y);
  if (d !== a.region) {
    a.region = d;
    const u = I[d];
    G(`${u.name} · ${u.note}`);
  }
  if (isSucking() && a.tank < ee()) {
    const u = Cn(b.x, b.y, b.facing, Ct(s), Tt(s));
    if (u > 0) {
      const m = ee() - a.tank;
      a.tank = Math.min(ee(), a.tank + Math.min(u, m));
    }
  }
  const y = Math.min(a.dronesLevel, 3);
  for (let u = 0; u < y; u++) {
    const m = a.time * 0.9 + (u / Math.max(1, y)) * P,
      k = Math.cos(m) * f * 1.6,
      L = Math.sin(m) * f * 1.6,
      R = Tn(b.x + k, b.y + L, f * 0.12);
    if (R > 0 && a.tank < ee()) {
      const W = ee() - a.tank;
      a.tank = Math.min(ee(), a.tank + Math.min(R, W));
    }
  }
  for (let u = oe.length - 1; u >= 0; u--) {
    const m = oe[u];
    ((m.x += m.vx * t),
      (m.y += m.vy * t),
      (m.life -= t * 1.8),
      m.life <= 0 && oe.splice(u, 1));
  }
  oe.length > 90 && oe.splice(0, oe.length - 90);
  for (let u = ye.length - 1; u >= 0; u--) {
    const m = ye[u];
    ((m.y -= t * 90 * x), (m.life -= t * 0.8), m.life <= 0 && ye.splice(u, 1));
  }
  ((a.cleaned = Ce > 0 ? 1 - ve / Ce : 1),
    I.forEach((u, m) => {
      const k = be[m];
      !Qe[m] &&
        k > 0 &&
        se[m] / k < 0.002 &&
        ((Qe[m] = !0), G(`${u.name} ist sauber. Sehr ordentlich.`));
    }),
    It(),
    je(),
    Qn(),
    J());
}
function Qn() {
  const t = nearPost();
  t >= 0 &&
    a.postCooldown <= 0 &&
    distDoor(posts[t]) < POST_ENTER * 0.55 &&
    enterPost(t);
}
let et = "",
  bt = 0;
function G(t) {
  ((p.toast.textContent = t),
    p.toast.classList.add("show"),
    window.clearTimeout(bt),
    (bt = window.setTimeout(() => p.toast.classList.remove("show"), 2200)));
}
const CIRC = 2 * Math.PI * 40,
  fmtKg = (t) => t.toFixed(1).replace(".", ","),
  fmtM = (t) => `${Math.round(t / 120).toLocaleString("de-DE")} m`;
function promptFor() {
  return nearPost() >= 0
    ? "Handelsaußenposten betreten"
    : Ue()
      ? "Garage öffnen"
      : xe()
        ? "Verkaufsterminal öffnen"
        : "";
}
function J(t = !1) {
  const n = ee(),
    o = T(a.tank / n, 0, 1),
    s = Math.round(a.cleaned * 100),
    l = I[a.region],
    i = be[a.region],
    r = i > 0 ? Math.round((1 - se[a.region] / i) * 100) : 100,
    c = xe() && a.tank >= 0.01,
    d = a.tank * sellMult(),
    g = at(),
    y = Ue(),
    u = activeDevice(),
    m = Math.round(a.radiation * 100),
    k = promptFor(),
    L = me[a.depotIndex] ?? me[0],
    R = Math.round(
      (Math.atan2(L.y - b.y, L.x - b.x) * 180) / Math.PI / 4,
    ),
    W = Math.round((Math.atan2(j.y - b.y, j.x - b.x) * 180) / Math.PI / 4),
    H = Math.floor(a.time * 3),
    F = [
      a.coins.toFixed(2),
      Math.round(a.tank * 10),
      n,
      s,
      r,
      a.region,
      c ? d.toFixed(2) : -1,
      a.brushLevel,
      a.tankLevel,
      a.bootsLevel,
      a.dronesLevel,
      a.engineLevel,
      a.turboLevel,
      g.id,
      y ? 1 : 0,
      m,
      k,
      u?.id ?? "",
      Math.round(a.depotDistance / 120),
      Math.round(a.garageDistance / 120),
      R,
      W,
      H,
      a.boostCd > 0 ? 1 : 0,
      a.phase,
    ].join("|");
  if (!t && F === et) return;
  et = F;
  const V = Math.round(a.cleaned * TOTAL_CELLS);
  ((p.coins.textContent = a.coins.toFixed(2)),
    (p.tradeCoins.textContent = a.coins.toFixed(2)),
    (p.outpostCoins.textContent = a.coins.toFixed(2)),
    (p.cleanLabel.textContent = `${s} %`),
    (p.cleanFill.style.width = `${s}%`),
    (p.regionName.textContent = l.name),
    (p.regionLabel.textContent = `${r} % sauber`),
    (p.regionFill.style.width = `${r}%`),
    (p.ride.textContent = g.name),
    (p.sectorsLabel.textContent = `${V.toLocaleString("de-DE")} / ${TOTAL_CELLS.toLocaleString("de-DE")}`),
    (p.regionLine.textContent = l.name),
    (p.regionLinePct.textContent = `${r} % sauber`));
  const A = 360 + Math.floor(a.time * 3);
  ((p.solLabel.textContent = `SOL ${1 + Math.floor(A / 1440)}`),
    (p.clock.textContent = `${String(Math.floor((A % 1440) / 60)).padStart(2, "0")}:${String(A % 60).padStart(2, "0")}`),
    (p.tankLabel.textContent = fmtKg(a.tank)),
    (p.tankCap.textContent = ` / ${fmtKg(n)} kg`),
    (p.tankFill.style.strokeDashoffset = String(CIRC * (1 - o))),
    p.tankFill.classList.toggle("full", o >= 0.995),
    (p.gaugePct.textContent = `${Math.round(o * 100)} %`),
    (p.weightCompact.textContent = `${fmtKg(a.tank)} / ${fmtKg(n)} kg`),
    p.weightCompact.classList.toggle("rad-warn", m >= 60),
    (p.deviceName.textContent = u?.name ?? "Kein Gerät"),
    (p.radLabel.textContent = `Strahlungsfilter: ${m} %`),
    (p.radFill.style.width = `${m}%`));
  const X = p.radFill.closest(".rad");
  (X?.classList.toggle("warn", m >= 60 && m < 100),
    X?.classList.toggle("crit", m >= 100),
    (p.sell.hidden = !c),
    (p.sell.disabled = !c),
    (p.sellNote.textContent = c ? `+${d.toFixed(2)} cr` : "Sammle Staub"),
    (p.prompt.hidden = !k),
    (p.promptText.textContent = k),
    (p.wpSellDist.textContent = fmtM(a.depotDistance)),
    (p.wpGarageDist.textContent = fmtM(a.garageDistance)),
    (p.wpSellArrow.style.transform = `rotate(${R * 4}deg)`),
    (p.wpGarageArrow.style.transform = `rotate(${W * 4}deg)`),
    p.wpSellDist.closest(".wp")?.classList.toggle("near", xe()),
    p.wpGarageDist.closest(".wp")?.classList.toggle("near", y),
    document
      .getElementById("touch-jump")
      ?.classList.toggle("cooling", a.boostCd > 0));
  ((p.tradeSellNote.textContent = c ? `+${d.toFixed(2)} cr` : "Tank leer"),
    (p.tradeSell.disabled = !c));
}
function Nt() {
  ((he = Math.min(2, window.devicePixelRatio || 1)),
    (Oe = te.clientWidth),
    (Ae = te.clientHeight),
    (te.width = Math.round(Oe * he)),
    (te.height = Math.round(Ae * he)),
    (pe = 0.4),
    (Re = Oe / pe),
    (We = Ae / pe),
    (ge.width = Math.max(1, Math.round((ge.clientWidth || 178) * he))),
    (ge.height = Math.max(1, Math.round((ge.clientHeight || 68) * he))),
    je(!0),
    Rt());
}
function Bt(t) {
  const n = te.getBoundingClientRect();
  return {
    x: (t.clientX - n.left) / pe + q.x,
    y: (t.clientY - n.top) / pe + q.y,
  };
}
let lookId = null,
  lookStart = null;
te.addEventListener("pointerdown", (t) => {
  if (a.phase !== "play" || (t.pointerType === "mouse" && t.button !== 0))
    return;
  try {
    te.setPointerCapture(t.pointerId);
  } catch {}
  if (t.pointerType === "touch" || t.pointerType === "pen") {
    (lookId === null &&
      ((lookId = t.pointerId),
      (lookDrag = !0),
      (lookStart = { x: t.clientX, y: t.clientY, lx: lookX, ly: lookY })),
      t.preventDefault());
    return;
  }
  const n = Bt(t);
  ((B.active = !0), (B.x = n.x), (B.y = n.y), t.preventDefault());
});
te.addEventListener("pointermove", (t) => {
  if (lookId !== null && t.pointerId === lookId && lookStart) {
    const n = Re * 0.4,
      o = We * 0.4;
    ((lookX = T(lookStart.lx - (t.clientX - lookStart.x) / pe, -n, n)),
      (lookY = T(lookStart.ly - (t.clientY - lookStart.y) / pe, -o, o)));
    return;
  }
  if (!B.active) return;
  const n = Bt(t);
  ((B.x = n.x), (B.y = n.y));
});
const Gt = (t) => {
  if (lookId !== null && t.pointerId === lookId) {
    ((lookId = null), (lookStart = null), (lookDrag = !1));
    return;
  }
  t.pointerType === "mouse" && (B.active = !1);
};
te.addEventListener("pointerup", Gt);
te.addEventListener("pointercancel", Gt);
te.addEventListener(
  "wheel",
  (t) => {
    if (a.phase !== "play" || a.hotbarSlots < 2) return;
    (t.preventDefault(),
      selectSlot(
        (a.activeSlot + (t.deltaY > 0 ? 1 : -1) + a.hotbarSlots) %
          a.hotbarSlots,
      ));
  },
  { passive: !1 },
);
p.sell.addEventListener("click", () => rt());
const shopTab = { trade: "werkzeuge", post: "werkzeuge" },
  inPost = () => a.phase === "outpost",
  canShop = () => inPost() || (a.phase === "trade" && xe()),
  DEV_ICON = {
    pistole: "M3 9h12l4 2v3h-6l-1 5H8l1-5H3z",
    rucksack: "M7 9a4 4 0 018 0v11H7z M9 14h4 M15 11c3 0 5 2 5 6",
    industrie: "M3 7h10l8 4v6H3z M3 12h10 M17 11v6",
    schwebe: "M3 15h18 M5 15c0-3 3-5 7-5s7 2 7 5 M8 18l-1 2 M16 18l1 2",
  };
function renderHotbar() {
  (p.hotbar.replaceChildren(),
    p.hotbar.style.setProperty("--n", String(a.hotbarSlots)));
  for (let t = 0; t < 10; t++) {
    const n = DEVICES.find((s) => s.id === a.hotbar[t]),
      o = t >= a.hotbarSlots,
      l = document.createElement("button");
    ((l.type = "button"),
      (l.className =
        "slot" +
        (t === a.activeSlot && !o ? " active" : "") +
        (o ? " locked" : "") +
        (!n && !o ? " empty" : "")),
      (l.dataset.slot = String(t)),
      (l.disabled = o),
      l.setAttribute(
        "aria-label",
        o ? `Slot ${(t + 1) % 10} gesperrt` : n ? n.name : `Slot ${(t + 1) % 10} leer`,
      ),
      (l.innerHTML = `<span class="slot-key">${(t + 1) % 10}</span>${n ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${DEV_ICON[n.id]}"/></svg>` : ""}`),
      p.hotbar.append(l));
  }
}
function selectSlot(t, n = !0) {
  if (t < 0 || t >= a.hotbarSlots) return;
  ((a.activeSlot = t), renderHotbar());
  if (n) {
    const o = activeDevice();
    G(o ? o.name : `Slot ${(t + 1) % 10} · leer`);
  }
  (J(!0), Se());
}
function shopRow(t) {
  const n = document.createElement("div");
  n.className = "shop-row" + (t.done ? " done" : "");
  const o = document.createElement("div");
  o.className = "shop-text";
  const s = document.createElement("p");
  ((s.className = "shop-name"), (s.textContent = t.name));
  const l = document.createElement("p");
  if (((l.className = "shop-note"), (l.textContent = t.note), o.append(s, l), t.pips)) {
    const r = document.createElement("span");
    ((r.className = "pips"),
      (r.innerHTML = t.pips
        .map((c) => `<b class="${c ? "on" : ""}"></b>`)
        .join("")),
      o.append(r));
  }
  const i = document.createElement("button");
  return (
    (i.type = "button"),
    (i.className = "shop-buy"),
    (i.textContent = t.label),
    (i.disabled = !!t.disabled),
    t.disabled || i.addEventListener("click", t.onBuy),
    n.append(o, i),
    n
  );
}
const dec = (t) => String(t).replace(".", ",");
function renderShop(t) {
  const n = t === "post",
    o = n ? p.postTabs : p.tradeTabs,
    s = n ? p.postContent : p.tradeContent,
    l = shopTab[t];
  (o.replaceChildren(), s.replaceChildren());
  for (const [r, c] of TABS) {
    const d = document.createElement("button");
    ((d.type = "button"),
      (d.className = "trade-tab" + (r === l ? " active" : "")),
      (d.dataset.tab = r),
      (d.textContent = c),
      o.append(d));
  }
  const i = document.createElement("div");
  i.className = "shop-list";
  for (const [r, c] of Object.entries(Ze)) {
    if (c.tab !== l) continue;
    const d = Pt(r),
      g = d >= c.costs.length,
      y = g ? 0 : c.costs[d];
    i.append(
      shopRow({
        name: c.name,
        note: c.note,
        pips: c.costs.map((u, m) => m < d),
        label: g ? "Ausgebaut" : `${y} cr`,
        disabled: g || a.coins < y,
        done: g,
        onBuy: () => At(r),
      }),
    );
  }
  if (l === "werkzeuge")
    for (const r of DEVICES.slice(1)) {
      const c = a.hotbar.includes(r.id);
      i.append(
        shopRow({
          name: r.name,
          note: `${r.note} · Breite ×${dec(r.w)} · Länge ×${dec(r.l)}`,
          label: c ? "Im Besitz" : n ? `${r.cost} cr` : "Nur am Posten",
          disabled: c || !n || a.coins < r.cost,
          done: c,
          onBuy: () => buyDevice(r),
        }),
      );
    }
  if (l === "ausruestung") {
    const r = a.hotbarSlots >= 10,
      c = r ? 0 : SLOT_COSTS[a.hotbarSlots - 3];
    (i.append(
      shopRow({
        name: r ? "Hotbar voll ausgebaut" : `Hotbar-Platz ${a.hotbarSlots + 1}`,
        note: `Plätze ${a.hotbarSlots} / 10 · Standard sind 3`,
        label: r ? "Voll" : n ? `${c} cr` : "Nur am Posten",
        disabled: r || !n || a.coins < c,
        done: r,
        onBuy: buySlot,
      }),
    ),
      i.append(
        shopRow({
          name: "Fahrzeuge & Tuning",
          note: "Motor, Turbo und Fahrzeuge gibt es in der Garage",
          label: "Garage",
          disabled: !0,
        }),
      ));
  }
  (i.children.length ||
    (i.textContent = "Hier gibt es gerade nichts zu kaufen."),
    s.append(i));
}
function refreshShops() {
  (a.phase === "trade" && renderShop("trade"),
    a.phase === "outpost" && (renderShop("post"), renderTravel()));
}
function buyDevice(t) {
  if (!inPost()) {
    G("Sauger gibt es nur am Handelsaußenposten");
    return;
  }
  if (a.hotbar.includes(t.id)) return;
  const n = a.hotbar.findIndex((o, s) => s < a.hotbarSlots && !o);
  if (n < 0) {
    G("Kein freier Hotbar-Platz");
    return;
  }
  if (a.coins < t.cost) {
    G("Nicht genug Münzen");
    return;
  }
  ((a.coins -= t.cost),
    (a.hotbar[n] = t.id),
    G(`${t.name} · Slot ${(n + 1) % 10}`),
    renderHotbar(),
    refreshShops(),
    J(!0),
    Se());
}
function buySlot() {
  if (!inPost()) {
    G("Hotbar-Plätze gibt es nur am Handelsaußenposten");
    return;
  }
  if (a.hotbarSlots >= 10) return;
  const t = SLOT_COSTS[a.hotbarSlots - 3];
  if (a.coins < t) {
    G("Nicht genug Münzen");
    return;
  }
  ((a.coins -= t),
    (a.hotbarSlots += 1),
    G(`Hotbar-Platz ${a.hotbarSlots} freigeschaltet`),
    renderHotbar(),
    refreshShops(),
    J(!0),
    Se());
}
function Ot() {
  Ue() && a.phase === "play" && (it(), $("garage"));
}
function zt() {
  xe() && a.phase === "play" && $("trade");
}
let planetSel = 0,
  planetHit = [],
  deconNote = "";
function enterPost(t) {
  const n = posts[t];
  if (!n || a.phase !== "play") return;
  const o = a.radiation > 0.004;
  ((a.outpostIndex = t),
    (a.radiation = 0),
    a.visitedOutposts.includes(t) || a.visitedOutposts.push(t),
    (planetSel = t),
    (deconNote = o
        ? "Dekontaminiert – Strahlungsfilter wieder bei 0 %"
        : "Strahlungsfilter ist sauber"),
    $("outpost"),
    Se());
}
function leavePost() {
  const t = posts[a.outpostIndex];
  (t && ((b.x = t.door.x), (b.y = t.door.y + 420), (b.facing = Math.PI / 2)),
    (a.outpostIndex = -1),
    (a.postCooldown = 1.6),
    $("play"),
    je(!0),
    It(),
    J(!0));
}
function renderOutpost() {
  const t = posts[a.outpostIndex];
  t &&
    ((p.outpostName.textContent = t.name),
    (p.decon.innerHTML = `<span class="decon-dot"></span><div><b>Dekontamination</b><small>${deconNote}</small></div>`),
    renderShop("post"),
    drawPlanet(),
    renderTravel(),
    J(!0));
}
function drawPlanet() {
  const t = p.planetCanvas,
    n = t.getContext("2d");
  if (!n) return;
  const o = t.width,
    s = t.height,
    l = (o - 40) / ie,
    i = 34,
    r = s - 84,
    c = i + r / 2,
    d = n.createLinearGradient(0, 0, 0, s);
  (n.clearRect(0, 0, o, s),
    d.addColorStop(0, "#1b1420"),
    d.addColorStop(1, "#0a0b14"),
    (n.fillStyle = d),
    n.beginPath(),
    n.roundRect(0, 0, o, s, 18),
    n.fill(),
    (n.textAlign = "center"));
  for (let g = 0; g < I.length; g++) {
    const y = I[g],
      u = 20 + g * l;
    ((n.fillStyle = `rgba(${y.dust[0]}, ${y.dust[1]}, ${y.dust[2]}, 0.4)`),
      n.beginPath(),
      n.roundRect(u + 3, i, l - 6, r, 12),
      n.fill(),
      (n.strokeStyle = "rgba(255, 255, 255, 0.2)"),
      (n.lineWidth = 1),
      n.stroke(),
      (n.fillStyle = "rgba(255, 255, 255, 0.78)"),
      (n.font = "600 12px 'Instrument Sans', sans-serif"),
      n.fillText(y.name, u + l / 2, 22));
  }
  ((n.strokeStyle = "rgba(255, 255, 255, 0.08)"),
    n.beginPath(),
    n.moveTo(20, c),
    n.lineTo(o - 20, c),
    n.stroke(),
    (planetHit = []));
  const g = (y) => 20 + ((y - h) / (S * M)) * (o - 40);
  for (const y of posts) {
    const u = g(y.door.x),
      m = a.visitedOutposts.includes(y.id),
      k = a.outpostIndex === y.id,
      L = planetSel === y.id;
    (planetHit.push({ id: y.id, x: u, y: c }),
      k &&
        (n.beginPath(),
        n.arc(u, c, 22, 0, P),
        (n.strokeStyle = "rgba(255, 255, 255, 0.55)"),
        (n.lineWidth = 2),
        n.stroke()),
      L &&
        (n.beginPath(),
        n.arc(u, c, 18, 0, P),
        (n.strokeStyle = "#ffd166"),
        (n.lineWidth = 2.5),
        n.stroke()),
      n.beginPath(),
      n.arc(u, c, 13, 0, P),
      (n.fillStyle = m ? "#5eead4" : "rgba(255, 255, 255, 0.08)"),
      n.fill(),
      n.setLineDash(m ? [] : [4, 3]),
      (n.strokeStyle = m ? "#ffffff" : "rgba(255, 255, 255, 0.5)"),
      (n.lineWidth = 1.6),
      n.stroke(),
      n.setLineDash([]),
      (n.fillStyle = m ? "#0a1a1a" : "rgba(255, 255, 255, 0.7)"),
      (n.font = "700 12px 'Instrument Sans', sans-serif"),
      n.fillText(m ? String(y.id + 1) : "?", u, c + 4));
  }
  const y = posts[a.outpostIndex];
  if (y) {
    const u = g(y.door.x);
    ((n.fillStyle = "#ffd24a"),
      n.beginPath(),
      n.arc(u, c + 34, 5, 0, P),
      n.fill());
  }
  ((n.fillStyle = "rgba(255, 255, 255, 0.6)"),
    (n.font = "500 11px 'Instrument Sans', sans-serif"),
    (n.textAlign = "left"),
    n.fillText("● besucht   ○ unbekannt   ● du", 20, s - 14));
}
function renderTravel() {
  const t = p.travelPanel,
    n = posts[planetSel];
  if ((t.replaceChildren(), !n)) return;
  const o = a.outpostIndex === planetSel,
    s = a.visitedOutposts.includes(planetSel),
    l = document.createElement("p");
  l.className = "travel-title";
  const i = document.createElement("p");
  if (
    ((l.textContent = `${planetSel + 1} · ${s ? n.name : "Unbekannter Außenposten"}`),
    (i.className = "travel-note"),
    t.append(l, i),
    o)
  )
    i.textContent = "Du bist hier.";
  else if (!s)
    i.textContent =
      "Besuche diesen Posten einmal persönlich, um die Schnellreise freizuschalten.";
  else {
    const r = posts[a.outpostIndex];
    i.textContent = r
      ? `Entfernung ca. ${Math.round(Math.hypot(n.x - r.x, n.y - r.y) / 120).toLocaleString("de-DE")} m`
      : "";
    const c = document.createElement("button");
    ((c.type = "button"),
      (c.className = "shop-buy travel-btn"),
      (c.textContent = `Schnellreise · ${TRAVEL_COST} cr`),
      (c.disabled = a.coins < TRAVEL_COST),
      c.addEventListener("click", () => travelTo(planetSel)),
      t.append(c));
  }
}
function travelTo(t) {
  const n = posts[t];
  if (!n || !a.visitedOutposts.includes(t) || t === a.outpostIndex) return;
  if (a.coins < TRAVEL_COST) {
    G("Nicht genug Münzen");
    return;
  }
  ((a.coins -= TRAVEL_COST),
    (b.x = n.door.x),
    (b.y = n.door.y + 420),
    (b.facing = Math.PI / 2),
    (a.outpostIndex = -1),
    (a.postCooldown = 3),
    (lookX = 0),
    (lookY = 0),
    $("play"),
    je(!0),
    It(),
    G(`Schnellreise · ${n.name}`),
    J(!0),
    Se());
}
p.planetCanvas.addEventListener("click", (t) => {
  const n = p.planetCanvas.getBoundingClientRect(),
    o = ((t.clientX - n.left) * p.planetCanvas.width) / n.width,
    s = ((t.clientY - n.top) * p.planetCanvas.height) / n.height;
  let l = null,
    i = 30;
  for (const r of planetHit) {
    const c = Math.hypot(r.x - o, r.y - s);
    c < i && ((i = c), (l = r));
  }
  l && ((planetSel = l.id), drawPlanet(), renderTravel());
});
p.planetCanvas.addEventListener("pointermove", (t) => {
  const n = p.planetCanvas.getBoundingClientRect(),
    o = ((t.clientX - n.left) * p.planetCanvas.width) / n.width,
    s = ((t.clientY - n.top) * p.planetCanvas.height) / n.height;
  p.planetCanvas.style.cursor = planetHit.some((l) => Math.hypot(l.x - o, l.y - s) < 30)
    ? "pointer"
    : "default";
});
p.tradeSell.addEventListener("click", () => {
  rt() && refreshShops();
});
p.outpostClose.addEventListener("click", leavePost);
p.tradeClose.addEventListener("click", () => $("play"));
const joyEl = document.getElementById("joystick"),
  joyKnob = document.getElementById("joystick-knob");
let joyId = null;
function setKnob(t, n) {
  const o = Math.hypot(t, n),
    s = Math.max(26, (joyEl?.clientWidth ?? 120) * 0.3),
    l = o > s ? s / o : 1,
    i = t * l,
    r = n * l;
  (joyKnob && (joyKnob.style.transform = `translate(${i}px, ${r}px)`),
    (Me.x = i / s),
    (Me.y = r / s));
}
function joyFrom(t) {
  const n = joyEl.getBoundingClientRect();
  setKnob(t.clientX - (n.left + n.width / 2), t.clientY - (n.top + n.height / 2));
}
function joyEnd() {
  ((joyId = null), setKnob(0, 0));
}
joyEl &&
  (joyEl.addEventListener("pointerdown", (t) => {
    (t.preventDefault(), (joyId = t.pointerId));
    try {
      joyEl.setPointerCapture(t.pointerId);
    } catch {}
    joyFrom(t);
  }),
  joyEl.addEventListener("pointermove", (t) => {
    t.pointerId === joyId && joyFrom(t);
  }),
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((t) =>
    joyEl.addEventListener(t, (n) => {
      n.pointerId === joyId && joyEnd();
    }),
  ));
function holdButton(t, n, o) {
  const s = document.getElementById(t);
  if (!s) return;
  const l = () => {
    (s.classList.remove("down"), o?.());
  };
  (s.addEventListener("pointerdown", (i) => {
    (i.preventDefault(), s.classList.add("down"));
    try {
      s.setPointerCapture(i.pointerId);
    } catch {}
    n();
  }),
    s.addEventListener("pointerup", l),
    s.addEventListener("pointercancel", l),
    s.addEventListener("lostpointercapture", l));
}
function interact() {
  if (a.phase !== "play") return;
  const t = nearPost();
  if (t >= 0) return enterPost(t);
  if (Ue()) return Ot();
  if (xe()) return zt();
  G("Nichts in Reichweite");
}
function useBoots() {
  if (a.phase === "play") {
    if (a.boostCd > 0) {
      G(`Stiefel laden … ${Math.ceil(a.boostCd)} s`);
      return;
    }
    ((a.boostT = 1.4), (a.boostCd = 5), G("Stiefel-Schub!"));
  }
}
const SOON = {
    handbook: "Feldhandbuch",
    crew: "Crew",
    lamp: "Lampe",
    lightpen: "Lichtstift",
    achievements: "Erfolge",
    chat: "Chat",
    radio: "Funk",
  },
  KEY_ACTIONS = {
    h: "handbook",
    tab: "crew",
    m: "map",
    n: "lamp",
    b: "boots",
    q: "hammer",
    t: "lightpen",
    j: "achievements",
    enter: "chat",
    y: "radio",
  },
  HOWTO =
    "WASD/Ziehen fahren · 1–0 Hotbar · E benutzen · M Karte · Q Bauen · B Stiefel · G Garage · F Fahrzeug · Shift Turbo · Esc Pause";
function softAction(t) {
  if (a.phase === "play")
    t === "map"
      ? $("map")
      : t === "hammer"
        ? $("build")
        : t === "boots"
          ? useBoots()
          : t === "handbook"
            ? G(HOWTO)
            : G(`${SOON[t] ?? t} · bald verfügbar`);
}
(holdButton(
  "touch-suck",
  () => {
    suckHeld = !0;
  },
  () => {
    suckHeld = !1;
  },
),
  holdButton("touch-use", interact),
  holdButton("touch-jump", useBoots),
  document.getElementById("quick-menu")?.addEventListener("click", (t) => {
    const n = t.target.closest("button[data-action]");
    n && softAction(n.dataset.action);
  }),
  p.hotbar.addEventListener("click", (t) => {
    const n = t.target.closest(".slot");
    if (!n || n.disabled) return;
    const o = Number(n.dataset.slot);
    isNaN(o) || selectSlot(o);
  }),
  [
    [p.tradeTabs, "trade"],
    [p.postTabs, "post"],
  ].forEach(([t, n]) =>
    t.addEventListener("click", (o) => {
      const s = o.target.closest(".trade-tab");
      s && ((shopTab[n] = s.dataset.tab || "werkzeuge"), renderShop(n));
    }),
  ));
p.garageClose.addEventListener("click", () => $("play"));
p.mapClose.addEventListener("click", () => $("play"));
p.buildClose.addEventListener("click", () => $("play"));
p.newsOpen.addEventListener("click", () => $("news"));
p.newsClose.addEventListener("click", () => $("intro"));
p.menuHowto.addEventListener("click", () => G(HOWTO));
p.start.addEventListener("click", () => {
  try {
    localStorage.removeItem(qe);
  } catch {}
  (st(), $("play"));
});
function Bn() {
  $("map");
}
function Gn() {
  $("build");
}
function On() {
  const t = p.mapCanvas,
    n = t.getContext("2d");
  if (!n) return;
  const o = t.width,
    s = t.height;
  ((n.fillStyle = "#2a1a12"), n.fillRect(0, 0, o, s));
  const l = o / ie,
    i = s / ot;
  I.forEach((g, y) => {
    const u = (y % ie) * l,
      m = Math.floor(y / ie) * i;
    ((n.fillStyle =
      y === a.region ? "rgba(210,160,90,0.55)" : "rgba(120,80,50,0.45)"),
      n.fillRect(u + 2, m + 2, l - 4, i - 4),
      (n.strokeStyle = "rgba(255,220,160,0.5)"),
      (n.lineWidth = 1),
      n.strokeRect(u + 2, m + 2, l - 4, i - 4),
      (n.fillStyle = "#f4e6c8"),
      (n.font = "bold 12px sans-serif"),
      (n.textAlign = "center"),
      n.fillText(g.name, u + l / 2, m + i / 2 + 4));
  });
  const r = (g, y) => {
      const u = ((g - h) / (S * M)) * o,
        m = ((y - h) / (1.5 * f * O)) * s;
      return [u, m];
    },
    [c, d] = r(b.x, b.y);
  ((n.fillStyle = "#ffd24a"),
    n.beginPath(),
    n.arc(c, d, 5, 0, Math.PI * 2),
    n.fill(),
    (n.strokeStyle = "#000"),
    (n.lineWidth = 1.5),
    n.stroke());
}
const zn = [
  { id: "rohr", name: "Rohr", note: "Leitung zwischen Gebäuden", cost: 120 },
  {
    id: "sammler",
    name: "Sammler",
    note: "Sammelt Staub automatisch",
    cost: 300,
  },
  {
    id: "puffer",
    name: "Puffer",
    note: "Zwischenspeicher für Staub",
    cost: 180,
  },
  { id: "garage", name: "Garage", note: "Fahrzeughalle", cost: 900 },
  {
    id: "rettung",
    name: "Rettungsunterstand",
    note: "Schutz bei Stürmen",
    cost: 600,
  },
  { id: "funk", name: "Funkmast", note: "Reichweite erhöhen", cost: 450 },
  {
    id: "wind",
    name: "Windfilter",
    note: "Filtert Staub aus der Luft",
    cost: 750,
  },
];
function Fn() {
  const t = p.buildList;
  ((t.innerHTML = ""),
    zn.forEach((n) => {
      const o = document.createElement("div");
      ((o.className = "veh-card glass"),
        (o.innerHTML = `<strong>${n.name}</strong><small>${n.note} · ${n.cost} Münzen</small>`),
        t.appendChild(o));
    }));
}
function $(t) {
  a.phase = t;
  const n = t === "play";
  ((p.hud.hidden = t === "intro"),
    (p.intro.hidden = t !== "intro"),
    (p.pause.hidden = t !== "pause"),
    (p.garage.hidden = t !== "garage"),
    (p.map.hidden = t !== "map"),
    (p.build.hidden = t !== "build"),
    (p.news.hidden = t !== "news"),
    (p.trade.hidden = t !== "trade"),
    (p.outpost.hidden = t !== "outpost"),
    document.body.classList.toggle("in-game", t !== "intro"),
    n ||
      ((B.active = !1),
      (suckHeld = !1),
      (lookDrag = !1),
      (lookId = null),
      (joyId = null),
      setKnob(0, 0),
      w.clear()),
    t === "garage" && J(!0),
    t === "map" && On(),
    t === "build" && Fn(),
    t === "trade" && (renderShop("trade"), J(!0)),
    t === "outpost" && renderOutpost());
}
p.resume.addEventListener("click", () => $("play"));
p.restart.addEventListener("click", () => {
  try {
    localStorage.removeItem(qe);
  } catch {}
  (st(), $("play"));
});
window.addEventListener("keydown", (t) => {
  const n = t.key.toLowerCase();
  if (t.ctrlKey || t.metaKey || t.altKey) return;
  if (n === "escape") {
    (t.preventDefault(),
      a.phase === "play"
        ? $("pause")
        : a.phase === "outpost"
          ? leavePost()
          : a.phase === "pause" ||
              a.phase === "garage" ||
              a.phase === "map" ||
              a.phase === "build" ||
              a.phase === "trade"
            ? $("play")
            : a.phase === "news" && $("intro"));
    return;
  }
  if (n === "g" && (a.phase === "play" || a.phase === "garage")) {
    (t.preventDefault(), a.phase === "garage" ? $("play") : Ot());
    return;
  }
  if (a.phase === "play") {
    if (n === "e") {
      (t.preventDefault(), t.repeat || interact());
      return;
    }
    if (n === "f") {
      if ((t.preventDefault(), a.vehicle === "kehrer")) {
        const o = a.owned.find((s) => s !== "kehrer");
        o
          ? ((a.vehicle = o),
            G(`${He.find((s) => s.id === o)?.name ?? o} · fährt vor`))
          : G("Kein Fahrzeug in der Garage");
      } else ((a.vehicle = "kehrer"), G("Zu Fuß"));
      J(!0);
      return;
    }
    if (/^[0-9]$/.test(n)) {
      const o = n === "0" ? 9 : Number(n) - 1;
      (t.preventDefault(),
        o < a.hotbarSlots ? selectSlot(o) : G("Hotbar-Platz noch gesperrt"));
      return;
    }
    if (KEY_ACTIONS[n]) {
      (t.preventDefault(), t.repeat || softAction(KEY_ACTIONS[n]));
      return;
    }
    if (n === "shift") {
      w.add("shift");
      return;
    }
    [
      "w",
      "a",
      "s",
      "d",
      "arrowup",
      "arrowdown",
      "arrowleft",
      "arrowright",
      " ",
    ].includes(n) && (t.preventDefault(), w.add(n === " " ? "space" : n));
  }
});
window.addEventListener("keyup", (t) => {
  const n = t.key.toLowerCase();
  (n === "shift" && w.delete("shift"), w.delete(n === " " ? "space" : n));
});
window.addEventListener("blur", () => {
  (w.clear(), (B.active = !1));
});
window.addEventListener("resize", Nt);
let St = performance.now();
function Ft(t) {
  const n = Math.min(0.05, (t - St) / 1e3);
  ((St = t),
    a.phase === "play" ? $n(n) : (a.time += n * 0.35),
    Rt(),
    requestAnimationFrame(Ft));
}
rn();
Nt();
st();
const Hn = fn();
renderHotbar();
requestAnimationFrame(Ft);
setInterval(() => {
  a.phase === "play" && Se();
}, 8e3);
window.addEventListener("beforeunload", Se);
window.addEventListener("visibilitychange", () => {
  document.visibilityState === "hidden" && Se();
});
Hn && $("play");
