const $ = (s) => document.querySelector(s),
  room = $("#room");
const PEOPLE = [
  ["Tulip", 0, 0, 0],
  ["prexcyyy", 0, 0, 0],
  ["Mina", 0, 0, 0],
  ["Jiwoo", 0, 0, 0],
  ["Hana", 0, 0, 0],
];
const FACES = {
  star: ["★", "linear-gradient(150deg,#2ecf8e,#0b7a5a)"],
  sun: ["☀", "linear-gradient(150deg,#ffb23e,#e0561b)"],
  heart: ["♥", "linear-gradient(150deg,#ff6fa8,#b3144f)"],
  moon: ["🌙", "linear-gradient(150deg,#7aa2ff,#2b3fa8)"],
  bolt: ["⚡", "linear-gradient(150deg,#ffe45e,#d98a00)"],
};

const PICS = Array.from({ length: 45 }, (_, i) => `images2/idol-${i + 1}.jpg`);

window.KPL_SP = window.KPL_SP || { mine: null, pz: -1, dg: -1, nlo: -1, used: false };
const TY = (k) => k.split(":")[0];
let SET = [],
  picQ = [];
const nextSet = () => {
  const s = [];
  while (s.length < Object.keys(FACES).length) {
    if (!picQ.length) picQ = PICS.slice().sort(() => Math.random() - 0.5);
    const u = picQ.shift();
    if (!s.includes(u)) s.push(u);
    else picQ.push(u);
  }
  SET = s;
};
const picOf = (k) => SET[Object.keys(FACES).indexOf(TY(k))];
const SPIMG = {};
["poison", "defier", "silencio", "deadend", "deception", "resurrection"].forEach((k) => {
  const im = new Image();
  im.src = `images2/sp-${k}.jpg`;
  SPIMG[k] = im;
});
const PIMG = {};
PICS.forEach((u) => {
  const im = new Image();
  im.src = u;
  PIMG[u] = im;
});
const spec = {
    on: 0,
    fl: 0,
    yaw: Math.PI,
    pit: -0.3,
    timer: null,
    pend: 0,
    focus: null,
    base: Math.PI,
    base0: Math.PI,
    cRing: 5.15,
    ch: 2.5,
    dragUntil: 0,
  },
  wg = { on: 0, busy: 0, gen: 0, pickRes: null, settle: 0, objs: [] };
let me = null;
let hand = ["star", "star", "sun", "heart", "sun", "star", "heart", "sun"],
  sel = new Set(),
  n = 6,
  turn = 0;

let RWc = 1,
  RHc = 1,
  qLevel = 0;
const MOB = matchMedia("(pointer:coarse)").matches || innerWidth < 700;
let REDUCE = false;
try {
  REDUCE =
    localStorage.getItem("kpl_motion") === "0" ||
    (!localStorage.getItem("kpl_motion") && matchMedia("(prefers-reduced-motion: reduce)").matches);
} catch (_) {}
if (REDUCE) document.body.classList.add("reduce");

window.KPL_LS = {
  get(k, d) {
    try {
      const v = localStorage.getItem(k);
      return v == null ? d : v;
    } catch (_) {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch (_) {}
  },
  del(k) {
    try {
      localStorage.removeItem(k);
    } catch (_) {}
  },
};

window.KPL_SET = (() => {
  const D = {
      music: 35,
      sfx: 100,
      confetti: 1,
      shake: 1,
      vib: 1,
      turn: "both",
      lang: "en",
      hide: 0,
      q: "high",
    },
    K = {
      music: "kpl_vol_m",
      sfx: "kpl_vol_s",
      confetti: "kpl_cf",
      shake: "kpl_shk",
      vib: "kpl_vib",
      turn: "kpl_turn",
      lang: "kpl_lang",
      hide: "kpl_hide",
      q: "kpl_q",
    },
    v = {};
  Object.keys(D).forEach((k) => {
    let x = KPL_LS.get(K[k], null);
    if (x == null) x = D[k];
    else if (typeof D[k] === "number") x = Number(x);
    v[k] = x;
  });
  if (!["off", "sound", "vibe", "both"].includes(v.turn)) v.turn = "both";
  if (v.q !== "low") v.q = "high";
  v.music = Math.max(0, Math.min(100, v.music || 0));
  v.sfx = Math.max(0, Math.min(100, Number.isFinite(v.sfx) ? v.sfx : 100));
  return {
    v,
    set(k, x) {
      v[k] = x;
      KPL_LS.set(K[k], String(x));
    },
    keys: K,
  };
})();

window.KPL_vibRaw = (p) => {
  try {
    if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive))
      navigator.vibrate(p);
  } catch (_) {}
};
window.KPL_vib = (p) => {
  if (KPL_SET.v.vib) KPL_vibRaw(p);
};

let PR = Math.min(devicePixelRatio, 2);
const PRMAX = Math.min(devicePixelRatio, 2);
const PRMIN = Math.min(devicePixelRatio, 1.5);
let prDown = 0;
const renderer = new THREE.WebGLRenderer({
  canvas: $("#gl"),
  antialias: !MOB || KPL_SET.v.q !== "low",
  powerPreference: "high-performance",
});
renderer.setPixelRatio(PR);
renderer.shadowMap.enabled = false;
renderer.shadowMap.type = MOB ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x7d6a76);
scene.fog = new THREE.Fog(0x7d6a76, 24, 60);
const backTex = (() => {
  const t = new THREE.Texture();
  t.anisotropy = MOB ? 2 : 8;
  const im = new Image();
  t.im = im;
  im.onload = () => {
    t.image = im;
    t.needsUpdate = true;
  };
  im.src =
    "images1/inline/663e47a8d57d.jpg";
  if (THREE.sRGBEncoding) t.encoding = THREE.sRGBEncoding;
  return t;
})();

document.head.appendChild(
  Object.assign(document.createElement("style"), {
    textContent: `#theme .tcard:not([style]){background-image:url("${backTex.im.src}")}`,
  }),
);

const roundCard = (w, h, t, flat) => {
  const r = w * 0.1,
    O = [],
    S = 6;
  [
    [w / 2 - r, h / 2 - r, 0],
    [-w / 2 + r, h / 2 - r, 1],
    [-w / 2 + r, -h / 2 + r, 2],
    [w / 2 - r, -h / 2 + r, 3],
  ].forEach(([cx, cy, q]) => {
    for (let i = 0; i <= S; i++) {
      const g = ((q + i / S) * Math.PI) / 2;
      O.push([cx + r * Math.cos(g), cy + r * Math.sin(g)]);
    }
  });
  const P = [],
    N = [],
    U = [],
    G = new THREE.BufferGeometry(),
    n = O.length;
  const v = (x, y, z, nm, u, vv) => {
    P.push(x, y, z);
    N.push(...nm);
    U.push(u, vv);
  };
  const grp = (mi, fn) => {
    const s = P.length / 3;
    fn();
    G.addGroup(s, P.length / 3 - s, mi);
  };
  [
    [1, flat ? 2 : 4],
    [-1, flat ? 3 : 5],
  ].forEach(([d, mi]) =>
    grp(mi, () => {
      const uv = (x, y) =>
          d > 0
            ? [x / w + 0.5, y / h + 0.5]
            : flat
              ? [x / w + 0.5, 0.5 - y / h]
              : [0.5 - x / w, y / h + 0.5],
        pt = (x, y) => v(x, y, (d * t) / 2, [0, 0, d], ...uv(x, y));
      for (let i = 0; i < n; i++) {
        const A = O[i],
          B = O[(i + 1) % n];
        pt(0, 0);
        pt(...(d > 0 ? A : B));
        pt(...(d > 0 ? B : A));
      }
    }),
  );
  grp(0, () => {
    for (let i = 0; i < n; i++) {
      const A = O[i],
        B = O[(i + 1) % n],
        l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1,
        nm = [(B[1] - A[1]) / l, (A[0] - B[0]) / l, 0],
        pt = (p, z) => v(p[0], p[1], z, nm, 0, 0);
      pt(A, t / 2);
      pt(A, -t / 2);
      pt(B, -t / 2);
      pt(A, t / 2);
      pt(B, -t / 2);
      pt(B, t / 2);
    }
  });
  G.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
  G.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3));
  G.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2));
  if (flat) G.rotateX(-Math.PI / 2);
  return G;
};
const FAN_G = roundCard(0.26, 0.37, 0.012);
const mkFanMat = () => {
  const sd = new THREE.MeshStandardMaterial({ color: 0xfff0f6, roughness: 0.6 }),
    bk = new THREE.MeshStandardMaterial({
      map: backTex,
      roughness: 0.45,
      emissive: 0xffffff,
      emissiveMap: backTex,
      emissiveIntensity: 0.22,
    });
  return [sd, sd, sd, sd, bk, bk];
};
const FAN_MATS = mkFanMat();
const camera = new THREE.PerspectiveCamera(50, 1, 0.3, 60),
  CAMP = new THREE.Vector3(0, 2.75, 8);
const M = (c, o = {}) =>
  new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.7 }, o));
const add = (m, x, y, z, p) => {
  m.position.set(x, y, z);
  (p || scene).add(m);
  return m;
};

scene.add(new THREE.AmbientLight(0xffffff, 0.33));
scene.add(new THREE.HemisphereLight(0xffffff, 0x6a5a90, 0.1));
const key = new THREE.DirectionalLight(0xffffff, 0.12);
key.position.set(0, 6, 9);
scene.add(key);
const pl1 = new THREE.PointLight(0xff4fa3, 0.18, 22);
pl1.position.set(-6, 4, -3);
scene.add(pl1);
const pl2 = new THREE.PointLight(0x37e6ff, 0.15, 22);
pl2.position.set(6, 4, -3);
scene.add(pl2);
if (MOB) {
  pl1.visible = false;
  pl2.visible = false;
}
const sp = new THREE.SpotLight(0xffffff, 0.18, 20, 0.85, 0.6);
sp.position.set(0, 7, 1.5);
sp.target.position.set(0, 1, 0);
scene.add(sp, sp.target);
sp.castShadow = false;
sp.shadow.mapSize.set(MOB ? 512 : 1024, MOB ? 512 : 1024);
sp.shadow.bias = -0.0006;
sp.shadow.normalBias = 0.02;

const tileTex = (() => {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const x = c.getContext("2d");
  x.fillStyle = "#ffa6c4";
  x.fillRect(0, 0, 512, 512);
  x.fillStyle = "#ffdde9";
  for (let i = 0; i < 8; i++) x.fillRect(i * 64 + 22, 0, 24, 512);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 2);
  t.anisotropy = MOB ? 4 : 8;
  return t;
})();
add(
  new THREE.Mesh(
    new THREE.PlaneGeometry(15, 15),
    new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.35 }),
  ),
  0,
  0,
  1.1,
).rotation.x = -Math.PI / 2;

const WZ = -6.2;
const wpTex = (() => {
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  const x = c.getContext("2d");
  x.fillStyle = "#ffe0f0";
  x.fillRect(0, 0, 1024, 1024);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3.33, 1.78);
  t.anisotropy = MOB ? 4 : 8;
  return t;
})();
add(
  new THREE.Mesh(
    new THREE.PlaneGeometry(15, 8),
    new THREE.MeshBasicMaterial({ map: wpTex, color: 0xcccccc, fog: false }),
  ),
  0,
  4,
  WZ,
);

const wpSide = wpTex.clone();
wpSide.needsUpdate = true;
wpSide.repeat.set(3.18, 1.78);
[
  [-7.5, Math.PI / 2],
  [7.5, -Math.PI / 2],
].forEach(([x, ry]) => {
  add(
    new THREE.Mesh(
      new THREE.PlaneGeometry(14.3, 8),
      new THREE.MeshBasicMaterial({ map: wpSide, color: 0xcccccc, fog: false }),
    ),
    x,
    4,
    0.95,
  ).rotation.y = ry;
  add(
    new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.42, 14.3),
      new THREE.MeshBasicMaterial({ color: 0x8a4e6e, fog: false }),
    ),
    x * 0.989,
    0.21,
    0.95,
  );
  add(
    new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.07, 14.3),
      new THREE.MeshBasicMaterial({ color: 0xa8a8a8, fog: false }),
    ),
    x * 0.986,
    0.44,
    0.95,
  );
});
const wpFront = wpTex.clone();
wpFront.needsUpdate = true;
wpFront.repeat.set(3.33, 1.78);
add(
  new THREE.Mesh(
    new THREE.PlaneGeometry(15, 8),
    new THREE.MeshBasicMaterial({ map: wpFront, color: 0xcccccc, fog: false }),
  ),
  0,
  4,
  8.1,
).rotation.y = Math.PI;
add(
  new THREE.Mesh(
    new THREE.BoxGeometry(15, 0.42, 0.16),
    new THREE.MeshBasicMaterial({ color: 0x8a4e6e, fog: false }),
  ),
  0,
  0.21,
  8.02,
);
add(
  new THREE.Mesh(
    new THREE.BoxGeometry(15, 0.07, 0.2),
    new THREE.MeshBasicMaterial({ color: 0xa8a8a8, fog: false }),
  ),
  0,
  0.44,
  8.01,
);

(() => {
  const t = new THREE.TextureLoader().load("images3/ceiling.jpg", () => {
    t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping;
    t.repeat.set(2, 2);
    t.needsUpdate = true;
  });
  t.anisotropy = MOB ? 4 : 8;
  add(
    new THREE.Mesh(
      new THREE.PlaneGeometry(15, 14.3),
      new THREE.MeshBasicMaterial({ map: t, color: 0xdcdcdc, fog: false }),
    ),
    0,
    8,
    0.95,
  ).rotation.x = Math.PI / 2;
})();
[
  [0, -6.15, 15, 0.3, 0.16],
  [0, 8.05, 15, 0.3, 0.16],
].forEach(([x, z, w, h, d]) =>
  add(
    new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshBasicMaterial({ color: 0xa8a8a8, fog: false }),
    ),
    x,
    7.85,
    z,
  ),
);
[-7.45, 7.45].forEach((x) =>
  add(
    new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.3, 14.3),
      new THREE.MeshBasicMaterial({ color: 0xa8a8a8, fog: false }),
    ),
    x,
    7.85,
    0.95,
  ),
);

const envTex = (() => {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(0.5, "#f4f4f4");
  g.addColorStop(1, "#dcdcdc");
  x.fillStyle = g;
  x.fillRect(0, 0, 512, 256);
  x.fillStyle = "#fff";
  [
    [60, 40, 110, 50],
    [300, 30, 140, 40],
    [420, 70, 70, 40],
  ].forEach((b) => x.fillRect(b[0], b[1], b[2], b[3]));
  const pm = new THREE.PMREMGenerator(renderer),
    r = pm.fromEquirectangular(new THREE.CanvasTexture(c)).texture;
  pm.dispose();
  return r;
})();
const tabTex = (() => {
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  const x = c.getContext("2d"),
    t = new THREE.CanvasTexture(c);
  t.anisotropy = MOB ? 2 : 8;

  const draw = () => {
    const im = backTex.im;
    x.fillStyle = "#f2b6dd";
    x.fillRect(0, 0, 1024, 1024);
    if (im.complete && im.naturalWidth) {
      const h = 940,
        w = (h * im.naturalWidth) / im.naturalHeight,
        k = document.createElement("canvas");
      k.width = Math.round(w);
      k.height = h;
      const q = k.getContext("2d");
      q.drawImage(im, 0, 0, k.width, h);
      q.globalCompositeOperation = "destination-in";
      [
        [k.width, 0],
        [0, h],
      ].forEach(([gw, gh]) => {
        const g = q.createLinearGradient(0, 0, gw, gh);
        g.addColorStop(0, "rgba(0,0,0,0)");
        g.addColorStop(0.07, "#000");
        g.addColorStop(0.93, "#000");
        g.addColorStop(1, "rgba(0,0,0,0)");
        q.fillStyle = g;
        q.fillRect(0, 0, k.width, h);
      });
      x.drawImage(k, (1024 - k.width) / 2, (1024 - h) / 2);
    }
    t.needsUpdate = true;
  };
  draw();
  backTex.im.addEventListener("load", draw);
  return t;
})();
const LAC = (c, o = {}) =>
  new THREE.MeshPhysicalMaterial(
    Object.assign(
      {
        color: c,
        roughness: 0.3,
        metalness: 0,
        clearcoat: 0.5,
        clearcoatRoughness: 0.3,
        envMap: envTex,
        envMapIntensity: 0.2,
      },
      o,
    ),
  );
const WHITE = LAC(0xd9c97a),
  PINKL = LAC(0xd9c97a),
  TOPM = LAC(0xb8b8b8, {
    map: tabTex,
    emissive: 0xffffff,
    emissiveMap: tabTex,
    emissiveIntensity: 0.14,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -4,
  });
const CHROME = new THREE.MeshStandardMaterial({ color: 0xf2f4f7, metalness: 0.9, roughness: 0.18 });
add(new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.18, 128), PINKL), 0, 1, 0);
add(new THREE.Mesh(new THREE.CircleGeometry(2.4, 96), TOPM), 0, 1.094, 0).rotation.x = -Math.PI / 2;
add(new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.04, 10, 128), WHITE), 0, 1.09, 0).rotation.x =
  Math.PI / 2;
add(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.8, 1.0, 48), WHITE), 0, 0.5, 0);
add(new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.85, 0.05, 48), PINKL), 0, 0.025, 0);
add(new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.03, 8, 48), CHROME), 0, 0.97, 0).rotation.x =
  Math.PI / 2;

const cv = (w, h, f) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  f(c.getContext("2d"), w, h);
  return new THREE.CanvasTexture(c);
};
const ledTex = cv(1024, 32, (x, w, h) => {
  const g = x.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#ff8cc6");
  g.addColorStop(0.5, "#fff2f8");
  g.addColorStop(1, "#ff8cc6");
  x.fillStyle = g;
  x.fillRect(0, 0, w, h);
  for (let i = 0; i < 96; i++) {
    const cx = ((i + 0.5) * w) / 96,
      s = x.createLinearGradient(cx - 6, 0, cx + 6, 0);
    s.addColorStop(0, "rgba(255,255,255,0)");
    s.addColorStop(0.5, "rgba(255,255,255,.16)");
    s.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = s;
    x.fillRect(cx - 6, 0, 12, h);
  }
  for (let u = 0; u < w; u++) {
    x.fillStyle = `rgba(255,110,170,${(0.14 * (1 + Math.cos((u / w) * Math.PI * 6))) / 2})`;
    x.fillRect(u, 0, 1, h);
  }
});
ledTex.wrapS = THREE.RepeatWrapping;
ledTex.anisotropy = MOB ? 2 : 8;
const haloTex = cv(8, 256, (x, w, h) => {
  const g = x.createLinearGradient(0, 0, 0, h);
  [
    [0, 0],
    [0.35, 0.25],
    [0.5, 1],
    [0.65, 0.25],
    [1, 0],
  ].forEach(([p, a]) => g.addColorStop(p, `rgba(255,150,205,${a})`));
  x.fillStyle = g;
  x.fillRect(0, 0, w, h);
});
const radTex = (stops) =>
  cv(256, 256, (x) => {
    const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    stops.forEach(([p, a]) => g.addColorStop(p, `rgba(255,120,185,${a})`));
    x.fillStyle = g;
    x.fillRect(0, 0, 256, 256);
  });
const addM = (t, o) =>
  new THREE.MeshBasicMaterial(
    Object.assign(
      {
        map: t,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
      },
      o,
    ),
  );
const bandM = new THREE.MeshBasicMaterial({ map: ledTex, fog: false });
add(
  new THREE.Mesh(new THREE.CylinderGeometry(2.408, 2.408, 0.06, 128, 1, true), bandM),
  0,
  0.985,
  0,
);
const haloM = addM(haloTex, { side: THREE.DoubleSide, opacity: 0.2 }),
  halo2M = addM(haloTex, { side: THREE.DoubleSide, opacity: 0.07 });
add(
  new THREE.Mesh(new THREE.CylinderGeometry(2.44, 2.44, 0.42, 128, 1, true), haloM),
  0,
  0.985,
  0,
).renderOrder = 2;
add(
  new THREE.Mesh(new THREE.CylinderGeometry(2.52, 2.52, 0.95, 128, 1, true), halo2M),
  0,
  0.985,
  0,
).renderOrder = 3;
{
  const tg = add(
    new THREE.Mesh(
      new THREE.CircleGeometry(2.4, 96),
      addM(
        radTex([
          [0, 0],
          [0.74, 0],
          [1, 0.5],
        ]),
        { opacity: 0.08, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 },
      ),
    ),
    0,
    1.098,
    0,
  );
  tg.rotation.x = -Math.PI / 2;
  tg.renderOrder = 4;
}
const floorM = addM(
  radTex([
    [0, 0.25],
    [0.4, 0.45],
    [0.55, 0.6],
    [0.78, 0.2],
    [1, 0],
  ]),
  { opacity: 0.25 },
);
{
  const fg = add(new THREE.Mesh(new THREE.CircleGeometry(4.6, 96), floorM), 0, 0.03, 0);
  fg.rotation.x = -Math.PI / 2;
  fg.renderOrder = 1;
}
const LPT = [];
for (let i = 0; i < 4; i++) {
  const a = (i / 4) * Math.PI * 2 + 0.4,
    l = new THREE.PointLight(0xff7fc0, 0.15, 7, 2);
  l.position.set(Math.sin(a) * 2.2, 0.75, Math.cos(a) * 2.2);
  l.visible = !MOB;
  scene.add(l);
  LPT.push(l);
}
const LEDS = (t) => {
  ledTex.offset.x = (t * 0.012) % 1;
  const p = 0.93 + 0.07 * Math.sin(t * 1.6);
  bandM.color.setScalar(0.62 * p);
  haloM.opacity = 0.2 * p;
  halo2M.opacity = 0.07 * p;
  floorM.opacity = 0.25 * p;
  LPT.forEach((l) => (l.intensity = 0.15 * p));
};

const rugTex = (() => {
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  const x = c.getContext("2d"),
    R = 512;
  const circ = (r, f) => {
    x.beginPath();
    x.arc(R, R, r, 0, 7);
    x.fillStyle = f;
    x.fill();
  };
  circ(512, "#ff8fc4");
  circ(488, "#ffe3f0");
  circ(440, "#ff6fb5");
  circ(420, "#ffd1e6");
  circ(330, "#b9a4ff");
  circ(312, "#e9deff");
  x.strokeStyle = "#fff";
  x.lineWidth = 6;
  x.setLineDash([4, 18]);
  x.lineCap = "round";
  [470, 376].forEach((r) => {
    x.beginPath();
    x.arc(R, R, r, 0, 7);
    x.stroke();
  });
  x.setLineDash([]);
  const star = (cx, cy, r, f) => {
    x.fillStyle = f;
    x.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5,
        rr = i % 2 ? r * 0.45 : r;
      x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
    }
    x.closePath();
    x.fill();
  };
  const heart = (cx, cy, r, f) => {
    x.fillStyle = f;
    x.beginPath();
    x.moveTo(cx, cy + r);
    x.bezierCurveTo(cx - r * 1.6, cy - r * 0.2, cx - r * 0.7, cy - r * 1.3, cx, cy - r * 0.45);
    x.bezierCurveTo(cx + r * 0.7, cy - r * 1.3, cx + r * 1.6, cy - r * 0.2, cx, cy + r);
    x.fill();
  };
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    (i % 2 ? star : heart)(
      R + Math.cos(a) * 402,
      R + Math.sin(a) * 402,
      i % 2 ? 20 : 15,
      i % 2 ? "#ffd25e" : "#ff4fa3",
    );
  }
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) / 8) * Math.PI * 2;
    star(R + Math.cos(a) * 270, R + Math.sin(a) * 270, 22, "#fff");
  }
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = MOB ? 2 : 8;
  return t;
})();
add(
  new THREE.Mesh(
    new THREE.CircleGeometry(5, 64),
    new THREE.MeshBasicMaterial({
      map: rugTex,
      color: 0x8a8a8a,
      transparent: true,
      fog: false,
      depthWrite: false,
    }),
  ),
  0,
  0.012,
  0,
).rotation.x = -Math.PI / 2;
scene.children[scene.children.length - 1].renderOrder = -2;
add(
  new THREE.Mesh(
    new THREE.RingGeometry(5.05, 5.2, 64),
    new THREE.MeshBasicMaterial({ color: 0x8e2c5a, fog: false }),
  ),
  0,
  0.02,
  0,
).rotation.x = -Math.PI / 2;

add(
  new THREE.Mesh(
    new THREE.BoxGeometry(15, 0.42, 0.16),
    new THREE.MeshBasicMaterial({ color: 0x8a4e6e, fog: false }),
  ),
  0,
  0.21,
  WZ + 0.08,
);
add(
  new THREE.Mesh(
    new THREE.BoxGeometry(15, 0.07, 0.2),
    new THREE.MeshBasicMaterial({ color: 0xa8a8a8, fog: false }),
  ),
  0,
  0.44,
  WZ + 0.09,
);

(() => {
  const L = new THREE.TextureLoader(),
    G = new THREE.PlaneGeometry(1, 1),
    FR = new THREE.MeshBasicMaterial({ color: 0xc4c4c4, fog: false });
  [
    ["7", "C", -4.64, 4.65, 1.39, 1.6, 1],
    ["17", "C", -2.795, 4.65, 1.6, 1.6, 1],
    ["11", "C", -0.994, 4.65, 1.303, 1.3, 0],
    ["26", "C", 1.697, 4.65, 3.378, 1.9, 1],
    ["3", "C", 4.536, 4.65, 1.6, 1.6, 1],
    ["12", "C", -4.279, 2.45, 1.067, 1.6, 1],
    ["6", "C", -2.596, 2.45, 1.6, 1.6, 1],
    ["13", "C", -0.022, 2.45, 2.848, 1.9, 1],
    ["23", "C", 2.552, 2.45, 1.6, 1.6, 1],
    ["9", "C", 4.258, 2.45, 1.11, 1.6, 1],
    ["2", "L", -3.576, 4.65, 1.283, 1.6, 1],
    ["20", "L", -1.784, 4.65, 1.6, 1.6, 1],
    ["22", "L", 0.817, 4.65, 2.901, 1.9, 1],
    ["4", "L", 3.417, 4.65, 1.6, 1.6, 1],
    ["15", "L", -3.394, 2.45, 1.07, 1.6, 1],
    ["24", "L", -1.709, 2.45, 1.6, 1.6, 1],
    ["1", "L", 0.71, 2.45, 2.538, 1.9, 0],
    ["14", "L", 3.129, 2.45, 1.6, 1.6, 1],
    ["8", "R", -3.549, 4.65, 1.203, 1.6, 1],
    ["21", "R", -1.797, 4.65, 1.6, 1.6, 1],
    ["10", "R", 0.777, 4.65, 2.848, 1.9, 1],
    ["5", "R", 3.351, 4.65, 1.6, 1.6, 1],
    ["19", "R", -3.391, 2.45, 1.07, 1.6, 1],
    ["25", "R", -1.706, 2.45, 1.6, 1.6, 1],
    ["18", "R", 0.71, 2.45, 2.533, 1.9, 1],
    ["16", "R", 3.127, 2.45, 1.6, 1.6, 1],
  ].forEach(([n, wall, u, y, w, h, frame]) => {
    const g = new THREE.Group(),
      mat = new THREE.MeshBasicMaterial({
        color: 0xdcdcdc,
        transparent: true,
        fog: false,
        visible: false,
      });
    mat.map = L.load("images3/posters/" + n + ".webp", () => (mat.visible = true));
    mat.map.anisotropy = MOB ? 2 : 8;
    const add1 = (m, sx, sy, z) => {
      const o = new THREE.Mesh(G, m);
      o.scale.set(sx, sy, 1);
      o.position.z = z;
      g.add(o);
    };
    if (frame) add1(FR, w + 0.1, h + 0.1, 0);
    add1(mat, w, h, 0.012);

    if (wall === "C") g.position.set(u, y, WZ + 0.02);
    else {
      const s = wall === "L" ? -1 : 1;
      g.position.set(s * 7.48, y, 0.95 - s * u);
      g.rotation.y = -s * (Math.PI / 2);
    }
    scene.add(g);
  });
})();

const SPK = (() => {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const x = c.getContext("2d");
  x.fillStyle = "#fff";
  x.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 4,
      r = i % 2 ? 5 : 30;
    x.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r);
  }
  x.fill();
  const g = new THREE.BufferGeometry(),
    N = 60,
    p = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    p[i * 3] = (Math.random() - 0.5) * 12;
    p[i * 3 + 1] = 1.6 + Math.random() * 3.8;
    p[i * 3 + 2] = -4.8 + Math.random() * 3;
  }
  g.setAttribute("position", new THREE.BufferAttribute(p, 3));
  const pts = new THREE.Points(
    g,
    new THREE.PointsMaterial({
      size: 0.2,
      map: new THREE.CanvasTexture(c),
      transparent: true,
      color: 0xffe27a,
      depthWrite: false,
      fog: false,
      opacity: 0.9,
    }),
  );
  scene.add(pts);
  return pts;
})();

const pile = new THREE.Group();
pile.position.y = 1.1;
scene.add(pile);

const SPH = new THREE.SphereGeometry(1, 40, 28);
const S = (c, r = 0.95, o = {}) =>
  new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r }, o));
function el(p, mat, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0, geo = SPH) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.scale.set(sx, sy, sz);
  m.rotation.set(rx, ry, rz);
  p.add(m);
  return m;
}

const SPR_CFG = { H: 2.6, Y: 0.2, Z: 0.1, FAN_Y: 1.0, FAN_Z: 1.0, TINT: 0xf4f0f4 };
const SEAT_Y = 0.46;
const SEAT_R = 3.62;
const SPR_TEX = {},
  SPR_GEO = (() => {
    const g = new THREE.PlaneGeometry(1, 1);
    g.translate(0, 0.5, 0);
    return g;
  })();
function sprTex(kind) {
  if (SPR_TEX[kind]) return SPR_TEX[kind];
  const t = new THREE.Texture(),
    im = new Image(),
    at = (window.KPL_ATLAS || {})[kind];
  t.anisotropy = MOB ? 2 : 8;
  t.userData = { cbs: [] };
  im.onload = () => {
    t.image = im;

    const n = (at && at.n) || 1;
    if (n > 1) {
      t.repeat.set(1 / n, 1);
      t.offset.set(0, 0);
    }
    t.userData.n = n;

    t.userData.ar = (at && at.ar) || im.naturalWidth / n / im.naturalHeight;
    t.needsUpdate = true;
    t.userData.cbs.forEach((f) => f(t.userData.ar));
  };
  im.src = window.KPL_SPR[kind];
  return (SPR_TEX[kind] = t);
}
if (window.KPL_SPR) Object.keys(window.KPL_SPR).forEach(sprTex);
const _sq = new THREE.Quaternion(),
  _sv = new THREE.Vector3(),
  _sp = new THREE.Vector3(),
  angN = (a) => Math.atan2(Math.sin(a), Math.cos(a));
function mkCat(kind) {
  const sprKey = window.KPL_SPR && window.KPL_SPR[kind] ? kind : "mint";
  const g = new THREE.Group(),
    bb = new THREE.Group(),
    bg = new THREE.Group(),
    hg = new THREE.Group();
  g.add(bb);
  bb.add(bg);
  const tex = sprTex(sprKey),
    mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      alphaTest: 0.06,
      color: SPR_CFG.TINT,
    }),
    spr = new THREE.Mesh(SPR_GEO, mat);

  const fitS = (ar) => ar && spr.scale.set(SPR_CFG.H * ar, SPR_CFG.H, 1);
  spr.scale.set(SPR_CFG.H, SPR_CFG.H, 1);
  fitS(tex.userData && tex.userData.ar);
  if (tex.userData && !tex.userData.ar) tex.userData.cbs.push(fitS);
  spr.position.set(0, SPR_CFG.Y, SPR_CFG.Z);
  spr.userData.ng = 1;
  bg.add(spr);
  hg.position.set(0, 1.75, 0);
  g.add(hg);
  const fan = new THREE.Group();
  fan.position.set(0, SPR_CFG.FAN_Y, SPR_CFG.FAN_Z);
  fan.rotation.x = -0.5;
  g.add(fan);
  for (let k = 0; k < 8; k++) {
    const i = k - 3.5,
      h = new THREE.Group();
    h.rotation.z = -i * 0.13;
    fan.add(h);
    add(new THREE.Mesh(FAN_G, FAN_MATS), 0, 0.18, i * 0.004, h);
  }
  const U = g.userData;
  U.hg = hg;
  U.fan = fan;
  U.body = bg;
  U.spr = spr;
  U.yaw = 0;
  U.tagY = SPR_CFG.Y + SPR_CFG.H * 0.96 - 1.75 + 0.12;
  U.upd = (c, dt, t) => {
    c.grp.getWorldQuaternion(_sq);
    _sv.set(0, 0, 1).applyQuaternion(_sq);
    c.grp.getWorldPosition(_sp);
    const want = angN(
      Math.atan2(camera.position.x - _sp.x, camera.position.z - _sp.z) -
        Math.atan2(_sv.x, _sv.z) -
        c.cat.rotation.y,
    );

    const away = Math.abs(want);
    if (U.back == null) U.back = away > 1.55;
    else if (U.back ? away < 1.4 : away > 1.7) U.back = !U.back;
    if (c.win) U.back = false;
    const mp = spr.material.map;
    if (mp && tex.userData.n > 1) mp.offset.x = U.back ? 1 / tex.userData.n : 0;

    const face = c.win ? 1 : 0.12;
    U.yaw += angN(angN(want * face) - U.yaw) * Math.min(1, dt * 12);
    bb.rotation.y = U.yaw;

    const cs = Math.abs(Math.cos(angN(want - U.yaw))),
      wx = cs < 0.8 ? Math.min(1.55, 0.8 / Math.max(cs, 0.05)) : 1;
    bb.scale.x += (wx - bb.scale.x) * Math.min(1, dt * 10);
    spr.rotation.z = c.dead ? 0 : hg.rotation.z + Math.sin(t * 1.3 + c.ph) * 0.012;
  };
  return g;
}
const CH = ["mint", "lime", "lilac", "rose", "violet", "coral"];

const BOMB_SCALE = 0.7,
  BK = 0.000575 * BOMB_SCALE;
const dgCv = document.createElement("canvas");
dgCv.width = 1160;
dgCv.height = 300;
(() => {
  const x = dgCv.getContext("2d");
  x.font = '600 320px ui-monospace,Menlo,Consolas,"DejaVu Sans Mono",monospace';
  x.textAlign = "center";
  x.fillStyle = "rgba(255,77,109,.12)";
  x.fillText("88:88:88", 580, 260, 1160);
  x.fillStyle = "#FF4D6D";
  x.fillText("00:00:05", 580, 260, 1160);
})();
const dgTex = new THREE.CanvasTexture(dgCv);
function drawDg(v) {
  const x = dgCv.getContext("2d");
  x.clearRect(0, 0, 1160, 300);
  x.font = '600 320px ui-monospace,Menlo,Consolas,"DejaVu Sans Mono",monospace';
  x.textAlign = "center";
  x.fillStyle = "rgba(255,77,109,.12)";
  x.fillText("88:88:88", 580, 260, 1160);
  if (v !== null) {
    x.fillStyle = "#FF4D6D";
    x.shadowColor = "#ff4d6d";
    x.shadowBlur = 24;
    x.fillText("00:00:" + String(v).padStart(2, "0"), 580, 260, 1160);
    x.shadowBlur = 0;
  }
  dgTex.needsUpdate = true;
}
const bombTpl = (() => {
  const B = new THREE.Group(),
    PH = (c, o = {}) => new THREE.MeshPhongMaterial(Object.assign({ color: c, shininess: 70 }, o));
  const pos = (m, x, y, z) => {
      m.position.set(x - 985, 988 - y, z);
      B.add(m);
      return m;
    },
    ng = (m) => {
      m.userData.ng = 1;
      return m;
    };
  const G1 = [0xffb3d6, 0xff2a92, 0xb80b5e],
    G2 = [0xfff4fa, 0xffb3d1, 0xff6fae];
  function tube(w, r, rx) {
    const p = [],
      N = 10;
    for (let i = 0; i <= N; i++) {
      const f = ((i / N) * Math.PI) / 2;
      p.push(new THREE.Vector2(r * Math.sin(f), -w / 2 + rx - rx * Math.cos(f)));
    }
    for (let i = 0; i <= N; i++) {
      const f = Math.PI / 2 - ((i / N) * Math.PI) / 2;
      p.push(new THREE.Vector2(r * Math.sin(f), w / 2 - rx + rx * Math.cos(f)));
    }
    const g = new THREE.LatheGeometry(p, 32);
    g.rotateZ(-Math.PI / 2);
    return g;
  }

  [
    [262, 218, 1740, 368, 60, G1, 0.74],
    [185, 342, 1790, 552, 70, G2, 0.8],
    [185, 545, 1790, 755, 70, G1, 0.74],
    [222, 748, 1750, 872, 60, G2, 0.8],
  ].forEach(([x0, y0, x1, y1, rx, st, op]) => {
    const w = x1 - x0,
      h = y1 - y0,
      r = h / 2,
      g = tube(w, r, rx),
      p = g.attributes.position,
      c = [];
    for (let k = 0; k < p.count; k++) {
      const t = (r - p.getY(k)) / h,
        u = t < 0.5 ? t * 2 : t * 2 - 1,
        a = new THREE.Color(st[t < 0.5 ? 0 : 1]).lerp(new THREE.Color(st[t < 0.5 ? 1 : 2]), u);
      c.push(a.r, a.g, a.b);
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
    ng(
      pos(
        new THREE.Mesh(
          g,
          PH(0xffffff, {
            vertexColors: true,
            transparent: true,
            opacity: op,
            depthWrite: false,
            emissive: 0x6a1040,
            specular: 0xffffff,
            shininess: 90,
          }),
        ),
        (x0 + x1) / 2,
        (y0 + y1) / 2,
        0,
      ),
    );
    const sy = y0 + 27,
      dy = (y0 + y1) / 2 - sy;
    ng(
      pos(
        new THREE.Mesh(
          tube(w - 137, 9, 9),
          new THREE.MeshBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.5,
            depthWrite: false,
          }),
        ),
        (x0 + x1) / 2,
        sy,
        Math.sqrt(r * r - dy * dy) + 2,
      ),
    );
  });
  const rr = (w, h, r) => {
    const s = new THREE.Shape(),
      a = w / 2,
      b = h / 2;
    s.moveTo(-a + r, -b);
    s.lineTo(a - r, -b);
    s.quadraticCurveTo(a, -b, a, -b + r);
    s.lineTo(a, b - r);
    s.quadraticCurveTo(a, b, a - r, b);
    s.lineTo(-a + r, b);
    s.quadraticCurveTo(-a, b, -a, b - r);
    s.lineTo(-a, -b + r);
    s.quadraticCurveTo(-a, -b, -a + r, -b);
    return s;
  };
  const slab = (s, d) => {
    const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 5 });
    g.translate(0, 0, -d / 2);
    return g;
  };

  [
    [452, 218, 610, 872, 14],
    [1365, 218, 1521, 872, 14],
    [920, 735, 1050, 872, 12],
  ].forEach(([x0, y0, x1, y1, r]) => {
    const g = slab(rr(x1 - x0, y1 - y0, r), 232),
      m = ng(
        pos(
          new THREE.Mesh(
            g,
            PH(0x781450, {
              transparent: true,
              opacity: 0.6,
              depthWrite: false,
              emissive: 0x2a0620,
            }),
          ),
          (x0 + x1) / 2,
          (y0 + y1) / 2,
          0,
        ),
      );
    m.add(
      new THREE.LineSegments(
        new THREE.EdgesGeometry(g),
        new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 }),
      ),
    );
  });

  const T = new THREE.Group();
  T.position.set(1, 388, 0);
  T.scale.setScalar(1.45);
  B.add(T);
  const posT = (m, x, y, z) => {
    m.position.set(x - 986, 548 - y, z);
    T.add(m);
    return m;
  };
  const fr = rr(708, 372, 58);
  fr.holes.push(rr(672, 336, 42));
  posT(
    new THREE.Mesh(
      slab(fr, 128),
      PH(0xffffff, { emissive: 0x8a7080, transparent: true, opacity: 0.92 }),
    ),
    986,
    548,
    104,
  );
  posT(
    new THREE.Mesh(slab(rr(690, 354, 50), 120), PH(0x1e0a1e, { transparent: true, opacity: 0.9 })),
    986,
    548,
    100,
  );
  posT(
    new THREE.Mesh(
      new THREE.PlaneGeometry(600, 160),
      new THREE.MeshBasicMaterial({ map: dgTex, transparent: true, depthWrite: false }),
    ),
    985,
    555,
    172,
  );

  const CR = S(0xfff6e6, 0.8),
    LN = S(0x5a3e36, 1, { side: THREE.BackSide }),
    PK = S(0xf2c4c8, 0.8),
    DK = S(0x5a3e36, 0.4),
    V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const E = (m, x, y, z, sx, sy, sz, rz = 0) => el(B, m, x - 985, 988 - y, z, sx, sy, sz, 0, 0, rz);
  const blob = (x, y, z, sx, sy, sz, rz = 0) => {
    E(LN, x, y, z, sx + 8, sy + 8, sz + 8, rz);
    return E(CR, x, y, z, sx, sy, sz, rz);
  };
  [
    [905, 0.175],
    [1065, -0.175],
  ].forEach(([x, rz]) => {
    blob(x, 108, 35, 52, 100, 32, rz);
    E(PK, x, 118, 52, 24, 66, 14, rz);
  });
  blob(985, 272, 55, 190, 105, 105);
  const surf = (x, y) => {
    const dx = (x - 985) / 190,
      dy = (y - 272) / 105,
      z = 105 * Math.sqrt(Math.max(0, 1 - dx * dx - dy * dy));
    return { z: 55 + z, n: V3(dx / 190, -dy / 105, z / 11025).normalize() };
  };
  const face = (m, x, y, sx, sy, sz, off) => {
    const s = surf(x, y),
      e = E(m, x, y, s.z, sx, sy, sz);
    e.position.addScaledVector(s.n, off);
    e.quaternion.setFromUnitVectors(V3(0, 0, 1), s.n);
  };
  face(S(0xf7c9cf), 880, 318, 28, 16, 6, -2);
  face(S(0xf7c9cf), 1090, 318, 28, 16, 6, -2);
  face(DK, 925, 282, 15, 15, 9, 0);
  face(DK, 1045, 282, 15, 15, 9, 0);
  face(S(0xe79aa5), 985, 300, 10, 7, 5, 0);
  const mp = [];
  [
    [963, 974, 985],
    [985, 996, 1007],
  ].forEach(([a, b, c], j) => {
    for (let i = j; i <= 8; i++) {
      const t = i / 8,
        u = 1 - t,
        x = u * u * a + 2 * u * t * b + t * t * c,
        y = u * u * 316 + 2 * u * t * 334 + t * t * 316;
      mp.push(V3(x - 985, 988 - y, surf(x, y).z + 3));
    }
  });
  B.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(mp), 40, 3.5, 6), DK));
  [835, 1135].forEach((x) => blob(x, 358, 128, 72, 48, 46));
  [
    [815, 346, 362],
    [840, 342, 360],
    [1110, 342, 360],
    [1135, 346, 362],
  ].forEach(([x, a, b], i) => {
    const px = i < 2 ? 835 : 1135,
      z = (y) =>
        129 + 46 * Math.sqrt(Math.max(0, 1 - ((x - px) / 72) ** 2 - ((y - 358) / 48) ** 2));
    B.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(
          new THREE.LineCurve3(V3(x - 985, 988 - a, z(a)), V3(x - 985, 988 - b, z(b))),
          2,
          2.5,
          5,
        ),
        DK,
      ),
    );
  });

  [
    [
      "M655 372 C 560 320, 500 290, 430 290 C 340 292, 330 470, 250 505 C 170 530, 100 490, 120 460 C 135 440, 190 428, 200 430",
      0xe0106f,
    ],
    [
      "M640 705 C 540 720, 480 800, 380 835 C 290 860, 240 760, 200 640 C 175 590, 120 570, 115 620 C 112 665, 160 685, 195 690",
      0xffffff,
    ],
    [
      "M1325 380 C 1450 330, 1550 270, 1670 215 C 1760 200, 1800 290, 1770 305 C 1760 310, 1745 308, 1740 302",
      0xffb3d1,
    ],
    [
      "M1325 720 C 1330 800, 1340 820, 1370 810 C 1440 770, 1470 735, 1550 735 C 1640 735, 1740 735, 1790 760 C 1820 790, 1790 840, 1740 840",
      0xff5ca8,
    ],
    [
      "M985 740 C 985 830, 1060 900, 1000 970 C 950 1030, 870 1000, 880 945 C 886 912, 870 890, 850 868",
      0xb79cff,
    ],
  ].forEach(([d, col], wi) => {
    const n = d.match(/-?\d+\.?\d*/g).map(Number),
      pts = [],
      P = [n[0], n[1]];
    for (let s = 0; s < (n.length - 2) / 6; s++) {
      const [x1, y1, x2, y2, x3, y3] = n.slice(2 + s * 6, 8 + s * 6);
      for (let i = s ? 1 : 0; i <= 14; i++) {
        const t = i / 14,
          u = 1 - t;
        pts.push([
          u * u * u * P[0] + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3,
          u * u * u * P[1] + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3,
        ]);
      }
      P[0] = x3;
      P[1] = y3;
    }
    const v = pts.map(([x, y], i) =>
        V3(
          x - 985,
          Math.max(988 - y, 8),
          132 + wi * 2 + 26 * Math.sin((Math.PI * i) / (pts.length - 1)),
        ),
      ),
      cv = new THREE.CatmullRomCurve3(v);
    const W = (m) => {
      m.userData.wire = wi;
      B.add(m);
      return m;
    };
    {
      const px = new THREE.Mesh(
          new THREE.TubeGeometry(cv, v.length * 2, 42, 5),
          new THREE.MeshBasicMaterial({ visible: false }),
        ),
        mq = cv.getPoint(0.5);
      px.userData.proxy = 1;
      px.userData.mid = [mq.x, mq.y, mq.z];
      px.userData.pts = Array.from({ length: 41 }, (_, i) => {
        const q = cv.getPoint(i / 40);
        return [q.x, q.y, q.z];
      });
      W(px);
    }
    {
      const m = new THREE.Mesh(
        new THREE.TubeGeometry(cv, v.length * 3, 6.5, 8),
        PH(col, { emissive: col, emissiveIntensity: 0.25 }),
      );
      m.userData.part = "core";
      W(m);
    }
    {
      const m = new THREE.Mesh(
        new THREE.TubeGeometry(cv, v.length * 3, 12, 8),
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.28,
          depthWrite: false,
        }),
      );
      m.userData.part = "glow";
      W(m);
    }
    [
      [20, 12, 0xf4e9f2],
      [9, 15, 0xb80b5e],
    ].forEach(([r, h, c]) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 20), PH(c));
      m.rotation.x = Math.PI / 2;
      m.position.copy(v[v.length - 1]);
      W(m);
    });
  });

  {
    let ro = 10;
    B.traverse((o) => {
      const m = o.material;
      if (!m || o === B) return;
      if (m.transparent) {
        o.renderOrder = ro++;
        if (!o.isLineSegments) {
          m.polygonOffset = true;
          m.polygonOffsetFactor = -1;
          m.polygonOffsetUnits = -(ro - 9) * 2;
        }
      }
    });
  }
  return B;
})();
function mkBomb() {
  const g = new THREE.Group();
  const b = bombTpl.clone();
  b.scale.setScalar(BK);
  g.add(b);
  g.userData.b = b;
  return g;
}

const HOLO = {
  mint: { main: 0x8fe8df, soft: 0xd9fffa, deep: 0x2f9f98, spark: 0xf0fffd },
  lime: { main: 0xc9e08f, soft: 0xf4ffca, deep: 0x7e9b3a, spark: 0xfbffe8 },
  lilac: { main: 0xc7a3dd, soft: 0xf1ddff, deep: 0x7d55a5, spark: 0xfbf2ff },
  rose: { main: 0xfa9eb3, soft: 0xffdbe5, deep: 0xd8547f, spark: 0xfff0f4 },
  violet: { main: 0x8f74b8, soft: 0xdcc9f0, deep: 0x4e3674, spark: 0xf0e6ff },
  coral: { main: 0xf29d75, soft: 0xffd8c5, deep: 0xc75c36, spark: 0xfff2ea },
};
const HEART_SHAPE = (() => {
  const s = new THREE.Shape();
  s.moveTo(0, -1.12);
  s.bezierCurveTo(-0.28, -0.82, -1.12, -0.22, -1.12, 0.38);
  s.bezierCurveTo(-1.12, 0.98, -0.44, 1.06, 0, 0.56);
  s.bezierCurveTo(0.44, 1.06, 1.12, 0.98, 1.12, 0.38);
  s.bezierCurveTo(1.12, -0.22, 0.28, -0.82, 0, -1.12);
  return s;
})();
let HOLO_TEX = 0;
function holoTex() {
  if (HOLO_TEX) return HOLO_TEX;
  const glow = cv(128, 128, (x) => {
    const g = x.createRadialGradient(64, 64, 3, 64, 64, 62);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.3, "rgba(255,255,255,.55)");
    g.addColorStop(0.7, "rgba(255,255,255,.15)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
  });
  const spark = cv(64, 64, (x) => {
    x.translate(32, 32);
    const g = x.createRadialGradient(0, 0, 0, 0, 0, 30);
    g.addColorStop(0, "rgba(255,255,255,.55)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = g;
    x.fillRect(-32, -32, 64, 64);
    x.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 - Math.PI / 2,
        r = i % 2 ? 4 : 27;
      x.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    x.closePath();
    x.fillStyle = "rgba(255,255,255,.95)";
    x.fill();
    x.beginPath();
    x.arc(0, 0, 8, 0, 6.284);
    x.fillStyle = "#fff";
    x.fill();
  });
  const beam = cv(8, 128, (x) => {
    const g = x.createLinearGradient(0, 128, 0, 0);
    g.addColorStop(0, "rgba(255,255,255,.85)");
    g.addColorStop(0.35, "rgba(255,255,255,.32)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 8, 128);
  });
  glow.anisotropy = spark.anisotropy = MOB ? 2 : 4;
  return (HOLO_TEX = { glow, spark, beam });
}
function mkSeat(kind) {
  const P = HOLO[kind] || HOLO.mint,
    T = holoTex(),
    g = new THREE.Group(),
    ownG = [],
    ownM = [],
    mk = (geo, mat) => {
      const m = new THREE.Mesh(geo, mat);
      m.userData.ng = 1;
      ownG.push(geo);
      ownM.push(mat);
      g.add(m);
      return m;
    };

  const geo = new THREE.ExtrudeGeometry(HEART_SHAPE, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.06,
    bevelSegments: 2,
    curveSegments: 18,
  });
  geo.rotateX(Math.PI / 2);
  geo.scale(0.62, 0.62, 0.62);
  const bodyMat = new THREE.MeshStandardMaterial({
    color: P.deep,
    emissive: P.main,
    emissiveIntensity: 0.5,
    roughness: 0.55,
    metalness: 0.05,
  });
  const body = mk(geo, bodyMat);
  body.position.y = 0.235;

  const topGeo = new THREE.ShapeGeometry(HEART_SHAPE, 18);
  topGeo.rotateX(Math.PI / 2);
  topGeo.scale(0.6, 0.6, 0.6);
  const topMat = new THREE.MeshBasicMaterial({
    color: P.soft,
    transparent: true,
    opacity: 0.26,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const top = mk(topGeo, topMat);
  top.position.y = 0.244;

  const pts = HEART_SHAPE.getPoints(64).map((p) => new THREE.Vector3(p.x * 0.62, 0, p.y * 0.62));
  const rimMat = new THREE.MeshBasicMaterial({
    color: P.soft,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const rim = mk(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 120, 0.022, 6, true),
    rimMat,
  );
  rim.position.y = 0.25;

  const glowMat = new THREE.MeshBasicMaterial({
    map: T.glow,
    color: P.main,
    transparent: true,
    opacity: 0.28,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const glow = mk(new THREE.PlaneGeometry(2.1, 2.1), glowMat);
  glow.rotation.x = -Math.PI / 2;
  glow.position.y = 0.03;
  const ringMat = new THREE.MeshBasicMaterial({
    color: P.soft,
    transparent: true,
    opacity: 0.45,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const ring = mk(new THREE.TorusGeometry(0.78, 0.012, 6, 48), ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.05;

  const beamMat = new THREE.MeshBasicMaterial({
    map: T.beam,
    color: P.soft,
    transparent: true,
    opacity: 0.3,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const beam = mk(new THREE.CylinderGeometry(0.52, 0.3, 1.45, 20, 1, true), beamMat);
  beam.position.y = 0.85;

  const shadowMat = new THREE.MeshBasicMaterial({
    map: T.glow,
    color: 0x241c2c,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
  });
  const shadow = mk(new THREE.PlaneGeometry(1.15, 0.62), shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.252;
  shadow.renderOrder = 2;

  const NS = MOB ? 5 : 7,
    spGeo = new THREE.BufferGeometry(),
    spPos = new Float32Array(NS * 3),
    sparkDat = [];
  for (let i = 0; i < NS; i++) {
    sparkDat.push({
      a: (i / NS) * 6.284,
      r: 0.55 + (i % 3) * 0.12,
      y: 0.3 + (i % 4) * 0.15,
      w: 0.7 + (i % 3) * 0.4,
      ph: i * 1.7,
    });
    spPos[i * 3 + 1] = 0.35 + (i % 4) * 0.15;
  }
  spGeo.setAttribute("position", new THREE.BufferAttribute(spPos, 3));
  const sparkMat = new THREE.PointsMaterial({
    map: T.spark,
    color: P.spark,
    size: MOB ? 0.16 : 0.2,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    opacity: 0.85,
    sizeAttenuation: true,
  });
  const sparks = new THREE.Points(spGeo, sparkMat);
  sparks.frustumCulled = false;
  ownG.push(spGeo);
  ownM.push(sparkMat);
  g.add(sparks);

  const cracks = [];
  const crk = (arr) => {
    const c = new THREE.CatmullRomCurve3(arr.map((p) => new THREE.Vector3(p[0], 0.258, p[1])));
    const m = mk(
      new THREE.TubeGeometry(c, 24, 0.014, 5, false),
      new THREE.MeshBasicMaterial({
        color: 0x14111a,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
    );
    m.visible = false;
    cracks.push(m);
  };
  crk([
    [-0.28, 0.12],
    [0.02, 0.0],
    [-0.08, -0.26],
    [0.16, -0.48],
  ]);
  crk([
    [0.34, 0.18],
    [0.14, 0.24],
    [0.28, 0.44],
  ]);
  crk([
    [-0.44, -0.36],
    [-0.2, -0.42],
    [-0.34, -0.6],
  ]);
  g.userData = {
    P,
    bodyMat,
    topMat,
    rimMat,
    glowMat,
    ringMat,
    beamMat,
    beam,
    shadowMat,
    sparks,
    sparkMat,
    sparkDat,
    ring,
    cracks,
    dead: 0,
    ownG,
    ownM,
  };
  return g;
}

function greyMapFor(spr) {
  const map = spr.material.map;
  if (!map || !map.image || !map.image.width) return null;
  if (!map.userData) map.userData = {};
  if (map.userData.grey) return map.userData.grey;
  try {
    const c = document.createElement("canvas");
    c.width = map.image.width;
    c.height = map.image.height;
    const x = c.getContext("2d");
    x.drawImage(map.image, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height);
    for (let i = 0; i < d.data.length; i += 4) {
      const v = d.data[i] * 0.3 + d.data[i + 1] * 0.59 + d.data[i + 2] * 0.11;
      d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
    }
    x.putImageData(d, 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = map.anisotropy;
    t.repeat.copy(map.repeat);
    t.offset.copy(map.offset);
    return (map.userData.grey = t);
  } catch (e) {
    return null;
  }
}
function seatDead(c) {
  const s = c.ch && c.ch.userData;
  if (!s || s.dead) return;
  const sp0 = c.cat.userData.spr;
  s.orig = {
    body: s.bodyMat.color.getHex(),
    emi: s.bodyMat.emissive.getHex(),
    rim: s.rimMat.color.getHex(),
    glow: s.glowMat.color.getHex(),
    ring: s.ringMat.color.getHex(),
    sp: sp0
      ? { map: sp0.material.map, col: sp0.material.color.getHex(), op: sp0.material.opacity }
      : null,
  };
  s.dead = 1;
  s.bodyMat.color.setHex(0x3b3740);
  s.bodyMat.emissive.setHex(0x4b4652);
  s.bodyMat.emissiveIntensity = 0.12;
  s.topMat.opacity = 0.04;
  s.rimMat.color.setHex(0x8b8794);
  s.rimMat.opacity = 0.22;
  s.glowMat.color.setHex(0x4a4652);
  s.glowMat.opacity = 0.05;
  s.ringMat.color.setHex(0x8b8794);
  s.ringMat.opacity = 0.08;
  s.beam.visible = false;
  s.sparks.visible = false;
  s.cracks.forEach((cr) => {
    cr.visible = true;
    cr.material.opacity = 0.9;
  });
  const sp = c.cat.userData.spr;
  if (sp) {
    const gm = greyMapFor(sp);
    if (gm) sp.material.map = gm;
    sp.material.color.setHex(0xd6d3dc);
    sp.material.opacity = 0.72;
    sp.material.needsUpdate = true;
  }
}

function seatRevive(c) {
  const s = c.ch && c.ch.userData;
  if (s && s.dead && s.orig) {
    const o = s.orig;
    s.dead = 0;
    s.bodyMat.color.setHex(o.body);
    s.bodyMat.emissive.setHex(o.emi);
    s.rimMat.color.setHex(o.rim);
    s.glowMat.color.setHex(o.glow);
    s.ringMat.color.setHex(o.ring);
    s.beam.visible = true;
    s.sparks.visible = true;
    s.cracks.forEach((cr) => (cr.visible = false));
  }
  const sp = c.cat.userData.spr;
  if (sp && s && s.orig && s.orig.sp) {
    sp.material.map = s.orig.sp.map;
    sp.material.color.setHex(s.orig.sp.col);
    sp.material.opacity = s.orig.sp.op;
    sp.material.needsUpdate = true;
  }
  if (c.burnOrig) c.burnOrig.forEach((hex, mat) => mat.color.setHex(hex));
  c.burnOrig = null;
  c.d = null;
  c.dead = 0;
  try {
    c.cat.userData.fan.visible = true;
  } catch (_) {}
  if (c.bm) c.bm.visible = true;
  if (!c.isMe && c.grp) c.grp.visible = true;
  if (c.el) {
    c.el.style.display = "";
    c.el.classList.remove("dead");
  }
}
function seatUpd(c, dt, t, isTurn) {
  const s = c.ch && c.ch.userData;
  if (!s || !s.P || s.dead || c.dead) return;
  const pu = 0.5 + 0.5 * Math.sin(t * (isTurn ? 3.4 : 1.8) + c.ph);
  const win = c.win ? 1 : 0;
  s.bodyMat.emissiveIntensity = 0.42 + pu * 0.18 + (isTurn ? 0.38 : 0) + win * 0.3;
  s.topMat.opacity = 0.2 + pu * 0.1 + (isTurn ? 0.14 : 0) + win * 0.12;
  s.rimMat.opacity = 0.55 + pu * 0.3 + (isTurn ? 0.28 : 0) + win * 0.2;
  s.glowMat.opacity = 0.2 + pu * 0.12 + (isTurn ? 0.14 : 0) + win * 0.18;
  s.ringMat.opacity = 0.28 + pu * 0.18 + (isTurn ? 0.22 : 0) + win * 0.18;
  s.beamMat.opacity = 0.15 + pu * 0.06 + (isTurn ? 0.12 : 0);
  s.beam.rotation.y = t * 0.25;

  let low = 0;
  if (isTurn && G.deadline && !G.over) {
    const rem = Math.max(0, (G.deadline - Date.now()) / 1000),
      ratio = Math.min(1, rem / 20);
    low = rem > 0 && rem <= 5 ? 1 : 0;
    s.ring.scale.setScalar(0.28 + 0.72 * ratio);
    s.ringMat.color.setHex(low ? 0xff5f7a : s.P.soft);
    s.bodyMat.emissive.setHex(low ? 0xff8aa0 : s.P.main);
    if (low) s.ringMat.opacity = 0.55 + 0.3 * Math.abs(Math.sin(t * 10));
  } else {
    s.ring.scale.setScalar(win ? 1.03 + Math.sin(t * 3) * 0.04 : 1);
    s.ringMat.color.setHex(s.P.soft);
    s.bodyMat.emissive.setHex(s.P.main);
  }

  if (c.acc) {
    const glow = 0.5 + 0.5 * Math.sin(t * 9);
    const rose = c.acc === 1;
    s.ringMat.color.setHex(rose ? 0xff5f7a : 0xffd166);
    s.ringMat.opacity = 0.72 + glow * 0.26;
    s.ring.scale.setScalar(1 + glow * 0.08);
    s.rimMat.color.setHex(rose ? 0xffb3c2 : 0xffe6a8);
    s.rimMat.opacity = 0.95;
    s.glowMat.color.setHex(rose ? 0xff86a0 : 0xffdf9a);
    s.glowMat.opacity = 0.46 + glow * 0.2;
    s.beamMat.color.setHex(rose ? 0xffc2cf : 0xffe9b5);
    s.beamMat.opacity = 0.34 + glow * 0.2;
    s.bodyMat.emissive.setHex(rose ? 0xff7f9c : 0xffcf7a);
    s.bodyMat.emissiveIntensity = 0.8 + glow * 0.22;
  } else {
    s.rimMat.color.setHex(s.P.soft);
    s.glowMat.color.setHex(s.P.main);
    s.beamMat.color.setHex(s.P.soft);
  }
  const dat = s.sparkDat,
    pos = s.sparks.geometry.attributes.position.array;
  for (let i = 0; i < dat.length; i++) {
    const u = dat[i];
    u.a += dt * u.w * (i % 2 ? 1 : -1) * (isTurn ? 1.5 : 1);
    pos[i * 3] = Math.cos(u.a) * u.r;
    pos[i * 3 + 1] = u.y + Math.sin(t * 1.5 + u.ph) * 0.05;
    pos[i * 3 + 2] = Math.sin(u.a) * u.r;
  }
  s.sparks.geometry.attributes.position.needsUpdate = true;
  s.sparkMat.opacity = (0.45 + 0.5 * Math.abs(Math.sin(t * 1.6 + c.ph))) * (isTurn ? 1 : 0.7);
  if (low) s.sparkMat.color.setHex(0xffd0dc);
  else s.sparkMat.color.setHex(s.P.spark);
}

const cvs = (w, h, fn) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  fn(c.getContext("2d"), w, h);
  return c;
};
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const DECOR = new THREE.Group();
DECOR.position.z = -1.8;
scene.add(DECOR);

(() => {
  const L = new THREE.Group(),
    bm = M(0x2a2630, { roughness: 0.3, metalness: 0.6 });
  el(L, bm, 0, 0.03, 0, 1, 1, 1, 0, 0, 0, new THREE.CylinderGeometry(0.3, 0.32, 0.06, 28));
  el(L, bm, 0, 1.45, 0, 1, 1, 1, 0, 0, 0, new THREE.CylinderGeometry(0.025, 0.025, 2.8, 10));
  el(
    L,
    new THREE.MeshStandardMaterial({
      color: 0xfff0d0,
      emissive: 0xffc880,
      emissiveIntensity: 0.9,
      roughness: 0.8,
      side: THREE.DoubleSide,
    }),
    0,
    2.95,
    0,
    1,
    1,
    1,
    0,
    0,
    0,
    new THREE.CylinderGeometry(0.34, 0.5, 0.62, 28, 1, true),
  );
  el(L, new THREE.MeshBasicMaterial({ color: 0xffe2a8 }), 0, 2.9, 0, 0.1, 0.1, 0.1);
  const pl = new THREE.PointLight(0xffc880, 0.5, 9);
  pl.position.set(0, 2.8, 0.2);
  L.add(pl);
  L.position.set(-6.0, 0, -2.0);
  DECOR.add(L);
})();

let seats = new THREE.Group(),
  cats = [];
scene.add(seats);
function build() {
  const ONL_ = window.ONL && window.ONL.active && window.ONL.seats.length ? window.ONL : null;
  SEAT = [0, 1, 2, 3, 4];
  DEB.splice(0).forEach((d) => scene.remove(d.m));
  FX.splice(0).forEach((f) => scene.remove(f.s));

  if (seats)
    seats.traverse((o) => {
      const u = o.userData;
      if (u && u.ownG) {
        u.ownG.forEach((x) => {
          try {
            x.dispose();
          } catch (_) {}
        });
        u.ownG = null;
      }
      if (u && u.ownM) {
        u.ownM.forEach((x) => {
          try {
            x.dispose();
          } catch (_) {}
        });
        u.ownM = null;
      }
    });
  scene.remove(seats);
  seats = new THREE.Group();
  scene.add(seats);
  cats = [];
  scene.remove(lanesG);
  lanesG = new THREE.Group();
  scene.add(lanesG);
  last = null;
  $("#tags").innerHTML = "";
  const mb = mkBomb();
  mb.position.set(0, 1.1, 1.6);
  seats.add(mb);
  spec.on = 0;
  spec.fl = 0;
  spec.pend = 0;
  spec.focus = null;
  spec.dragUntil = 0;
  winLight.intensity = 0;
  clearInterval(spec.timer);
  wg.gen++;
  wg.on = 0;
  wg.busy = 0;
  wg.pickRes = null;
  wg.cam = null;
  TWS.length = 0;
  wg.objs.forEach((o) => scene.remove(o));
  wg.objs = [];
  wireLamp.intensity = 0;
  $("#wirePick").style.display = "none";
  $("#tags").style.opacity = 1;
  $("#handWrap").style.display = "";
  $("#bar").style.display = "";
  resize();
  {
    const grp = new THREE.Group();
    grp.position.set(0, 0, SEAT_R);
    grp.lookAt(0, 0, 0);
    grp.visible = false;
    seats.add(grp);
    const kd = window.MYKIND || "mint",
      ch = mkSeat(kd);
    grp.add(ch);
    const cat = mkCat(kd);
    cat.position.y = SEAT_Y;
    grp.add(cat);
    const el = document.createElement("div");
    el.className = "tg me";
    el.style.display = "none";
    el.innerHTML = `<div class="nm">${MYNAME || "You"}</div><div class="lv">${ic.s("🃏 8")}</div>`;
    $("#tags").appendChild(el);
    me = { grp, cat, el, ph: 0.5, ch, bm: mb, kd };
  }
  for (let k = 1; k < n; k++) {
    const id = SEAT[k - 1],
      th = (Math.PI * 2 * k) / n,
      R = SEAT_R,
      p = PEOPLE[id],
      x = R * Math.sin(th),
      z = R * Math.cos(th);
    const grp = new THREE.Group();
    grp.position.set(x, 0, z);
    grp.lookAt(0, 0, 0);
    seats.add(grp);
    const gs = ONL_ ? (k + ONL_.you) % n : -1;
    const kd =
        (ONL_ && ONL_.seats[gs] && ONL_.seats[gs].kind) ||
        CH.filter((k) => k !== (window.MYKIND || "mint"))[id],
      ch = mkSeat(kd);
    grp.add(ch);
    const cat = mkCat(kd);
    cat.position.y = SEAT_Y;
    grp.add(cat);
    const bm = mkBomb();
    bm.position.set(0, 1.1, SEAT_R - 1.6);
    bm.rotation.y = Math.PI;
    grp.add(bm);
    const el = document.createElement("div");
    el.className = "tg";
    const bn = ONL_ ? p[0] : (window.KPL_NAME && window.KPL_NAME[kd]) || p[0];
    el.innerHTML = `<div class="nm">${bn}</div><div class="lv">${ic.s("🃏 8")}</div>`;
    $("#tags").appendChild(el);
    cats.push({ grp, cat, el, ph: k * 1.7, ch, bm, th, id, kd });
  }
  scene.traverse((o) => {
    if (o.isMesh && o.material && !o.material.isMeshBasicMaterial && !o.userData.ng) {
      o.castShadow = o.receiveShadow = true;
    }
  });
  setTurn();
}

const deal = { on: 0 };
const CARD_G = roundCard(0.3, 0.42, 0.012, true);
const CARD_M = (() => {
  const sd = new THREE.MeshStandardMaterial({ color: 0xfff0f6, roughness: 0.6 }),
    fc = new THREE.MeshStandardMaterial({
      map: backTex,
      roughness: 0.45,
      emissive: 0xffffff,
      emissiveMap: backTex,
      emissiveIntensity: 0.22,
    });
  return [sd, sd, fc, fc, sd, sd];
})();
async function dealIntro(fast) {
  const sg = seats,
    alive = () => seats === sg,
    TY = 1.103,
    TH = 0.0135,
    N = 28,
    PER = 8,
    rnd = () => Math.random() - 0.5,
    F = 1,
    live = G.P.map((q, i) => (q.dead ? -1 : i)).filter((i) => i >= 0);
  deal.on = 1;
  wg.busy = 1;
  const cnt = (q, k) => {
    if (q.isMe) $("#stat").innerHTML = ic.s(`🃏 ${k} · 🔌 ${q.wires.length}`);
    else q.el.querySelector(".lv").innerHTML = ic.s(`🃏 ${k} · 🔌 ${q.wires.length}`);
  };
  cats.forEach((c) => {
    c.hc = 0;
    fanLayout(c);
  });
  live.forEach((i) => cnt(G.P[i], 0));
  sel.clear();
  look.set(0, CAMP.y, 0);
  camera.position.copy(CAMP);
  $("#handWrap").style.display = "none";
  $("#bar").style.display = "none";
  $("#msg").textContent = "Shuffling the cards...";
  const D = new THREE.Group();
  sg.add(D);
  let deck = [];
  for (let i = 0; i < N; i++) {
    const m = new THREE.Mesh(CARD_G, CARD_M);
    m.castShadow = true;
    m.position.set(0, TY + i * TH, 0);
    D.add(m);
    deck.push(m);
  }
  await wait(0.7 * F);
  if (!alive()) return;

  for (let r = 0; r < 2; r++) {
    const half = N >> 1,
      Lh = deck.slice(0, half),
      Rh = deck.slice(half);
    await tween(0.4 * F, (u) => {
      const e = ease(u);
      Lh.forEach((m, i) => {
        m.position.set(-0.36 * e, TY + i * TH + 0.05 * e, 0);
        m.rotation.set(-0.12 * e, 0, 0);
      });
      Rh.forEach((m, i) => {
        const oy = TY + (half + i) * TH,
          ny = TY + i * TH;
        m.position.set(0.36 * e, oy + (ny - oy) * e + 0.05 * e, 0);
        m.rotation.set(-0.12 * e, 0, 0);
      });
    });
    if (!alive()) return;
    await wait(0.08);
    if (!alive()) return;
    const order = [];
    for (let i = 0; i < half; i++) order.push(Lh[i], Rh[i]);
    const S0 = order.map((m) => ({ x: m.position.x, y: m.position.y, rx: m.rotation.x }));
    await tween(0.85 * F, (u) => {
      order.forEach((m, j) => {
        const t = Math.min(1, Math.max(0, u * 1.8 - (j / N) * 0.8)),
          e = ease(t),
          q = S0[j];
        m.position.set(
          q.x * (1 - e),
          q.y + (TY + j * TH - q.y) * e + Math.sin(Math.PI * t) * 0.1,
          0,
        );
        m.rotation.set(q.rx * (1 - e), 0, 0);
      });
    });
    if (!alive()) return;
    deck = order;
    await wait(0.12);
    if (!alive()) return;
  }

  $("#msg").textContent = "Dealing the cards...";
  const total = PER * live.length,
    stacks = [],
    flights = [];
  for (const k of live) {
    const th = (Math.PI * 2 * k) / n,
      G = new THREE.Group();
    G.position.set(
      Math.sin(th) * 1.55 + Math.cos(th) * 0.62,
      TY,
      Math.cos(th) * 1.55 - Math.sin(th) * 0.62,
    );
    D.add(G);
    stacks.push({ G, th, c: 0, k });
  }
  for (let i = 0; i < total; i++) {
    const S = stacks[i % live.length],
      c = S.c++,
      m = new THREE.Mesh(CARD_G, CARD_M);
    m.castShadow = true;
    D.add(m);
    const a = V(0, TY + deck.length * TH + 0.01, 0),
      b = V(S.G.position.x + rnd() * 0.03, TY + c * TH, S.G.position.z + rnd() * 0.03),
      yE = rnd() * 0.12;
    const want = Math.max(1, Math.ceil(((total - i - 1) / total) * N));
    if (deck.length > want) D.remove(deck.pop());
    flights.push(
      tween(0.42 * F, (u) => {
        const e = ease(u),
          h = Math.sin(Math.PI * u);
        m.position.lerpVectors(a, b, e);
        m.position.y += h * 0.5;
        m.rotation.set(-h * 0.35, yE * e, 0);
      }).then(() => {
        if (!alive()) return;
        cnt(G.P[S.k], c + 1);
        m.rotation.set(0, yE, 0);
        S.G.add(m);
        m.position.set(b.x - S.G.position.x, c * TH, b.z - S.G.position.z);
      }),
    );
    sfx.deal();
    await wait(0.05 * F);
    if (!alive()) return;
  }
  deck.forEach((m) => D.remove(m));
  await Promise.all(flights);
  if (!alive()) return;
  await wait(0.25 * F);
  if (!alive()) return;

  $("#msg").textContent = "Pick up your cards!";
  $("#handWrap").style.display = me.dead ? "none" : "";
  resize();
  if (!me.dead) renderHand(true);
  const my = me.dead ? null : stacks[0],
    my0 = my && my.G.position.clone(),
    myT = V(0, CAMP.y - 1.25, CAMP.z - 1.9);
  await Promise.all([
    tween(0.6 * F, (u) => {
      const e = ease(u);
      stacks
        .filter((S) => S !== my)
        .forEach((S) => {
          const f = S.G.userData.f || (S.G.userData.f = S.G.position.clone()),
            o = V(Math.sin(S.th) * 2.9, 1.5, Math.cos(S.th) * 2.9);
          S.G.position.lerpVectors(f, o, e);
          S.G.scale.setScalar(Math.max(0.001, 1 - e));
        });
    }),
    tween(0.8 * F, (u) => {
      if (!my) return;
      const e = ease(u);
      my.G.position.lerpVectors(my0, myT, e);
      my.G.position.y += Math.sin(Math.PI * u) * 0.35;
      my.G.scale.setScalar(1 + 0.9 * e);
    }),
  ]);
  if (!alive()) return;
  sg.remove(D);
  cats.forEach((c) => syncFan(c));
  updAll();
  deal.on = 0;
  wg.settle = 0.9;
  wg.busy = 0;
  $("#bar").style.display = me.dead ? "none" : "";
  resize();
  $("#msg").textContent = "Pick a card, then Play";
}

let THEME = "star",
  lanesG = new THREE.Group(),
  pileN = 0,
  last = null;
scene.add(lanesG);
const frontTex = {},
  cardMatCache = {};
function frontFor(k) {
  const u = picOf(k);
  return (
    frontTex[u] ||
    (frontTex[u] = (() => {
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 360;
      const x = c.getContext("2d");
      const t = new THREE.CanvasTexture(c);
      t.anisotropy = MOB ? 2 : 8;
      const im = PIMG[picOf(k)];
      const draw = () => {
        x.fillStyle = "#fff";
        x.fillRect(0, 0, 256, 360);
        if (im && im.complete && im.naturalWidth) {
          const s = Math.max(256 / im.naturalWidth, 360 / im.naturalHeight),
            w = im.naturalWidth * s,
            h = im.naturalHeight * s;
          x.drawImage(im, (256 - w) / 2, (360 - h) / 2, w, h);
        }
        x.strokeStyle = "#ff6fb0";
        x.lineWidth = 8;
        x.beginPath();
        const R = 22;
        x.moveTo(R + 4, 4);
        x.arcTo(252, 4, 252, 356, R);
        x.arcTo(252, 356, 4, 356, R);
        x.arcTo(4, 356, 4, 4, R);
        x.arcTo(4, 4, 252, 4, R);
        x.closePath();
        x.stroke();
        t.needsUpdate = true;
      };
      draw();
      if (im && !im.complete) im.addEventListener("load", draw);
      return t;
    })())
  );
}
function cardMats(k) {
  const u = picOf(k);
  return (
    cardMatCache[u] ||
    (cardMatCache[u] = (() => {
      const sd = new THREE.MeshStandardMaterial({
          color: 0xfff0f6,
          roughness: 0.6,
          polygonOffset: true,
          polygonOffsetFactor: -8,
          polygonOffsetUnits: -16,
        }),
        ft = frontFor(k),
        fr = new THREE.MeshStandardMaterial({
          map: ft,
          roughness: 0.45,
          emissive: 0xffffff,
          emissiveMap: ft,
          emissiveIntensity: 0.22,
          polygonOffset: true,
          polygonOffsetFactor: -8,
          polygonOffsetUnits: -16,
        }),
        bk = new THREE.MeshStandardMaterial({
          map: backTex,
          roughness: 0.45,
          emissive: 0xffffff,
          emissiveMap: backTex,
          emissiveIntensity: 0.22,
          polygonOffset: true,
          polygonOffsetFactor: -8,
          polygonOffsetUnits: -16,
        });
      return [sd, sd, fr, bk, sd, sd];
    })())
  );
}

function fanLayout(c) {
  const f = c.cat.userData.fan,
    k = c.hc;
  f.visible = k > 0;
  f.children.forEach((h, i) => {
    h.visible = i < k;
    h.rotation.z = -(i - (k - 1) / 2) * 0.13;
  });
}
async function layCards(who, faces) {
  const isMe = who === "me",
    c = isMe ? me : who,
    th = isMe ? 0 : c.th,
    m = faces.length,
    sn = Math.sin(th),
    cs = Math.cos(th),
    pi = pileN;
  pileN += m;
  const row = new THREE.Group();
  faces.forEach((f, i) => {
    const o = new THREE.Group(),
      mm = new THREE.Mesh(CARD_G, CARD_M);
    mm.castShadow = true;
    mm.rotation.x = Math.PI;
    o.add(mm);
    o.position.set(0, i * 0.016, 0);
    o.userData.m = mm;
    row.add(o);
  });

  const yaw = 0,
    end = V(0, 1.14 + pi * 0.016, 0);

  const start = isMe ? V(0, CAMP.y - 1.0, CAMP.z - 2.2) : V(sn * 2.3, 1.75, cs * 2.3);
  const thn = Math.atan2(sn, cs);
  row.position.copy(start);
  row.rotation.y = thn;
  row.scale.setScalar(isMe ? 1.15 : 0.8);
  lanesG.add(row);
  last = { c: isMe ? null : c, faces, row };
  const arc = isMe ? 0.9 : 0.55,
    spin = Math.random() < 0.5 ? -1 : 1;
  sfx.whoosh();
  await tween(0.8, (u) => {
    const e = ease(u);
    row.position.lerpVectors(start, end, e);
    row.position.y += Math.sin(Math.PI * Math.min(1, u * 1.05)) * arc * (1 - e * 0.4);
    row.rotation.y = thn * (1 - e) + spin * Math.PI * 2 * (1 - e);
    row.rotation.x = -0.5 * Math.sin(Math.PI * u) * (1 - e);
    row.scale.setScalar((isMe ? 1.15 : 0.8) + (1 - (isMe ? 1.15 : 0.8)) * e);
  });
  row.position.copy(end);
  row.rotation.set(0, yaw, 0);
  row.scale.setScalar(1);
  sfx.thud();
  shake = Math.max(shake, 0.012);
  await tween(0.22, (u) => {
    const b = Math.sin(Math.PI * u);
    row.position.y = end.y + b * 0.04 * (1 - u);
    row.scale.set(1 + 0.05 * b, 1 - 0.1 * b, 1 + 0.05 * b);
  });
  row.position.copy(end);
  row.scale.setScalar(1);
}

async function revealLast() {
  const L = last;
  if (!L) return false;
  const row = L.row,
    P0 = row.position.clone(),
    TILT = Math.PI / 2,
    SC = 1.7,
    S = V(P0.x, P0.y + 0.5, P0.z);
  let y0 = row.rotation.y;
  y0 = Math.atan2(Math.sin(y0), Math.cos(y0));
  await tween(0.7, (u) => {
    const e = ease(u);
    row.position.lerpVectors(P0, S, e);
    row.position.y += Math.sin(Math.PI * u) * 0.2;
    row.rotation.y = y0 * (1 - e);
    row.rotation.x = TILT * e;
    row.scale.setScalar(1 + (SC - 1) * e);
  });

  {
    const m = L.faces.length,
      K = row.children;
    K.forEach((o, i) => {
      o.userData.m.material = cardMats(L.faces[i]);
      o.userData.oy = o.position.y;
    });
    const bk = (t) => {
      const c1 = 1.3,
        c3 = c1 + 1,
        q = t - 1;
      return 1 + c3 * q * q * q + c1 * q * q;
    };
    sfx.whoosh();
    await tween(0.85, (u) => {
      const sp = ease(Math.min(1, u / 0.55)),
        ft = Math.min(1, Math.max(0, (u - 0.12) / 0.88)),
        fb = bk(ft),
        lf = Math.sin(Math.PI * ft);
      K.forEach((o, i) => {
        const tx = (i - (m - 1) / 2) * 0.34,
          mm = o.userData.m;
        o.position.x = tx * sp;
        o.position.y = o.userData.oy * (1 - sp);
        mm.rotation.x = Math.PI * (1 - fb);
        mm.position.y = lf * 0.16;
        mm.scale.setScalar(1 + 0.1 * lf);
      });
    });
    K.forEach((o, i) => {
      const mm = o.userData.m;
      o.position.set((i - (m - 1) / 2) * 0.34, 0, 0);
      mm.rotation.x = 0;
      mm.position.y = 0;
      mm.scale.setScalar(1);
    });
  }
  await wait(1.5);

  await tween(0.6, (u) => {
    const e = ease(u);
    row.position.lerpVectors(S, P0, e);
    row.position.y += Math.sin(Math.PI * u) * 0.15;
    row.rotation.x = TILT * (1 - e);
    row.rotation.y = 0;
    row.scale.setScalar(SC - (SC - 1) * e);
  });
  row.position.copy(P0);
  row.rotation.set(0, 0, 0);
  row.scale.setScalar(1);
  return L.faces.some((f) => TY(f) !== THEME);
}

async function sweepDebris() {
  const list = DEB.splice(0);
  if (!list.length) return;
  const s0 = list.map((d) => d.m.scale.x);
  await tween(0.5, (u) => {
    const k = Math.max(0.001, 1 - ease(u));
    list.forEach((d, i) => d.m.scale.setScalar(s0[i] * k));
  });
  list.forEach((d) => scene.remove(d.m));
}
function clearTable() {
  scene.remove(lanesG);
  lanesG = new THREE.Group();
  scene.add(lanesG);
  if (me) me.rows = 0;
  cats.forEach((c) => (c.rows = 0));
  last = null;
  pileN = 0;
}
function resize() {
  const w = room.clientWidth,
    h = room.clientHeight,
    a = w / h;
  RWc = w;
  RHc = h;
  renderer.setSize(w, h, false);

  room.style.setProperty("--tgf", Math.max(12, Math.min(32, h / 32)).toFixed(1) + "px");
  camera.aspect = a;
  if (a < 1) {
    camera.fov = 58;
    CAMP.set(0, 2.75, 5.6);
    CAMP.shift = -0.34;
  } else {
    camera.fov = 55;
    const z = 1.12 + 3.3 / (Math.tan((55 * Math.PI) / 360) * a);
    CAMP.set(0, 2.6, Math.max(4.3, Math.min(5.0, z)));
    CAMP.shift = -0.42;
  }
  camera.updateProjectionMatrix();
  camera.projectionMatrix.elements[9] = spec.on || spec.fl || wg.on ? 0 : CAMP.shift;
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
}
const v = new THREE.Vector3();
const lowHid = [];
function lowQ(l) {
  if (l >= 1 && sp.visible) {
    sp.visible = false;
    lowHid.push(sp);
  }
  if (l >= 2)
    scene.traverse((o) => {
      if (o.isPointLight && o !== blastLight && o !== wireLamp && o !== winLight && o.visible) {
        o.visible = false;
        lowHid.push(o);
      }
    });
}

{
  const im = new Image();
  im.onload = () => {
    wpTex.image.getContext("2d").drawImage(im, 0, 0, 1024, 1024);
    wpTex.needsUpdate = wpSide.needsUpdate = wpFront.needsUpdate = true;
  };
  im.src = "images3/wall.jpg";
}
window.KPL_setQuality = (q) => {
  KPL_SET.set("q", q);
  document.body.classList.toggle("lowq", q === "low");
  if (q === "low") {
    qLevel = 2;
    lowQ(2);
    prDown = 1;
    PR = Math.min(devicePixelRatio, 1);
  } else {
    lowHid.splice(0).forEach((o) => (o.visible = true));
    qLevel = 0;
    prDown = 0;
    PR = Math.min(devicePixelRatio, 2);
  }
  renderer.setPixelRatio(PR);
  resize();
};
window.KPL_setMotion = (r) => {
  REDUCE = !!r;
  KPL_LS.set("kpl_motion", REDUCE ? "0" : "1");
  document.body.classList.toggle("reduce", REDUCE);
};
function loop(t) {
  t *= 0.001;
  if (MOB && loop.p && t - loop.p < (KPL_SET.v.q === "low" ? 0.015 : 0.0105)) {
    requestAnimationFrame(loop);
    return;
  }
  const rdt = Math.min(0.05, t - (loop.p || t)),
    dt = rdt * TS * (PAUSED ? 0 : 1);
  loop.p = t;
  if (window.__inMenu && (loop.f = (loop.f || 0) + 1) > 30) {
    const m = document.getElementById("mainMenu");
    if (m && m.classList.contains("show")) {
      requestAnimationFrame(loop);
      return;
    }
  }
  fxStep(dt);
  if (wg.settle > 0) wg.settle -= dt;
  {
    const cd = camera.aspect < 1 ? 1.55 : 0.95,
      F = spec.focus;
    if (F && Date.now() > spec.dragUntil) spec.yaw = spec.base + Math.sin(t * 0.18) * 0.22;
    let pos, tl;
    if (wg.on) pos = wg.cam ? wg.cam.pos : V(0, 1.62, 1.6 + cd);
    else if (F) pos = V(Math.sin(spec.yaw) * spec.cRing, spec.ch, Math.cos(spec.yaw) * spec.cRing);
    else if (spec.fl && !spec.on) {
      const down = Math.min(1, Math.max(0, flPit() - spec.pit) / 0.5),
        side = Math.min(1, Math.abs(spec.yaw - Math.PI) / 1.2),
        lean = Math.max(down, side * 0.7);
      pos = V(0, CAMP.y + down * 0.5, CAMP.z - lean * (CAMP.z - 3.5));
    } else if (spec.on) pos = V(0, CAMP.y, CAMP.z);
    else pos = V(0, CAMP.y, CAMP.z);
    if (F && !wg.on) {
      pos.x = Math.max(-6.5, Math.min(6.5, pos.x));
      pos.z = Math.max(-5.4, Math.min(6.8, pos.z));
    }
    if (wg.on) tl = wg.cam ? wg.cam.look : V(0, 1.48, 1.6);
    else if (F) tl = V(F.x, F.y, F.z);
    else if (spec.on || spec.fl)
      tl = (spec.fl && !spec.on ? pos.clone() : V(0, CAMP.y, CAMP.z)).add(
        V(
          Math.sin(spec.yaw) * Math.cos(spec.pit),
          Math.sin(spec.pit),
          Math.cos(spec.yaw) * Math.cos(spec.pit),
        ).multiplyScalar(10),
      );
    else tl = V(0, CAMP.y, 0);
    const k = wg.on
      ? Math.min(1, dt * (wg.cam ? 4 : 3))
      : F
        ? Math.min(1, dt * 3.2)
        : spec.fl && !spec.on
          ? Math.min(1, dt * 9)
          : spec.on
            ? Math.min(1, dt * 2.2)
            : wg.settle > 0
              ? Math.min(1, dt * 5)
              : 1;
    camera.position.lerp(pos, k);
    look.lerp(tl, Math.min(1, dt * (wg.cam ? 6 : F ? 5 : (spec.on || spec.fl) && !wg.on ? 14 : 4)));
    camera.lookAt(look);
  }
  if (!REDUCE && !PAUSED && KPL_SET.v.shake) {
    camera.position.x += (Math.random() - 0.5) * shake;
    camera.position.y += (Math.random() - 0.5) * shake;
  }
  if (spec.focus) winLight.intensity = 1.25 + Math.sin(t * 2.4) * 0.25;
  const RW = RWc,
    RH = RHc;
  twStep(dt);
  LEDS(t);
  SPK.rotation.y = Math.sin(t * 0.2) * 0.05;
  SPK.position.y = Math.sin(t * 0.8) * 0.08;
  (me ? cats.concat([me]) : cats).forEach((c, i) => {
    if (c.dead) {
      fall(c, dt);

      if (c === me && (c.grp.visible || c.el.style.display !== "none")) {
        c.grp.visible = false;
        c.el.style.display = "none";
      }
    } else {
      c.cat.userData.hg.rotation.y = Math.sin(t * 1.1 + c.ph) * 0.1;
      c.cat.userData.hg.rotation.x = Math.sin(t * 0.8 + c.ph) * 0.03;
      c.cat.userData.body.scale.y = 1 + Math.sin(t * 2 + c.ph) * 0.015;
      c.cat.position.y =
        SEAT_Y +
        Math.sin(t * 1.7 + c.ph) * 0.035 +
        (c.win
          ? Math.abs(Math.sin(t * 5.5)) * 0.4
          : i === turn
            ? Math.abs(Math.sin(t * 3)) * 0.06
            : 0);
      if (c.ch) c.ch.position.y = c.win ? Math.abs(Math.sin(t * 2.2 + c.ph)) * 0.055 : 0;
      {
        const nw = c.wires ? c.wires.length : 5,
          am = (nw < 4 ? 0.02 * (4 - nw) : 0) + (c.tense ? 0.06 : 0);
        c.cat.userData.hg.rotation.z = am ? Math.sin(t * (18 + am * 120)) * am : 0;
      }
      if (c.win) {
        c.cat.rotation.y = Math.sin(t * 4) * 0.35;
        c.cat.userData.hg.rotation.z = Math.sin(t * 8) * 0.12;
        c.cat.userData.fan.rotation.z = Math.sin(t * 10) * 0.25;
        if ((c.cf -= dt) < 0) {
          c.cf = 1.2;
          confetti(c);
        }
      }
    }
    if (c.cat.userData.upd) c.cat.userData.upd(c, dt, t);
    seatUpd(c, dt, t, i === turn);
    c.cat.userData.hg.getWorldPosition(v);
    v.y += c.cat.userData.tagY;
    v.project(camera);

    c.el.style.visibility = v.z > 1 || v.z < -1 ? "hidden" : "";
    c.el.style.transform = `translate(${(v.x * 0.5 + 0.5) * RW}px,${(-v.y * 0.5 + 0.5) * RH}px) translate(-50%,-100%)`;
  });
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}

const V = (a, b, c) => new THREE.Vector3(a, b, c),
  FX = [],
  DEB = [];
let shake = 0;

const sfx = (() => {
  let ac = null,
    mute = window.KPL_LS ? window.KPL_LS.get("kpl_snd", "1") === "0" : false;
  const ctx = () => {
    if (mute) return null;
    if (!ac) {
      try {
        ac = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) {
        return null;
      }
    }
    if (ac.state === "suspended") ac.resume();
    return ac;
  };
  let sg = null;
  const out = (a) => {
    if (!sg || sg.context !== a) {
      sg = a.createGain();
      const cp = a.createDynamicsCompressor();
      sg.connect(cp);
      cp.connect(a.destination);
    }
    sg.gain.value = (KPL_SET.v.sfx / 100) * 2;
    return sg;
  };
  const tone = (f0, f1, d, type = "sine", v = 0.12, delay = 0) => {
    const a = ctx();
    if (!a) return;
    const t = a.currentTime + delay,
      o = a.createOscillator(),
      g = a.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d);
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g);
    g.connect(out(a));
    o.start(t);
    o.stop(t + d + 0.02);
  };
  const noise = (d, f, v = 0.2) => {
    const a = ctx();
    if (!a) return;
    const n = Math.floor(a.sampleRate * d),
      b = a.createBuffer(1, n, a.sampleRate),
      x = b.getChannelData(0);
    for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = a.createBufferSource(),
      fl = a.createBiquadFilter(),
      g = a.createGain();
    s.buffer = b;
    fl.type = "lowpass";
    fl.frequency.value = f;
    g.gain.value = v;
    s.connect(fl);
    fl.connect(g);
    g.connect(out(a));
    s.start();
  };
  return {
    unlock() {
      ctx();
    },
    toggle() {
      mute = !mute;
      return !mute;
    },
    click() {
      tone(620, 1040, 0.08, "sine", 0.16);
    },
    twinkle() {
      [880, 1175, 1568].forEach((f, i) => tone(f, f * 1.02, 0.14, "triangle", 0.11, i * 0.06));
    },
    pick() {
      tone(520, 780, 0.09, "triangle", 0.1);
    },
    deal() {
      tone(900, 500, 0.04, "square", 0.03);
    },
    whoosh() {
      noise(0.25, 1800, 0.12);
    },
    thud() {
      tone(160, 60, 0.14, "sine", 0.25);
      noise(0.06, 900, 0.1);
    },
    tick() {
      tone(1100, 1000, 0.03, "square", 0.05);
    },
    liar() {
      tone(700, 180, 0.5, "sawtooth", 0.14);
      tone(350, 90, 0.5, "square", 0.07);
    },
    boom() {
      noise(0.9, 500, 0.5);
      tone(120, 30, 0.7, "sawtooth", 0.3);
      KPL_vib([220, 70, 380]);
    },
    win() {
      [523, 659, 784, 1046].forEach((f, i) => tone(f, f, 0.22, "triangle", 0.12, i * 0.12));
    },
    safe() {
      tone(660, 990, 0.12, "triangle", 0.12);
      tone(990, 1320, 0.14, "triangle", 0.1, 0.1);
    },
    blip(kind) {
      const f =
        { mint: 660, lime: 580, lilac: 740, rose: 800, violet: 480, coral: 620 }[kind] || 620;
      tone(f, f * 1.5, 0.07, "triangle", 0.045);
    },
  };
})();
addEventListener("pointerdown", () => sfx.unlock(), { once: true });

addEventListener(
  "pointerdown",
  (e) => {
    const el = e.target;
    if (!el || !el.closest) return;
    const b = el.closest("button, .hit, [role=button]");
    if (b) {
      if (!b.disabled) sfx.click();
    } else if (el.closest("#loader")) sfx.twinkle();
  },
  true,
);
$("#snd").onclick = () => {
  $("#snd").innerHTML = sfx.toggle() ? ic.on : ic.off;
};
$("#snd").innerHTML = KPL_LS.get("kpl_snd", "1") === "0" ? ic.off : ic.on;
let TS = 1,
  popIdx = -1,
  tickT = 0;
function emote(p, ch, txt) {
  if (!ch || !p || p.isMe || !p.el) return;
  let e = p.el.querySelector(".em");
  if (!e) {
    e = document.createElement("div");
    e.className = "em";
    p.el.appendChild(e);
  }
  e.classList.remove("show");
  void e.offsetWidth;
  e.innerHTML = ic.e(ch, p.kd);
  if (txt) {
    const t = document.createElement("span");
    t.className = "et";
    t.textContent = txt;
    e.appendChild(t);
  }

  e.classList.add("below");
  e.classList.add("show");
}

const SAY = {
  mint: {
    play: ["Trust me~", "Easy pick!"],
    call: ["That's a lie!"],
    lose: ["No fair..."],
    smug: ["Told you."],
  },
  lime: {
    play: ["Watch this!", "Too easy."],
    call: ["Caught you!"],
    lose: ["Boo..."],
    smug: ["Hehe."],
  },
  lilac: {
    play: ["Hmm... maybe.", "Sure?"],
    call: ["I knew it."],
    lose: ["Oh no."],
    smug: ["Suspicious."],
  },
  rose: {
    play: ["Only truth here!", "Believe me~"],
    call: ["Rude!"],
    lose: ["My cards!"],
    smug: ["Obviously."],
  },
  violet: {
    play: ["Whatever.", "Fine."],
    call: ["As if."],
    lose: ["Ugh."],
    smug: ["Predictable."],
  },
  coral: {
    play: ["Let's go!", "Here we go."],
    call: ["Nice try!"],
    lose: ["Oof."],
    smug: ["Gotcha."],
  },
};
function say(p, key) {
  if (!p || p.isMe || p.dead) return;
  const L = (SAY[p.kd] || SAY.mint)[key];
  if (!L || !L.length) return;
  const ch = key === "call" ? "😠" : key === "lose" ? "😭" : key === "smug" ? "😎" : "😏";
  emote(p, ch, pick(L));
}
function liarFX(acc, tgt) {
  return new Promise((res) => {
    const f = $("#liarFx");
    f.classList.remove("go");
    void f.offsetWidth;
    f.classList.add("go");
    const who = $("#liarWho");
    if (who) who.textContent = acc && tgt ? pname(acc) + "  →  " + pname(tgt) : "";
    sfx.liar();

    shake = Math.max(shake, REDUCE ? 0.03 : 0.08);
    TS = REDUCE ? 0.8 : 0.55;
    setTimeout(
      () => {
        TS = 1;
        res();
      },
      REDUCE ? 650 : 900,
    );

    setTimeout(() => {
      if (acc) acc.acc = 0;
      if (tgt) tgt.acc = 0;
    }, 8000);
  });
}
function tension(on) {
  room.classList.toggle("tense", on);
  clearTimeout(tickT);
  if (!on) return;
  let d = 800;
  const go = () => {
    if (!PAUSED) sfx.tick();
    d = Math.max(260, d * 0.93);
    tickT = setTimeout(go, d);
  };
  go();
}
const cfx = [];
let cfRun = 0;
function cfBurst(n) {
  if (!KPL_SET.v.confetti) return;
  if (REDUCE) n = Math.min(n, 4);
  const c = $("#cf"),
    w = room.clientWidth,
    h = room.clientHeight;
  if (c.width !== w || c.height !== h) {
    c.width = w;
    c.height = h;
  }
  for (let i = 0; i < n && cfx.length < 90; i++)
    cfx.push({
      x: w * (0.2 + Math.random() * 0.6),
      y: h * 0.35,
      vx: (Math.random() - 0.5) * 7,
      vy: -(4 + Math.random() * 7),
      r: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.4,
      s: 5 + Math.random() * 5,
      c: CONF[i % CONF.length],
      a: 1,
    });
  if (cfRun) return;
  cfRun = 1;
  const x = c.getContext("2d"),
    step = () => {
      x.clearRect(0, 0, c.width, c.height);
      for (let i = cfx.length - 1; i >= 0; i--) {
        const p = cfx[i];
        p.vy += 0.28;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.99;
        p.r += p.vr;
        p.a -= 0.006;
        if (p.a <= 0 || p.y > c.height + 20) {
          cfx.splice(i, 1);
          continue;
        }
        x.globalAlpha = p.a;
        x.fillStyle = "#" + p.c.toString(16).padStart(6, "0");
        x.save();
        x.translate(p.x, p.y);
        x.rotate(p.r);
        x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        x.restore();
      }
      if (cfx.length) requestAnimationFrame(step);
      else {
        cfRun = 0;
        x.clearRect(0, 0, c.width, c.height);
      }
    };
  requestAnimationFrame(step);
}
const rg = (st) =>
  cv(128, 128, (x) => {
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    st.forEach(([p, c]) => g.addColorStop(p, c));
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
  });
const fxT = {
  fire: rg([
    [0, "rgba(255,255,235,1)"],
    [0.25, "rgba(255,210,110,.95)"],
    [0.55, "rgba(255,110,30,.55)"],
    [1, "rgba(120,20,0,0)"],
  ]),
  smoke: rg([
    [0, "rgba(255,255,255,.9)"],
    [0.5, "rgba(255,255,255,.4)"],
    [1, "rgba(255,255,255,0)"],
  ]),
  ring: cv(128, 128, (x) => {
    const g = x.createRadialGradient(64, 64, 38, 64, 64, 64);
    [
      [0, "rgba(255,200,120,0)"],
      [0.7, "rgba(255,190,110,.9)"],
      [1, "rgba(255,150,60,0)"],
    ].forEach(([p, c]) => g.addColorStop(p, c));
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
  }),
};
const blastLight = new THREE.PointLight(0xff9a45, 0, 12, 2);
scene.add(blastLight);
const wireLamp = new THREE.PointLight(0xffe2f0, 0, 6);
wireLamp.position.set(0, 2.2, 2.6);
scene.add(wireLamp);

const winLight = new THREE.PointLight(0xffe9b8, 0, 9, 1.8);
winLight.position.set(0, 3.2, 0);
scene.add(winLight);
function puff(tex, add, pos, vel, life, s0, s1, a0, o = {}) {
  const m = new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
      fog: false,
      blending: add ? THREE.AdditiveBlending : THREE.NormalBlending,
      opacity: a0,
      color: o.col || 0xffffff,
      rotation: Math.random() * 6,
    }),
    s = new THREE.Sprite(m);
  s.position.copy(pos);
  s.scale.setScalar(s0);
  scene.add(s);
  FX.push({
    s,
    m,
    v: vel,
    life,
    age: 0,
    s0,
    s1,
    a0,
    g: o.g || 0,
    drag: o.drag || 0,
    fire: o.fire,
    spin: o.spin || 0,
  });
}
function fxStep(dt) {
  for (let i = FX.length - 1; i >= 0; i--) {
    const f = FX[i];
    f.age += dt;
    const u = f.age / f.life;
    if (u >= 1) {
      scene.remove(f.s);
      f.m.dispose();
      FX.splice(i, 1);
      continue;
    }
    f.v.multiplyScalar(Math.exp(-f.drag * dt));
    f.v.y += f.g * dt;
    f.s.position.addScaledVector(f.v, dt);
    f.s.scale.setScalar(f.s0 + (f.s1 - f.s0) * Math.sqrt(u));
    f.m.opacity = f.a0 * Math.pow(1 - u, f.fire ? 1.6 : 1);
    f.m.rotation += f.spin * dt;
    if (f.fire) f.m.color.setRGB(1, 1 - 0.62 * u, 1 - 0.95 * u);
  }
  for (const d of DEB) {
    if (d.rest) continue;
    const p = d.m.position;
    d.v.y -= 9 * dt;
    d.v.multiplyScalar(1 - 0.4 * dt);
    p.addScaledVector(d.v, dt);
    d.m.rotation.x += d.w.x * dt;
    d.m.rotation.y += d.w.y * dt;
    d.m.rotation.z += d.w.z * dt;
    const fl = Math.hypot(p.x, p.z) < 2.4 ? 1.1 : 0.01;
    if (p.y < fl + 0.01 && d.v.y < 0) {
      p.y = fl + 0.01;
      d.rest = 1;
      d.m.rotation.set(-Math.PI / 2, 0, Math.random() * 6);
    }
  }
  blastLight.intensity *= Math.exp(-7 * dt);
  shake *= Math.exp(-6 * dt);
}
function burn(c) {
  const dk = new THREE.Color(0x262120),
    done = new Set(),
    fan = c.cat.userData.fan,
    inFan = (o) => {
      for (let p = o; p; p = p.parent) if (p === fan) return true;
      return false;
    },
    go = (r, w) =>
      r.traverse((o) => {
        if (o === c.cat.userData.spr) return;
        if (o.isMesh && o.material.color && !done.has(o.material) && !inFan(o)) {
          done.add(o.material);
          (c.burnOrig || (c.burnOrig = new Map())).has(o.material) ||
            c.burnOrig.set(o.material, o.material.color.getHex());
          o.material.color.lerp(dk, w);
        }
      });
  go(c.cat.userData.hg, 0.72);
  go(c.cat, 0.3);
}
function boom(c) {
  if (c.dead) return;
  say(c, "lose");
  c.dead = 1;
  sfx.boom();
  c.bm.visible = false;
  c.el.classList.add("dead");
  c.el.querySelector(".lv").innerHTML = ic.s("💀 out");
  const p = c.grp.localToWorld(V(0, 1.95, 0.8)),
    r = () => Math.random() - 0.5,
    rp = (k) => p.clone().add(V(r() * k, r() * k, r() * k));
  blastLight.position.copy(p);
  blastLight.intensity = 14;
  shake = 0.22;
  const fl = $("#flash");
  fl.classList.remove("go");
  void fl.offsetWidth;
  fl.classList.add("go");
  puff(fxT.fire, 1, p, V(0, 0, 0), 0.22, 0.5, 4.6, 1);
  puff(fxT.ring, 1, p, V(0, 0, 0), 0.45, 0.4, 5.5, 0.8);
  for (let i = 0; i < 16; i++)
    puff(
      fxT.fire,
      1,
      rp(0.4),
      V(r() * 3, r() * 3 + 1.5, r() * 3),
      0.5 + Math.random() * 0.5,
      0.8,
      1.8 + Math.random(),
      0.9,
      { fire: 1, drag: 2.5, spin: r() * 3 },
    );
  for (let i = 0; i < 22; i++)
    puff(
      fxT.smoke,
      0,
      rp(0.5),
      V(r() * 2.2, r() * 1.5 + 1.2, r() * 2.2),
      2 + Math.random() * 2.2,
      0.8,
      3 + Math.random() * 2,
      0.55,
      { g: 0.5, drag: 1.2, spin: r(), col: 0x3a3532 },
    );
  for (let i = 0; i < 46; i++)
    puff(
      fxT.fire,
      1,
      p,
      V(r(), r() * 0.9 + 0.3, r())
        .normalize()
        .multiplyScalar(4 + Math.random() * 7),
      0.5 + Math.random() * 0.7,
      0.14,
      0.04,
      1,
      { fire: 1, g: -9, drag: 0.6 },
    );
  const fan = c.cat.userData.fan;
  fan.visible = false;
  fan.updateWorldMatrix(true, false);
  const nh = c.hc ?? 8;
  for (let i = 0; i < nh; i++) {
    const m = new THREE.Mesh(FAN_G, mkFanMat());
    fan.localToWorld(m.position.set((i - (nh - 1) / 2) * 0.03, 0.18, 0));
    m.castShadow = true;
    scene.add(m);
    DEB.push({
      m,
      v: V(r() * 3, 3 + Math.random() * 3.5, r() * 3),
      w: V(r() * 16, r() * 16, r() * 16),
    });
  }
  burn(c);
}
const r2 = () => (Math.random() - 0.5) * 0.3;

function fallRoom(c) {
  const p = c.grp.position,
    l = Math.hypot(p.x, p.z) || 1,
    dx = p.x / l,
    dz = p.z / l;
  let t = 9;
  if (dx > 0.001) t = Math.min(t, (7.2 - p.x) / dx);
  if (dx < -0.001) t = Math.min(t, (-7.2 - p.x) / dx);
  if (dz > 0.001) t = Math.min(t, (7.8 - p.z) / dz);
  if (dz < -0.001) t = Math.min(t, (-5.9 - p.z) / dz);
  return Math.max(0, Math.min(2.5, t - 2.9));
}

function fall(c, dt) {
  const d = c.d || (c.d = { a: 0, em: 0 }),
    k = c.cat,
    sp = k.userData.spr,
    st = c.ch && c.ch.userData,
    ease = Math.min(1, dt * 6);
  d.a += dt;
  k.position.y += (SEAT_Y - k.position.y) * ease;
  k.userData.hg.rotation.z *= 1 - ease;
  if (d.a < 0.9) {
    const on = Math.floor(d.a / 0.15) % 2 === 1;
    if (sp) sp.material.color.setScalar(on ? 1 : 0.35);
    if (st && st.P) {
      st.bodyMat.emissiveIntensity = on ? 0.6 : 0.08;
      st.topMat.opacity = on ? 0.3 : 0.04;
      st.rimMat.opacity = on ? 0.8 : 0.2;
      st.glowMat.opacity = on ? 0.35 : 0.05;
      st.ringMat.opacity = on ? 0.45 : 0.08;
      st.beamMat.opacity = on ? 0.2 : 0;
    }
    return;
  }
  if (!d.off) {
    d.off = 1;
    seatDead(c);
    if (sp) {
      sp.material.color.setScalar(1);
      sp.material.opacity = 1;
    }
  }
  if (sp) sp.material.color.lerp(d.to || (d.to = new THREE.Color(0x77737f)), Math.min(1, dt * 2.5));
  if (d.a < 3 && (d.em -= dt) < 0) {
    d.em = 0.1;
    const p = k.userData.hg.getWorldPosition(V(0, 0, 0));
    p.x += r2() * 3;
    p.y += r2() * 3;
    p.z += r2() * 3;
    puff(holoTex().spark, 1, p, V(r2(), 0.9, r2()), 1.3, 0.22, 0.04, 0.9, { drag: 0.4 });
  }
}
function orbit() {
  spec.on = 1;
  spec.focus = null;
  spec.dragUntil = 0;
  $("#handWrap").style.display = "none";
  $("#bar").style.display = "none";
  resize();
  spec.yaw = Math.PI;
  spec.pit = -Math.atan(Math.abs(CAMP.shift) * Math.tan((camera.fov * Math.PI) / 360));
}

function winCam(c) {
  if (!c || !c.grp) return;
  spec.on = 1;
  spec.fl = 0;
  $("#handWrap").style.display = "none";
  $("#bar").style.display = "none";
  const gp = c.grp.position,
    out = Math.atan2(gp.x, gp.z),
    now = Math.atan2(camera.position.x, camera.position.z),
    o1 = out + 0.85,
    o2 = out - 0.85,
    pick = Math.abs(angN(o1 - now)) <= Math.abs(angN(o2 - now)) ? o1 : o2;
  spec.focus = new THREE.Vector3(gp.x, 1.38, gp.z);
  spec.base = spec.base0 = spec.yaw = pick;
  spec.cRing = 5.15;
  spec.ch = 2.5;
  spec.dragUntil = 0;
  winLight.position.set(gp.x, 3.1, gp.z);
  winLight.intensity = 1.5;
  resize();
}
const CONF = [0xff4fa3, 0x37e6ff, 0xffd25e, 0xb79cff, 0x7dff9a];
function confetti(c) {
  cfBurst(22);
}
function celebrate(c) {
  if (!c || c.win || c.dead) return;
  sfx.win();
  c.win = 1;
  c.cf = 0;
  c.el.classList.add("winner");
  c.el.querySelector(".lv").innerHTML = ic.s("👑 WINNER! 🎉");
}
function winMe() {
  if (!me || me.win || me.dead) return;
  winCam(me);
  me.grp.visible = true;
  me.el.style.display = "";
  celebrate(me);
  $("#msg").innerHTML = "You win!";
}

const WCOL = ["#E0106F", "#FFFFFF", "#FFB3D1", "#FF5CA8", "#B79CFF"],
  WNAME = ["Magenta", "White", "Light pink", "Pink", "Lilac"];
const look = V(0, 2.45, 0),
  TWS = [];
const ease = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
function tween(sec, fn) {
  return new Promise((res) => TWS.push({ t: 0, d: sec, fn, res }));
}
function twStep(dt) {
  for (let i = TWS.length - 1; i >= 0; i--) {
    const w = TWS[i];
    w.t += dt;
    const u = Math.min(1, w.t / w.d);
    w.fn(u);
    if (u >= 1) {
      TWS.splice(i, 1);
      w.res();
    }
  }
}
const wait = (sec) => tween(sec, () => {});
const SCS = 1.05,
  YC = 0.05;
const metalEnv = (() => {
  const c = cvs(512, 256, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#f6fbff");
    g.addColorStop(0.46, "#9fb4c8");
    g.addColorStop(0.5, "#262a40");
    g.addColorStop(1, "#c9d4e6");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    [
      [40, "#ff4fa3"],
      [200, "#37e6ff"],
      [330, "#ffffff"],
      [440, "#ffd25e"],
    ].forEach(([px, col]) => {
      const l = x.createLinearGradient(px - 28, 0, px + 28, 0);
      l.addColorStop(0, "rgba(255,255,255,0)");
      l.addColorStop(0.5, col);
      l.addColorStop(1, "rgba(255,255,255,0)");
      x.fillStyle = l;
      x.fillRect(px - 28, 0, 56, h * 0.6);
    });
  });
  const pm = new THREE.PMREMGenerator(renderer),
    r = pm.fromEquirectangular(new THREE.CanvasTexture(c)).texture;
  pm.dispose();
  return r;
})();
const COPPER = new THREE.MeshPhongMaterial({ color: 0xffb25e, emissive: 0x8a3d00, shininess: 80 });

function mkScissors() {
  const rig = new THREE.Group(),
    G = new THREE.Group();
  G.scale.setScalar(SCS);
  rig.add(G);
  const MT = new THREE.MeshStandardMaterial({
      color: 0x9aa8ba,
      metalness: 1,
      roughness: 0.28,
      envMap: metalEnv,
      envMapIntensity: 1.0,
    }),
    ED = new THREE.MeshStandardMaterial({
      color: 0xdfe7f2,
      metalness: 1,
      roughness: 0.12,
      envMap: metalEnv,
      envMapIntensity: 1.2,
    }),
    PL = new THREE.MeshStandardMaterial({
      color: 0xff4fa3,
      roughness: 0.22,
      metalness: 0.05,
      envMap: metalEnv,
      envMapIntensity: 0.7,
    }),
    GD = new THREE.MeshStandardMaterial({
      color: 0xffd25e,
      metalness: 0.9,
      roughness: 0.2,
      envMap: metalEnv,
      envMapIntensity: 1.2,
    });
  const bl = new THREE.Shape();
  bl.moveTo(-0.011, -0.014);
  bl.lineTo(0.024, -0.014);
  bl.bezierCurveTo(0.026, 0.04, 0.016, 0.1, 0.005, 0.158);
  bl.lineTo(-0.003, 0.16);
  bl.bezierCurveTo(-0.006, 0.1, -0.011, 0.04, -0.011, -0.014);
  const bg = new THREE.ExtrudeGeometry(bl, {
    depth: 0.0035,
    bevelEnabled: true,
    bevelThickness: 0.0011,
    bevelSize: 0.0011,
    bevelSegments: 2,
    curveSegments: 10,
  });
  bg.translate(0, 0, -0.00175);
  const A = [];
  [1, -1].forEach((sg) => {
    const pv = new THREE.Group(),
      pc = new THREE.Group();
    pc.scale.x = sg;
    pv.add(pc);
    pv.position.z = sg * 0.0031;
    pc.add(new THREE.Mesh(bg, MT));
    const ed = new THREE.Mesh(new THREE.BoxGeometry(0.0016, 0.158, 0.0046), ED);
    ed.position.set(0.0145, 0.078, 0);
    ed.rotation.z = 0.1125;
    pc.add(ed);
    pc.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3([
            V(0.004, -0.012, 0),
            V(0.014, -0.05, 0),
            V(0.034, -0.083, 0),
          ]),
          12,
          0.0075,
          8,
        ),
        PL,
      ),
    );
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.0095, 12, 28), PL);
    ring.position.set(0.041, -0.118, 0);
    ring.scale.set(0.88, 1.28, 1);
    ring.rotation.z = 0.28;
    pc.add(ring);
    const hl = new THREE.Mesh(
      new THREE.TorusGeometry(0.03, 0.0026, 6, 14, 1.1),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75 }),
    );
    hl.position.copy(ring.position);
    hl.scale.copy(ring.scale);
    hl.rotation.z = 1.5;
    pc.add(hl);
    G.add(pv);
    A.push(pv);
  });
  const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.0105, 0.0105, 0.016, 20), GD);
  pin.rotation.x = Math.PI / 2;
  G.add(pin);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.007, 12, 8), ED);
  cap.position.z = 0.0085;
  G.add(cap);
  rig.userData.A = A;
  return rig;
}
function prepWires(b) {
  if (b.userData.wm) return;
  const wm = [0, 1, 2, 3, 4].map(() => ({}));
  b.children.forEach((m) => {
    if (m.userData.wire === undefined || m.userData.proxy) return;
    if (m.userData.part === "core" || m.userData.part === "glow") {
      m.material = m.material.clone();
      wm[m.userData.wire][m.userData.part] = m.material;
    }
  });
  b.userData.wm = wm;
}

function cutWire(b, idx) {
  const px = b.children.find((m) => m.userData.proxy && m.userData.wire === idx),
    P = px.userData.pts.map((p) => V(p[0], p[1], p[2])),
    core = b.children.find((m) => m.userData.wire === idx && m.userData.part === "core"),
    glow = b.children.find((m) => m.userData.wire === idx && m.userData.part === "glow");
  core.visible = glow.visible = false;
  const half = (sub, pivot, out) => {
    const g = new THREE.Group(),
      cv = new THREE.CatmullRomCurve3(sub.map((p) => p.clone().sub(pivot))),
      a = new THREE.Mesh(new THREE.TubeGeometry(cv, sub.length * 3, 6.5, 8), core.material),
      c = new THREE.Mesh(new THREE.TubeGeometry(cv, sub.length * 3, 12, 8), glow.material);
    c.renderOrder = glow.renderOrder;
    g.add(a, c);
    const ei_ = out > 0 ? sub.length - 1 : 0,
      d =
        out > 0 ? sub[sub.length - 1].clone().sub(sub[sub.length - 2]) : sub[0].clone().sub(sub[1]);
    d.normalize();
    const cp = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.6, 12, 10), COPPER);
    cp.position.copy(sub[ei_]).sub(pivot).addScaledVector(d, 3);
    cp.quaternion.setFromUnitVectors(V(0, 1, 0), d);
    g.add(cp);
    g.position.copy(pivot);
    g.userData.wire = idx;
    g.userData.half = 1;
    b.add(g);
    return g;
  };
  const gA = half(P.slice(0, 21), P[0], 1),
    gB = half(P.slice(20), P[40], -1),
    dA = P[20].clone().sub(P[0]),
    dB = P[20].clone().sub(P[40]);
  const sgn = (d, def) => (Math.abs(d.x) < 40 ? def : -Math.sign(d.x)),
    sA = sgn(dA, 1),
    sB = sgn(dB, -1);
  tween(1.7, (u) => {
    const t = u * 1.7,
      f = 1 - Math.exp(-4.5 * t) * Math.cos(15 * t);
    gA.rotation.z = sA * 0.85 * f;
    gB.rotation.z = sB * 0.85 * f;
  });
}
function snipSparks(p) {
  const r = () => Math.random() - 0.5;
  puff(fxT.ring, 1, p, V(0, 0, 0), 0.22, 0.05, 0.4, 0.95);
  puff(fxT.fire, 1, p, V(0, 0, 0), 0.16, 0.06, 0.24, 1, { fire: 1 });
  for (let i = 0; i < 22; i++)
    puff(
      fxT.fire,
      1,
      p.clone().add(V(r() * 0.01, r() * 0.01, 0.02)),
      V(r() * 1.8, Math.random() * 1.6 + 0.2, r() * 1.6 + 0.3),
      0.35 + Math.random() * 0.4,
      0.05,
      0.012,
      1,
      { fire: 1, g: -5, drag: 0.5 },
    );
  blastLight.position.copy(p);
  blastLight.intensity = 2.2;
  shake = Math.max(shake, 0.05);
}
function sparkleAt(p) {
  const r = () => Math.random() - 0.5;
  for (let i = 0; i < 22; i++)
    puff(
      fxT.smoke,
      0,
      p.clone().add(V(r() * 0.1, r() * 0.1, 0.04)),
      V(r() * 1.6, 1 + Math.random() * 1.2, r() * 1.4),
      1.1 + Math.random() * 0.5,
      0.07,
      0.05,
      1,
      { col: CONF[i % 5], g: -3.5, drag: 0.6, spin: r() * 8 },
    );
}
async function wireGame() {
  if (!me || me.dead || wg.on || spec.on) {
    if (!wg.on) wg.busy = 0;
    return null;
  }
  const gen = ++wg.gen,
    ok = () => gen === wg.gen;
  wg.on = 1;
  wg.busy = 1;
  wg.cam = null;
  const B3 = me.bm,
    b = B3.userData.b,
    home = B3.position.clone(),
    cutW = me.cutW || (me.cutW = new Set());
  const wv = me.wires.shift();
  const defy = wv === "L" && KPL_SP.mine === "defier";
  if (defy) me.wires.unshift("L");
  const lethal = wv === "L" && !defy;
  prepWires(b);
  $("#handWrap").style.display = "none";
  $("#bar").style.display = "none";
  $("#tags").style.opacity = 0;
  resize();
  const lamp = wireLamp;
  lamp.intensity = 1.1;
  $("#msg").textContent = "Reaching for the bomb...";
  await tween(1, (u) => {
    const k = Math.max(0, (u - 0.4) / 0.6);
    B3.position.y = home.y + 0.16 * k;
    B3.scale.setScalar(1 + 0.15 * k);
  });
  if (!ok()) return;
  $("#msg").textContent = "Pick a wire to cut";
  const cutHist = WCOL.map((c, i) =>
    cutW.has(i) ? `<i style="background:${c}" class="cutdot"></i>` : "",
  ).join("");
  $("#wireTitle").innerHTML =
    "Which wire will you cut?" +
    (cutHist ? `<span class="whist">Already cut: ${cutHist}</span>` : "");
  [...$("#wireBtns").children].forEach((bt, i) => {
    bt.style.display = "";
    bt.classList.toggle("cut", cutW.has(i));
    bt.disabled = cutW.has(i);
  });
  $("#wirePick").style.display = "flex";
  G.deadline = Date.now() + 15000;
  lastRem = -1;
  const idx = await new Promise((res) => {
    wg.pickRes = res;
  });
  if (!ok()) return;
  wg.pickRes = null;
  if (window.__onWirePick) window.__onWirePick(idx);
  G.deadline = 0;
  room.classList.remove("danger");
  $("#timer").textContent = "—";
  $("#wirePick").style.display = "none";
  $("#msg").textContent = "Cutting...";
  B3.updateMatrixWorld(true);
  const px = b.children.find((m) => m.userData.proxy && m.userData.wire === idx),
    P = px.userData.pts.map((p) => V(p[0], p[1], p[2])),
    tgt = b.localToWorld(V(...px.userData.mid)),
    wm = b.userData.wm[idx];
  const pw = (p) => {
    wm.core.emissiveIntensity = 0.25 + 1.2 * p;
    wm.glow.opacity = 0.28 + 0.5 * p;
  };

  const tn = P[22].clone().sub(P[18]);
  let ax = V(-tn.y, tn.x, 0).normalize();
  if (-ax.x + 0.5 * ax.y < ax.x - 0.5 * ax.y) ax.negate();
  const th = Math.max(-1.3, Math.min(1.3, Math.atan2(-ax.x, ax.y))),
    back = V(Math.sin(th), -Math.cos(th), 0);

  const zd = camera.aspect < 1 ? 1.05 : 0.7,
    zb = tgt.z + zd;
  wg.cam = { pos: V(tgt.x, tgt.y + 0.02, zb), look: tgt.clone() };
  const rig = mkScissors();
  scene.add(rig);
  wg.objs.push(rig);
  const place = (cp, a, tilt) => {
    rig.rotation.set(tilt, 0, a);
    rig.updateMatrixWorld(true);
    const off = rig.localToWorld(V(0, YC * SCS, 0)).sub(rig.position);
    rig.position.copy(cp).sub(off);
  };
  const openA = (a) => {
    rig.userData.A[0].rotation.z = a;
    rig.userData.A[1].rotation.z = -a;
  };
  const qb = (a, c, d, e) => {
    const u = 1 - e;
    return V(
      u * u * a.x + 2 * u * e * c.x + e * e * d.x,
      u * u * a.y + 2 * u * e * c.y + e * e * d.y,
      u * u * a.z + 2 * u * e * c.z + e * e * d.z,
    );
  };
  const E2 = (u) => u * u * (3 - 2 * u),
    eo = (u) => 1 - Math.pow(1 - u, 3),
    ei = (u) => u * u * u;
  const hov = tgt.clone().addScaledVector(back, 0.14);
  hov.z += 0.035;
  const aim = tgt.clone();
  aim.z += 0.022;
  const st = hov.clone().add(V(0.9, -0.6, 0.35)),
    ct = hov.clone().add(V(0.45, -0.05, 0.45));
  place(st, th + 0.9, -0.3);
  openA(0.25);

  await tween(1.05, (u) => {
    const e = eo(u);
    place(qb(st, ct, hov, e), th + 0.9 * (1 - e), -0.3 + 0.05 * e);
    openA(0.28 + 0.14 * Math.sin(u * 16) * (1 - u));
    pw(0.4 * u);
  });
  if (!ok()) return;

  $("#msg").textContent = "Easy does it...";
  await tween(0.65, (u) => {
    const e = E2(u),
      cp = hov.clone().lerp(aim, e);
    cp.x += Math.sin(u * 10) * 0.004 * (1 - u);
    place(cp, th, -0.25);
    openA(0.3 + 0.38 * e);
    pw(0.4 + 0.3 * e);
  });
  if (!ok()) return;

  await tween(0.6, (u) => {
    const p = Math.sin(u * Math.PI * 6);
    B3.scale.setScalar(1.15 + 0.008 * p);
    wg.cam.pos.z = zb - 0.05 * E2(u);
    place(aim, th + 0.012 * p, -0.25);
    openA(0.68 + 0.025 * p);
    pw(0.7 + 0.3 * (0.5 + 0.5 * p));
  });
  if (!ok()) return;

  await tween(0.12, (u) => {
    openA(0.68 - 0.66 * u * u);
  });
  if (!ok()) return;
  openA(0.02);
  cutWire(b, idx);
  snipSparks(tgt);
  $("#msg").innerHTML = ic.s("✂ SNIP!");
  await tween(0.35, (u) => {
    const e = Math.sin(u * Math.PI);
    place(aim.clone().addScaledVector(back, 0.05 * e), th + 0.07 * e, -0.25);
    openA(0.02 + 0.34 * E2(u));
  });
  if (!ok()) return;
  await wait(0.35);
  if (!ok()) return;
  cutW.add(idx);

  $("#msg").textContent = "...";
  sfx.tick();
  await tween(REDUCE ? 0.2 : 1.05, (u) => {
    const p = Math.sin(u * Math.PI * 9);
    B3.scale.setScalar(1.15 + 0.012 * p);
    if (wg.cam) wg.cam.pos.z = zb + 0.1 * Math.sin(u * 5) * (1 - u);
    pw(0.3 + 0.6 * Math.abs(p) * 0.5);
  });
  if (!ok()) return;
  if (lethal) {
    $("#msg").textContent = "BOOM!";
    const bp = B3.localToWorld(V(0, 0.25, 0));
    puff(fxT.fire, 1, bp, V(0, 0, 0), 0.25, 0.5, 3.2, 1);
    puff(fxT.ring, 1, bp, V(0, 0, 0), 0.45, 0.4, 4.2, 0.8);
    scene.remove(rig);
    lamp.intensity = 0;
    wg.objs = [];
    wg.cam = null;
    B3.position.copy(home);
    B3.scale.setScalar(1);
    wg.on = 0;
    $("#tags").style.opacity = 1;
    me.grp.visible = true;
    me.el.style.display = "";
    boom(me);
    me.dead = true;
    orbit();
    return "dead";
  } else {
    cutW.add(idx);
    $("#msg").textContent = "Safe! The bomb did not go off";
    sparkleAt(tgt);
    await wait(1);
    if (!ok()) return;
    await tween(0.6, (u) => {
      const e = ei(u);
      place(
        aim
          .clone()
          .addScaledVector(back, 0.14 * e)
          .add(V(0.85 * e, -0.55 * e, 0.2 * e)),
        th + 0.8 * e,
        -0.25,
      );
      openA(0.38 * (1 - e));
    });
    if (!ok()) return;
    scene.remove(rig);
    lamp.intensity = 0;
    wg.objs = [];
    wg.cam = null;
    await tween(0.55, (u) => {
      B3.position.y = home.y + 0.16 * (1 - u);
      B3.scale.setScalar(1.15 - 0.15 * u);
    });
    if (!ok()) return;
    B3.position.copy(home);
    B3.scale.setScalar(1);
    wg.on = 0;
    wg.busy = 0;
    wg.settle = 0.9;
    $("#handWrap").style.display = "";
    $("#bar").style.display = "";
    $("#tags").style.opacity = 1;
    resize();
    $("#msg").textContent = defy
      ? "Death Defier! The bomb fizzles out — 1 wire left"
      : "Click! You're safe — " +
        me.wires.length +
        (me.wires.length == 1 ? " wire" : " wires") +
        " left";
    return "safe";
  }
}

function renderHand(anim) {
  const sc = $("#handScroll"),
    h = $("#hand"),
    keep = sc.scrollLeft;
  h.innerHTML = "";
  const n = hand.length,
    mid = (n - 1) / 2,
    CW = parseFloat(getComputedStyle($("#handWrap")).getPropertyValue("--cw")) || 112,
    PAD = Math.round(CW * 0.12),
    MINS = Math.round(CW * 0.55),
    MAXS = Math.round(CW * 0.77);
  const avail = sc.clientWidth || innerWidth,
    S = n > 1 ? Math.max(MINS, Math.min(MAXS, (avail - CW - 2 * PAD) / (n - 1))) : 0,
    W = (n - 1) * S + CW + 2 * PAD,
    ang = Math.min(2.6, 18 / Math.max(n, 1));
  h.style.width = W + "px";
  hand.forEach((k, i) => {
    const c = document.createElement("div");
    c.className =
      "card" +
      (sel.has(i) ? " selected" : "") +
      (anim ? " dealin" : "") +
      (i === popIdx && sel.has(i) ? " pop" : "") +
      (KPL_SP.pz === i ? " poisoned" : "") +
      (KPL_SP.dg === i ? " disguised" : "");
    c.style.setProperty("--n", i);
    c.style.setProperty("--c", i - mid);
    c.style.setProperty("--a", ang);
    c.style.setProperty("--x", PAD + i * S);
    c.style.background = `#fff url("${picOf(k)}") center/cover`;
    c.setAttribute("aria-label", TY(k) === G.target ? "Target card" : "Other card");
    c.onclick = () => {
      if (!G.myTurn) return;
      if (KPL_SP.pz === i && sel.has(i)) return;
      sel.has(i) ? sel.delete(i) : sel.size < 3 && sel.add(i);
      popIdx = sel.has(i) ? i : -1;
      sfx.pick();
      renderHand();
    };
    h.appendChild(c);
  });
  sc.scrollLeft = anim ? Math.max(0, (W - avail) / 2) : keep;
  popIdx = -1;
  updBtns();
}

const IDOLS = Object.keys(FACES);
const G = {
  rt: 0,
  P: [],
  T: 0,
  target: null,
  last: null,
  first: true,
  deadline: 0,
  myTurn: false,
  myRes: null,
  noLoss: 0,
  round: 0,
  over: false,
};
const ABORT = { abort: 1 };
const shuf = (a) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const DAILY = (() => {
  if (!/[?&]daily=1/.test(location.search)) return 0;
  const d = new Date();
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
})();
let dseed = 0;
const drnd = () => {
  dseed = (dseed * 1664525 + 1013904223) >>> 0;
  return dseed / 4294967296;
};
const shufD = (a) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(drnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const pname = (p) => {
  if (p.isMe) return "You";
  if (window.ONL && window.ONL.active) return PEOPLE[p.id][0];
  return (window.KPL_NAME && window.KPL_NAME[p.kd]) || PEOPLE[p.id][0];
};
const alivePs = () => G.P.filter((p) => !p.dead);
const holders = () => alivePs().filter((p) => p.hand.length > 0);

const mustLiar = (p) =>
  !!(
    G.last &&
    !G.first &&
    p.hand.length > 0 &&
    holders().length === 1 &&
    holders()[0] === p &&
    G.last.p !== p
  );
const nextAlive = (from, pred) => {
  const N = G.P.length,
    i = G.P.indexOf(from);
  for (let k = 1; k <= N; k++) {
    const q = G.P[(i + k) % N];
    if (!q.dead && (!pred || pred(q))) return q;
  }
  return null;
};

const DECK_SIZE = 50,
  TARGET_COUNT = 25;
function dealHands() {
  const al = alivePs(),
    t = DAILY
      ? ((dseed = (DAILY ^ 0x9e3779b9) >>> 0), IDOLS[Math.floor(drnd() * IDOLS.length)])
      : pick(IDOLS),
    others = IDOLS.filter((k) => k !== t),
    size = Math.max(DECK_SIZE, al.length * 8),
    deck = [];
  for (let i = 0; i < TARGET_COUNT; i++) deck.push(t);
  for (let i = 0; i < size - TARGET_COUNT; i++) deck.push(others[i % others.length]);
  if (DAILY) {
    dseed = (DAILY ^ Math.imul(G.round + 1, 2654435761)) >>> 0;
    shufD(deck);
  } else shuf(deck);
  nextSet();
  G.dealTarget = t;
  al.forEach((p) => {
    p.hand = deck.splice(0, 8);
  });
}
function setupGame() {
  G.P = [me, ...cats];
  G.P.forEach((p) => {
    p.isMe = p === me;
    p.dead = false;
    p.wires = shuf(["L", "S", "S", "S", "S"]);
    if (p.cutW) p.cutW.clear();
    if (!p.isMe) p.hand = [];
  });
  if (!Object.getOwnPropertyDescriptor(me, "hand"))
    Object.defineProperty(me, "hand", {
      get: () => hand,
      set: (v) => {
        hand = v;
      },
      configurable: true,
    });
  G.last = null;
  G.first = true;
  G.noLoss = 0;
  G.round = 0;
  G.over = false;
  G.myTurn = false;
  G.myRes = null;
  G.deadline = 0;
  G.T = 0;
  G.statDone = 0;
  clearClaims();
  dealHands();
}

function pickTarget() {
  if (G.dealTarget) return G.dealTarget;
  const cnt = {};
  alivePs().forEach((p) => p.hand.forEach((f) => (cnt[TY(f)] = (cnt[TY(f)] || 0) + 1)));
  let c = IDOLS.filter((k) => (cnt[k] || 0) >= 3);
  if (!c.length) {
    const mx = Math.max(0, ...Object.values(cnt));
    c = mx ? IDOLS.filter((k) => (cnt[k] || 0) === mx) : IDOLS;
  }
  return pick(c);
}
function setTarget(k) {
  G.target = k;
  THEME = k;
  $("#theme").innerHTML =
    `<b>Target</b><span class="tcard" style='background-image:url("${picOf(k)}")'></span>`;
}
function syncFan(c) {
  c.hc = Math.min(8, c.hand.length);
  fanLayout(c);
}

function preDeal() {
  cats.forEach((c) => {
    c.hc = 0;
    fanLayout(c);
  });
  G.P.forEach((q) => {
    if (q.dead) return;
    const t = ic.s(`🃏 0 · 🔌 ${q.wires.length}`);
    if (q.isMe) $("#stat").innerHTML = t;
    else q.el.querySelector(".lv").innerHTML = t;
  });
}
function updTag(p) {
  const w = p.wires.length;
  const cd = p.hand.length ? `🃏 ${p.hand.length}` : "✅ safe";
  if (p.isMe) {
    $("#stat").innerHTML = ic.s(p.dead ? "💀 out" : `${cd} · 🔌 ${w}`);
    return;
  }
  if (!p.dead) p.el.querySelector(".lv").innerHTML = ic.s(`${cd} · 🔌 ${w}`);
}
function updAll() {
  G.P.forEach(updTag);
}

function renderClaims() {
  const box = $("#claims");
  if (!box) return;
  box.innerHTML = "";
  (G.claims || []).slice(-5).forEach((c) => {
    const el = document.createElement("span");
    el.className = "ch" + (c.kind ? " " + c.kind : "");
    const b = document.createElement("b");
    b.textContent = c.who;
    el.appendChild(b);
    el.appendChild(document.createTextNode(" " + c.what));
    box.appendChild(el);
  });
  fitClaims();
}

function fitClaims() {
  const box = $("#claims"),
    st = $("#stat");
  if (!box || !st) return;

  const beside = box.offsetLeft >= st.offsetLeft + st.offsetWidth;
  const limit = beside ? 56 : st.offsetTop + st.offsetHeight + 8;
  while (box.children.length > 1 && box.offsetTop < limit) box.firstChild.remove();
}
addEventListener("resize", () => setTimeout(renderClaims, 300));
function addClaim(who, what, kind) {
  if (!G.claims) G.claims = [];
  G.claims.push({ who, what, kind });
  if (G.claims.length > 12) G.claims.shift();
  renderClaims();
}
function clearClaims() {
  G.claims = [];
  renderClaims();
}
let peek = false;
$("#peekBtn").onclick = () => {
  peek = !peek;
  sfx.pick();
  updBtns();
};
function updBtns() {
  const can = G.myTurn && !G.over && !me.dead;
  $("#bar").classList.toggle("myturn", !!can);
  {
    const wait = !G.myTurn && !G.over && !me.dead;
    if (!wait) peek = false;
    $("#bar").classList.toggle("waiting", wait);
    $("#handWrap").classList.toggle("facedown", wait && !peek);
    $("#handWrap").classList.toggle("viewonly", wait);
    $("#peekBtn span").textContent = peek ? "Hide" : "Show";
    $("#peekBtn").setAttribute("aria-pressed", peek);
  }
  {
    const sp = $("#playBtn span");
    if (sp) sp.textContent = sel.size ? "Play " + sel.size + "/3" : "Play";
  }
  $("#playBtn").disabled = !(can && sel.size && hand.length && !mustLiar(me));
  $("#liarBtn").disabled = !(can && G.last && !G.first);
}
function setTurn() {
  const p = G.P[G.T];
  if (!p) return;
  (me ? cats.concat([me]) : cats).forEach((c) => c.el.classList.toggle("turn", c === p));
  const prev = turn;
  turn = p.isMe ? cats.length : cats.indexOf(p);
  const c = p.isMe ? me : cats[turn];
  if (c && c.ch && prev !== turn) {
    const hp = c.grp.localToWorld(V(0, 0.35, 0)),
      P = HOLO[c.kd] || HOLO.mint;
    for (let i = 0; i < 4; i++) {
      const a = Math.random() * 6.283;
      puff(
        fxT.ring,
        1,
        hp.clone().add(V(Math.cos(a) * 0.55, 0.05 + Math.random() * 0.35, Math.sin(a) * 0.55)),
        V(0, 0.55, 0),
        0.5,
        0.08,
        0.3,
        0.55,
        { col: P.main },
      );
    }
  }
}

function myAction() {
  return new Promise((res) => {
    G.myRes = res;
    G.myTurn = true;
    updBtns();
    yourTurn();
    $("#msg").textContent = G.first
      ? "You go first — pick 1 to 3 cards"
      : mustLiar(me)
        ? "You're the only one with cards — LIAR! is your only move"
        : "Your turn — play 1-3 cards or call LIAR!";
  });
}
function finishMy(a) {
  const r = G.myRes;
  if (!r) return;
  room.classList.remove("danger");
  G.myRes = null;
  G.myTurn = false;
  updBtns();
  r(a);
}
function autoAct() {
  if (G.last && !G.first && (mustLiar(me) || G.last.p.hand.length === 0))
    finishMy({ type: "liar" });
  else if (hand.length) finishMy({ type: "play", idx: [Math.floor(Math.random() * hand.length)] });
  else finishMy({ type: "liar" });
}

function botAction(p) {
  const h = p.hand,
    tg = G.target,
    L = G.last,
    PS = persOf(p);
  if (mustLiar(p)) return { type: "liar" };
  if (L && !G.first) {
    if (!h.length) return { type: "liar" };
    const prev = L.cards.length,
      mine = h.filter((f) => TY(f) === tg).length;
    const pr = 0.12 + 0.16 * (prev - 1) + 0.06 * mine + (L.p.hand.length === 0 ? 0.25 : 0);
    if (Math.random() < Math.min(0.85, pr * PS.liar)) return { type: "liar" };
  }
  const real = [],
    fake = [];
  h.forEach((f, i) => (TY(f) === tg ? real : fake).push(i));
  const m = 1 + Math.floor(Math.pow(Math.random(), PS.pw) * Math.min(3, h.length));
  let idx;
  if (real.length && (!fake.length || Math.random() < PS.real))
    idx = shuf(real.slice()).slice(0, m);
  else {
    idx = shuf(fake.slice()).slice(0, m);
    if (idx.length < m && real.length)
      idx = idx.concat(shuf(real.slice()).slice(0, m - idx.length));
  }
  return { type: "play", idx: idx.sort((a, b) => a - b) };
}
async function doPlay(p, idx) {
  const cards = idx.map((i) => p.hand[i]);
  p.hand = p.hand.filter((_, i) => !idx.includes(i));
  if (p.isMe) {
    sel.clear();
    renderHand();
  } else syncFan(p);
  updTag(p);
  G.last = { p, cards };
  G.first = false;
  $("#msg").textContent =
    pname(p) +
    " played " +
    cards.length +
    (cards.length == 1 ? " card" : " cards") +
    " — all claimed to be Target";
  if (!p.isMe) emote(p, p.hand.length <= 2 ? "😰" : Math.random() < 0.3 ? "😏" : "");
  addClaim(pname(p), "claimed " + cards.length + (cards.length == 1 ? " card" : " cards"));
  if (!p.isMe) {
    sfx.blip(p.kd);
    say(p, "play");
  }
  await layCards(p.isMe ? "me" : p, cards);
}

async function bombCheck(p) {
  tension(true);
  p.tense = true;
  emote(p, "😨");
  try {
    if (p.isMe) {
      const r = await wireGame();
      updTag(p);
      if (r === "safe") {
        sfx.safe();
        cfBurst(10);
      }
      return r === "dead";
    }
    $("#msg").textContent = pname(p) + (p.isMe ? " are" : " is") + " cutting a wire...";
    await wait(1.4);
    const lethal = p.wires.shift() === "L";
    if (lethal) {
      $("#msg").textContent = "BOOM! " + pname(p) + " blew up!";
      boom(p);
      p.dead = true;
      await wait(2.2);
    } else {
      $("#msg").textContent =
        "Click! " +
        (p.isMe ? "You're" : pname(p) + " is") +
        " safe (" +
        p.wires.length +
        (p.wires.length == 1 ? " wire" : " wires") +
        " left)";
      sfx.safe();
      cfBurst(10);
      emote(p, "😅");
      updTag(p);
      await wait(1.6);
    }
    return lethal;
  } finally {
    tension(false);
    p.tense = false;
  }
}

async function sureBoom(p) {
  tension(true);
  p.tense = true;
  emote(p, "😨");
  try {
    $("#msg").textContent = pname(p) + " ran out of cards — and it was a lie!";
    await wait(1.4);
    if (G.defyNow) {
      $("#msg").textContent = "The bomb was about to go off...";
      await wait(1.2);
      return false;
    }
    $("#msg").textContent = "BOOM! " + pname(p) + " blew up!";
    if (p.isMe) {
      me.grp.visible = true;
      me.el.style.display = "";
      $("#tags").style.opacity = 1;
      boom(me);
      me.dead = true;
      orbit();
    } else {
      boom(p);
      p.dead = true;
    }
    await wait(2.2);
    return true;
  } finally {
    tension(false);
    p.tense = false;
  }
}

async function resolveLiar(acc) {
  const L = G.last,
    tgt = L.p,
    lie = L.cards.some((c) => TY(c) !== G.target);
  $("#msg").textContent =
    pname(acc) + ": LIAR! Revealing " + (tgt.isMe ? "your" : pname(tgt) + "'s") + " cards...";
  emote(acc, "😠");
  emote(tgt, "😰");
  if (acc) acc.acc = 1;
  if (tgt) tgt.acc = 2;
  await liarFX(acc, tgt);
  await revealLast();
  if (acc) acc.acc = 0;
  if (tgt) tgt.acc = 0;
  $("#msg").textContent = lie
    ? pname(tgt) + (tgt.isMe ? " were lying!" : " lied!")
    : "It was true — " + pname(acc) + (acc.isMe ? " were" : " was") + " wrong!";
  addClaim(pname(acc), "called LIAR on " + pname(tgt), lie ? "lie" : "true");
  addClaim(pname(tgt), lie ? "was lying!" : "told the truth", lie ? "lie" : "true");
  if (lie) emote(tgt, "😬");
  else {
    emote(tgt, "😎");
    emote(acc, "🥶");
  }
  say(acc, "call");
  say(tgt, lie ? "lose" : "smug");
  await wait(1.4);
  const sure = lie && !tgt.hand.length;
  const dead = sure ? await sureBoom(tgt) : await bombCheck(lie ? tgt : acc);
  if (!dead && lie) G.noLoss++;
  else G.noLoss = 0;
  G.last = null;
  return lie ? tgt : acc;
}
async function suddenDeath() {
  G.noLoss = 0;
  $("#msg").innerHTML = ic.s("⚡ SUDDEN DEATH! Every survivor is missing a safe wire");
  alivePs().forEach((p) => {
    if (p.wires.length > 1) {
      const ss = p.wires.map((w, i) => (w === "S" ? i : -1)).filter((i) => i >= 0);
      if (ss.length) p.wires.splice(pick(ss), 1);
    }
  });
  updAll();
  await wait(2.8);
}

const easeBack = (u) => 1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2);
const sfxTry = (n) => {
  try {
    sfx[n]();
  } catch (_) {}
};

async function seatIntro(rt) {
  const ok = () => rt === G.rt;
  $("#handWrap").style.display = "none";
  $("#bar").style.display = "none";
  sel.clear();
  look.set(0, CAMP.y, 0);
  camera.position.copy(CAMP);
  $("#msg").textContent = "Players are taking their seats...";
  drawDg(null);
  const parts = (c) => [c.cat, c.ch].filter(Boolean);
  cats.forEach((c) => {
    parts(c).forEach((o) => {
      o.userData.s0 = o.userData.s0 || o.scale.x;
      o.visible = false;
    });
    c.el.style.opacity = 0;
  });
  await wait(0.6);
  for (const c of cats) {
    if (!ok()) return;
    parts(c).forEach((o) => (o.visible = true));
    c.el.style.opacity = 1;
    sfxTry("pick");
    tween(0.4, (u) =>
      parts(c).forEach((o) => o.scale.setScalar(o.userData.s0 * Math.max(0.01, easeBack(u)))),
    );
    await wait(0.45);
  }
  await wait(0.5);
  cats.forEach((c) => (c.el.style.opacity = ""));
}

async function bombsOn(rt) {
  const ok = () => rt === G.rt,
    bs = [me.bm, ...cats.map((c) => c.bm)].filter(Boolean);
  $("#msg").textContent = "Turning on the bombs...";
  for (const b of bs) {
    if (!ok()) return;
    sfxTry("tick");
    tween(0.3, (u) => b.scale.setScalar(1 + 0.14 * Math.sin(Math.PI * u)));
    await wait(0.18);
  }
  for (const v of [20, null, 20, null, 20]) {
    if (!ok()) return;
    drawDg(v);
    await wait(0.14);
  }
  await wait(0.4);
}

async function targetShow(rt, fast) {
  const ok = () => rt === G.rt,
    sg = seats,
    t = G.dealTarget || pickTarget(),
    spinT = 5,
    hold = 3,
    turns = 6,
    Y = 2.1,
    Y0 = 1.2,
    mats = mkFanMat(),
    g = new THREE.Group(),
    mesh = new THREE.Mesh(FAN_G, mats);
  const done = () => {
    sg.remove(g);
    return false;
  };
  $("#handWrap").style.display = "none";
  $("#bar").style.display = "none";
  $("#msg").textContent = "Choosing the Target...";
  mesh.castShadow = true;
  g.add(mesh);
  g.position.set(0, Y0, 0);
  g.scale.setScalar(0.01);
  sg.add(g);

  await tween(0.45, (u) => {
    const e = ease(u);
    g.position.y = Y0 + (Y - Y0) * e;
    g.scale.setScalar(Math.max(0.01, 3 * e));
  });
  if (!ok()) return done();
  sfxTry("tick");

  const end = turns * Math.PI * 2;
  await tween(spinT, (u) => {
    g.rotation.y = end * (1 - Math.pow(1 - u, 3));
    g.position.y = Y + Math.sin(u * 12) * 0.03 * (1 - u);
  });
  if (!ok()) return done();

  const fm = cardMats(t)[2];
  mesh.material = [mats[0], mats[1], mats[2], mats[3], fm, fm];
  g.rotation.y = 0;
  setTarget(t);
  $("#msg").textContent = "Target card!";
  sfxTry("pick");
  await tween(0.35, (u) => g.scale.setScalar(3 + 0.7 * Math.sin(Math.PI * u) + 0.3 * u));
  if (!ok()) return done();
  await tween(hold, (u) => {
    g.rotation.y = Math.sin(u * Math.PI * 2) * 0.3;
    g.position.y = Y + Math.sin(u * Math.PI * 4) * 0.025;
  });
  if (!ok()) return done();
  await tween(0.35, (u) => {
    const e = ease(u);
    g.position.y = Y - (Y - Y0) * e;
    g.scale.setScalar(Math.max(0.01, 3.3 * (1 - e)));
  });
  done();
}
async function newRound(starter) {
  const rt = G.rt,
    chk = () => {
      if (rt !== G.rt) throw ABORT;
    };
  if (G.round >= 1) {
    preDeal();

    $("#msg").textContent = "Next round starting...";
    await wait(3);
    chk();
  }
  G.round++;
  G.last = null;
  G.first = true;
  G.deadline = 0;
  await sweepDebris();
  chk();
  clearTable();
  $("#theme").innerHTML = '<b>Target</b><span class="tcard"></span>';
  if (G.noLoss >= 3) {
    await suddenDeath();
    chk();
  }
  if (G.round > 1) {
    G.P.forEach((p) => {
      if (p.dead && !p.isMe) p.hand = [];
    });
    dealHands();
    await targetShow(rt, true);
    chk();
    await dealIntro(true);
    chk();
  }
  setTarget(pickTarget());
  const s = !starter.dead ? starter : nextAlive(starter);
  G.T = G.P.indexOf(s);
  updAll();
}
async function gameLoop(rt) {
  const chk = (v) => {
    if (rt !== G.rt) throw ABORT;
    return v;
  };
  await newRound(pick(alivePs()));
  chk();
  while (!G.over) {
    if (alivePs().length <= 1) break;
    const p = G.P[G.T];
    if (!holders().length) {
      const st = G.last ? G.last.p : G.P[G.T];
      G.last = null;
      await newRound(st);
      chk();
      continue;
    }
    if (p.dead || !p.hand.length) {
      G.T = (G.T + 1) % G.P.length;
      continue;
    }
    setTurn();
    G.deadline = Date.now() + 20000;
    let act;
    if (p.isMe) {
      act = chk(await myAction());
    } else {
      const tt = persOf(p).t;
      const lo = Math.max(tt[0], 2),
        hi = Math.max(tt[1], lo + 1);
      await wait(lo + Math.random() * (hi - lo));
      chk();
      act = botAction(p);
    }
    G.myTurn = false;
    updBtns();
    if (act.type === "play") {
      await doPlay(p, act.idx);
      chk();
      G.T = (G.T + 1) % G.P.length;
      await wait(1.2);
      chk();
    } else {
      const starter = await resolveLiar(p);
      chk();
      if (alivePs().length <= 1) break;
      await newRound(starter);
      chk();
    }
  }
  chk();
  finishGame();
}
function finishGame() {
  G.over = true;
  G.myTurn = false;
  G.deadline = 0;
  updBtns();
  const w = alivePs()[0];
  if (!G.statDone) {
    G.statDone = 1;
    const st = loadStats();
    st.g++;
    if (w && w.isMe) {
      st.w++;
      st.st++;
      st.best = Math.max(st.best || 0, st.st);
    } else st.st = 0;
    saveStats(st);
  }
  showResult(w);
  if (!w) return;
  if (w.isMe) winMe();
  else {
    celebrate(w);
    winCam(w);
    $("#msg").textContent = pname(w) + " is the last one standing — wins!";
  }
  $("#timer").textContent = "—";
}
function startGame() {
  const rt = ++G.rt;
  wg.gen++;
  resetPickState();
  TS = 1;
  tension(false);
  room.classList.remove("danger");
  room.classList.add("intro");
  sel.clear();
  setupGame();
  updAll();
  preDeal();
  $("#theme").innerHTML = '<b>Target</b><span class="tcard"></span>';
  (async () => {
    try {
      await (window.__playGate || 0);
      if (rt !== G.rt) return;
      await seatIntro(rt);
      if (rt !== G.rt) return;
      await bombsOn(rt);
      if (rt !== G.rt) return;
      await targetShow(rt, false);
      if (rt !== G.rt) return;
      room.classList.remove("intro");
      await dealIntro();
      if (rt !== G.rt) return;
      await gameLoop(rt);
    } catch (e) {
      if (e !== ABORT) console.error(e);
    }
  })();
}

$("#playBtn").onclick = () => {
  if (!G.myTurn || !G.myRes || !sel.size) return;
  finishMy({ type: "play", idx: [...sel].sort((a, b) => a - b) });
};
$("#liarBtn").onclick = () => {
  if (!G.myTurn || !G.myRes || !G.last || G.first) return;
  finishMy({ type: "liar" });
};
let lastRem = -1;
setInterval(() => {
  if (PAUSED || G.over || !G.deadline) return;
  const rem = Math.max(0, Math.ceil((G.deadline - Date.now()) / 1000));
  const mine = !!(G.myTurn || wg.pickRes);
  room.classList.toggle("danger", mine && rem > 0 && rem <= 5);
  if (rem !== lastRem) {
    lastRem = rem;
    if (mine && rem > 0 && rem <= 5) sfx.tick();
    $("#timer").textContent = rem + "s";
    drawDg(rem);
    $("#timer").dataset.low = rem <= 5;
  }
  if (rem <= 0 && G.myTurn && G.myRes) autoAct();
  else if (rem <= 0 && wg.pickRes) autoWire();
}, 250);

function autoWire() {
  const f = wg.pickRes;
  if (!f) return;
  const free = WCOL.map((_, i) => i).filter((i) => !(me.cutW && me.cutW.has(i)));
  if (!free.length) return;
  wg.pickRes = null;
  $("#msg").textContent = "Time's up — cutting a wire for you!";
  f(free[Math.floor(Math.random() * free.length)]);
}
WCOL.forEach((c, i) => {
  const bt = document.createElement("button"),
    mark = ["M", "W", "P", "K", "L"][i],
    ink = i === 1 || i === 2 ? "#5b2a45" : "#fff";
  bt.style.background = c;
  bt.style.color = ink;
  bt.textContent = mark;
  bt.title = WNAME[i] + " (" + mark + ")";
  bt.setAttribute("aria-label", WNAME[i] + " wire");
  bt.onclick = () => {
    if (wg.pickRes && !(me.cutW && me.cutW.has(i))) {
      const f = wg.pickRes;
      wg.pickRes = null;
      f(i);
    }
  };
  $("#wireBtns").appendChild(bt);
});
const rc = new THREE.Raycaster();
$("#gl").addEventListener("pointerdown", (e) => {
  if (!wg.pickRes || !me) return;
  const r = $("#gl").getBoundingClientRect(),
    P = ROT ? LP(e) : { x: e.clientX - r.left, y: e.clientY - r.top },
    RWd = ROT ? RWc : r.width,
    RHd = ROT ? RHc : r.height;
  rc.setFromCamera(new THREE.Vector2((P.x / RWd) * 2 - 1, -(P.y / RHd) * 2 + 1), camera);
  const h = rc.intersectObjects(
    me.bm.userData.b.children.filter(
      (m) => m.userData.proxy && !(me.cutW && me.cutW.has(m.userData.wire)),
    ),
    false,
  )[0];
  if (h) {
    const f = wg.pickRes;
    wg.pickRes = null;
    f(h.object.userData.wire);
  }
});
{
  const g = $("#gl");
  g.style.touchAction = "none";
  let dp = null;
  g.addEventListener("pointerdown", (e) => {
    if (spec.on && !wg.on) {
      {
        const P = ROT ? LP(e) : { x: e.clientX, y: e.clientY };
        dp = { id: e.pointerId, x: P.x, y: P.y };
      }
      try {
        g.setPointerCapture(e.pointerId);
      } catch (_) {}
    }
  });
  g.addEventListener("pointermove", (e) => {
    if (!dp || e.pointerId !== dp.id) return;
    const P = ROT ? LP(e) : { x: e.clientX, y: e.clientY };
    if (spec.focus) {
      spec.base = Math.max(
        spec.base0 - 1.15,
        Math.min(spec.base0 + 1.15, spec.base + (P.x - dp.x) * 0.006),
      );
      spec.ch = Math.max(1.7, Math.min(3.4, spec.ch + (P.y - dp.y) * 0.004));
      spec.dragUntil = Date.now() + 4000;
      spec.yaw = spec.base;
    } else {
      const py = flPit();
      spec.yaw = Math.max(Math.PI - 1.2, Math.min(Math.PI + 1.2, spec.yaw + (P.x - dp.x) * 0.006));
      spec.pit = Math.max(py - 0.5, Math.min(py + 0.6, spec.pit + (P.y - dp.y) * 0.006));
    }
    dp.x = P.x;
    dp.y = P.y;
  });
  const up = (e) => {
    if (dp && e.pointerId === dp.id) dp = null;
  };
  g.addEventListener("pointerup", up);
  g.addEventListener("pointercancel", up);
}
addEventListener("resize", resize);
try {
  new ResizeObserver(() => resize()).observe(room);
} catch (_) {}
let _rh;
addEventListener("resize", () => {
  clearTimeout(_rh);
  _rh = setTimeout(() => {
    try {
      renderHand(false);
    } catch (_) {}
  }, 160);
});

let PAUSED = false,
  pauseAt = 0,
  sndOn = KPL_LS.get("kpl_snd", "1") !== "0";
function sndLbl() {
  $("#pSnd").textContent = sndOn ? "Sound: On" : "Sound: Off";
}
$("#snd").addEventListener("click", () => {
  sndOn = !sndOn;
  KPL_LS.set("kpl_snd", sndOn ? "1" : "0");
  sndLbl();
});
function setPause(on) {
  if (on === PAUSED) return;
  if (on && (G.over || $("#resultUI").classList.contains("show"))) return;
  PAUSED = on;
  if (on) {
    pauseAt = Date.now();
    sndLbl();
    pmark();
    $("#pauseUI").classList.add("show");
  } else {
    if (G.deadline) G.deadline += Date.now() - pauseAt;
    $("#pauseUI").classList.remove("show");
  }
}

function resetPickState() {
  wg.pickRes = null;
  G.deadline = 0;
  room.classList.remove("danger");
  $("#wirePick").style.display = "none";
  $("#timer").textContent = "—";
}
function leaveGame() {
  if (typeof window.goMenu === "function") {
    G.rt++;
    wg.gen++;
    resetPickState();
    PAUSED = false;
    $("#pauseUI").classList.remove("show");
    $("#resultUI").classList.remove("show");
    window.goMenu();
  } else location.reload();
}
function showResult(w) {
  const rt = G.rt;
  setTimeout(() => {
    if (rt !== G.rt || !G.over) return;
    const win = !!(w && w.isMe),
      st = loadStats();
    $("#rTag").textContent = win ? "Winner" : "Game Over";
    $("#rTitle").textContent = win ? "You win!" : w ? pname(w) + " wins!" : "No winner";
    $("#rSub").textContent = win
      ? "Last one standing."
      : me.dead
        ? "You blew up this time. Try again!"
        : "Better luck next time!";
    $("#rRounds").textContent = G.round;
    $("#rRec").textContent = st.w + "W / " + st.g + "G";
    $("#rStreakLbl").textContent = st.st > 1 ? "Streak" : "Best streak";
    $("#rStreak").textContent = st.st > 1 ? st.st : st.best || 0;
    const box = document.querySelector("#resultUI .box");
    if (box) box.classList.toggle("isWin", win);
    $("#resultUI").classList.add("show");
  }, 2200);
}

function loadStats() {
  try {
    return Object.assign(
      { g: 0, w: 0, st: 0, best: 0 },
      JSON.parse(KPL_LS.get("kpl_stats", "{}") || "{}"),
    );
  } catch (_) {
    return { g: 0, w: 0, st: 0, best: 0 };
  }
}
function saveStats(s) {
  KPL_LS.set("kpl_stats", JSON.stringify(s));
}
function toast(msg) {
  const t = $("#toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove("show"), 1900);
}
window.__toast = toast;
function yourTurn() {
  const e = $("#yourTurn");
  e.classList.remove("go");
  void e.offsetWidth;
  e.classList.add("go");
  const tr = KPL_SET.v.turn;
  if (tr === "sound" || tr === "both") sfx.pick();
  if (tr === "vibe" || tr === "both") KPL_vibRaw([60, 40, 60]);
}
$("#pauseBtn").onclick = () => {
  if (G.over && !$("#resultUI").classList.contains("show")) {
    $("#resultUI").classList.add("show");
    return;
  }
  setPause(true);
};
$("#pResume").onclick = () => setPause(false);
const rClose = $("#rClose");
if (rClose) rClose.onclick = () => $("#resultUI").classList.remove("show");
$("#resultUI").addEventListener("click", (e) => {
  if (e.target === e.currentTarget) $("#resultUI").classList.remove("show");
});
$("#pSnd").onclick = () => $("#snd").click();
$("#pLeave").onclick = leaveGame;
$("#rAgain").onclick = () => {
  $("#resultUI").classList.remove("show");
  PAUSED = false;
  turn = 0;
  build();
  startGame();
};
$("#rMenu").onclick = leaveGame;
document.addEventListener("visibilitychange", () => {
  if (document.hidden && !window.__inMenu && !(window.ONL && window.ONL.active)) setPause(true);
});

function pmark() {
  document
    .querySelectorAll("#pRow button")
    .forEach((b) => b.classList.toggle("on", +b.dataset.n === n));
}
document.querySelectorAll("#pRow button").forEach(
  (b) =>
    (b.onclick = () => {
      const k = +b.dataset.n;
      if (k === n) return;
      n = k;
      PAUSED = false;
      $("#pauseUI").classList.remove("show");
      $("#resultUI").classList.remove("show");
      turn = 0;
      build();
      startGame();
    }),
);
$("#specLeave").onclick = leaveGame;

const FL_IDLE = 3500;
let flDrag = null,
  flT = 0,
  flR = 0;
const flPit = () => -Math.atan(Math.abs(CAMP.shift) * Math.tan((camera.fov * Math.PI) / 360));
function flRecenter() {
  spec.yaw = Math.PI;
  spec.pit = flPit();
  clearTimeout(flR);
  flR = setTimeout(() => {
    spec.fl = 0;
  }, 800);
}
{
  const g = $("#gl"),
    pt = (e) => (ROT ? LP(e) : { x: e.clientX, y: e.clientY });
  g.addEventListener("pointerdown", (e) => {
    if (spec.on || wg.on || PAUSED) return;
    flDrag = { id: e.pointerId, x: 0, y: 0, s: pt(e), go: 0 };
    clearTimeout(flT);
  });
  g.addEventListener("pointermove", (e) => {
    if (!flDrag || e.pointerId !== flDrag.id || spec.on || wg.on) return;
    const P = pt(e);
    if (!flDrag.go) {
      if (Math.hypot(P.x - flDrag.s.x, P.y - flDrag.s.y) < 8) return;
      flDrag.go = 1;
      clearTimeout(flR);
      if (!spec.fl) {
        spec.fl = 1;
        spec.yaw = Math.PI;
        spec.pit = flPit();
      }
      flDrag.x = P.x;
      flDrag.y = P.y;
      try {
        g.setPointerCapture(e.pointerId);
      } catch (_) {}
      return;
    }
    const py = flPit();
    spec.yaw = Math.max(
      Math.PI - 1.2,
      Math.min(Math.PI + 1.2, spec.yaw + (P.x - flDrag.x) * 0.006),
    );
    spec.pit = Math.max(py - 0.5, Math.min(py + 0.6, spec.pit + (P.y - flDrag.y) * 0.006));
    flDrag.x = P.x;
    flDrag.y = P.y;
  });
  const end = (e) => {
    if (!flDrag || e.pointerId !== flDrag.id) return;
    const was = flDrag.go;
    flDrag = null;
    if (was) {
      clearTimeout(flT);
      flT = setTimeout(flRecenter, FL_IDLE);
    }
  };
  g.addEventListener("pointerup", end);
  g.addEventListener("pointercancel", end);
}
setInterval(() => {
  if (spec.fl && (spec.on || wg.on)) {
    spec.fl = 0;
    clearTimeout(flT);
    clearTimeout(flR);
  }
  const bar = $("#specBar");
  bar.style.display = spec.on && (spec.focus || !G.over) ? "flex" : "none";
  const chip = bar.querySelector(".chip");
  if (chip)
    chip.textContent = spec.focus
      ? "Winner cam · drag to look"
      : "Spectating · drag to look around";
}, 200);

const PERS = [
  { liar: 1.5, real: 0.5, pw: 1.2, t: [1.8, 3.2] },
  { liar: 0.8, real: 0.3, pw: 0.7, t: [0.9, 1.8] },
  { liar: 0.6, real: 0.8, pw: 1.8, t: [2.2, 3.6] },
  { liar: 1.1, real: 0.5, pw: 0.6, t: [0.6, 1.4] },
  { liar: 1, real: 0.55, pw: 1, t: [1.2, 2.4] },
];
const persOf = (p) => PERS[(p.id || 0) % PERS.length];

let SEAT = [0, 1, 2, 3, 4];

const cleanName = (v) =>
  String(v || "")
    .replace(/[<>&"'`]/g, "")
    .trim()
    .slice(0, 12);
let MYNAME = "";
MYNAME = cleanName(KPL_LS.get("kpl_name", ""));
$("#pName").value = MYNAME;
$("#pName").addEventListener("input", (e) => {
  MYNAME = cleanName(e.target.value);
  KPL_LS.set("kpl_name", MYNAME);
  if (me && me.el) me.el.querySelector(".nm").textContent = MYNAME || "You";
});

(() => {
  const ch = $("#lastPlay");
  if (ch) {
    ch.style.display = "none";
    ch.dataset.k = "";
  }
})();

let hwSi = 0,
  hwBuilt = false;
function hwBuild() {
  if (hwBuilt) return;
  const src = document.querySelectorAll("#mainMenu #slides .slide"),
    box = $("#hwSlides"),
    dots = $("#hwDots");
  if (!src.length) return;
  src.forEach((sl) => {
    const c = sl.cloneNode(true);
    c.classList.remove("on");
    box.appendChild(c);
    dots.appendChild(document.createElement("i"));
  });
  hwBuilt = true;
}
function hwSlide(i) {
  const sl = document.querySelectorAll("#hwSlides .slide");
  if (!sl.length) return;
  hwSi = (i + sl.length) % sl.length;
  sl.forEach((e, k) => e.classList.toggle("on", k === hwSi));
  document.querySelectorAll("#hwDots i").forEach((e, k) => e.classList.toggle("on", k === hwSi));
}
function hwFit() {
  var sw = room.clientWidth || window.innerWidth;
  var sh = room.clientHeight || window.innerHeight;
  var small = sh < 500,
    ms = Math.min((sw * (small ? 0.9 : 0.72)) / 1776, (sh * (small ? 0.9 : 0.78)) / 1036, 0.55);
  $("#howUI").style.setProperty("--s", Math.max(0.18, ms).toFixed(4));
}
addEventListener("resize", hwFit);
$("#hwPrev").onclick = () => hwSlide(hwSi - 1);
$("#hwNext").onclick = () => hwSlide(hwSi + 1);
let howFrom = false;
function openHow() {
  hwBuild();
  hwSlide(0);
  hwFit();
  howFrom = PAUSED;
  if (!PAUSED && !window.__inMenu) {
    PAUSED = true;
    pauseAt = Date.now();
  }
  $("#pauseUI").classList.remove("show");
  $("#howUI").classList.add("show");
}
function closeHow() {
  $("#howUI").classList.remove("show");
  KPL_LS.set("kpl_how", "1");
  if (window.__inMenu) return;
  if (howFrom) $("#pauseUI").classList.add("show");
  else {
    PAUSED = false;
    if (G.deadline) G.deadline += Date.now() - pauseAt;
  }
}
$("#pHow").onclick = openHow;
$("#hwOk").onclick = closeHow;
$("#hwX").onclick = closeHow;
{
  let seen = false;
  seen = !!KPL_LS.get("kpl_how", "");
  if (!seen)
    Promise.resolve(window.__playGate).then(function () {
      var s2 = false;
      s2 = !!KPL_LS.get("kpl_how", "");
      if (!s2 && !(window.ONL && window.ONL.active)) setTimeout(openHow, 700);
    });
}

const EMR = {
  "😰": ["😏", "😅"],
  "😏": ["😭", "😨"],
  "😭": ["😰", "😅"],
  "😅": ["😏", "😎"],
  "😎": ["😨", "😏"],
  "😨": ["😏", "😎"],
};
let emoCD = 0,
  emoKind = "";

function buildEmoRow() {
  const k = ic.kind(window.MYKIND);
  if (k === emoKind) return;
  emoKind = k;
  $("#emoBtn").innerHTML = ic.emo;
  const row = $("#emoRow");
  row.innerHTML = "";
  ic.SLOTS.forEach((ch) => {
    const b = document.createElement("button");
    b.innerHTML = ic.e(ch, k);
    b.setAttribute("aria-label", "Emote");
    b.onclick = () => sendEmote(ch);
    row.appendChild(b);
  });
}
buildEmoRow();
$("#emoBtn").onclick = () => $("#emoRow").classList.toggle("show");
document.addEventListener("pointerdown", (e) => {
  if (!e.target.closest("#emoRow,#emoBtn")) $("#emoRow").classList.remove("show");
});
function sendEmote(ch) {
  if (Date.now() < emoCD || G.over || spec.on) return;
  emoCD = Date.now() + 1500;
  const el = $("#myEmo");
  el.innerHTML = ic.e(ch, window.MYKIND);
  el.classList.remove("show");
  void el.offsetWidth;
  el.classList.add("show");
  sfx.pick();
  $("#emoRow").classList.remove("show");
  const al = alivePs().filter((p) => !p.isMe);
  if (al.length && Math.random() < 0.7) {
    const b = pick(al),
      r = pick(EMR[ch]);
    setTimeout(
      () => {
        if (!G.over && !b.dead) emote(b, r);
      },
      700 + Math.random() * 700,
    );
  }
}

setInterval(() => {
  const rc = $("#roundChip");
  if (G.round > 0 && !G.over) {
    const al = alivePs().length,
      sd = G.noLoss >= 1 && G.noLoss < 3 ? 3 - G.noLoss : 0,
      k = G.round + "|" + al + "|" + sd;
    if (rc.dataset.k !== k) {
      rc.dataset.k = k;
      rc.innerHTML =
        (DAILY ? ic.s("Daily #" + DAILY) + " · " : "") +
        ic.s("Round " + G.round + " · " + al + " alive") +
        (sd ? '<div class="sd">' + ic.s("⚡ Sudden death in " + sd) + "</div>" : "");
    }
    rc.style.display = "block";
  } else {
    rc.style.display = "none";
    rc.dataset.k = "";
  }

  $("#emoBtn").style.display = "";
  buildEmoRow();
}, 250);
resize();
camera.position.set(0, CAMP.y, CAMP.z);
look.set(0, CAMP.y, 0);
build();
startGame();
if (KPL_SET.v.q === "low") KPL_setQuality("low");
requestAnimationFrame(loop);
