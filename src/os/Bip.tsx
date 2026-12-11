"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import * as music from "./music";
import { voiceLevel } from "./voice";

export type BipMood = "idle" | "think" | "happy" | "talk";
type Gesture = "none" | "wave" | "upleft" | "upright" | "left" | "down";
type Line = { text: string; gesture: Gesture };

// The first-visit tour. Gestures point at the things on the desk around him.
const TOUR: Line[] = [
  { text: "Hey! I'm Bip, Swapnil's desk fox. Let me show you around.", gesture: "wave" },
  { text: "That big name up there? Grab a letter and throw it. He won't mind, I do it all the time.", gesture: "upleft" },
  { text: "His projects live in that glass folder. The photo opens his whole story.", gesture: "upright" },
  { text: "He left his playlist on, too. Hit play and watch me dance.", gesture: "left" },
  { text: "Got a question about him? Type it right here and I'll answer. I know all his secrets. Well, the public ones.", gesture: "down" },
];

// Things he says when poked, or now and then when the desk is quiet. All of it is on the site already.
const QUIPS: Line[] = [
  { text: "Psst. He's open to internships. The \"Copy my email\" button is right there. Just saying.", gesture: "left" },
  { text: "He runs GDG on Campus at Jain. I mostly run around this desk.", gesture: "wave" },
  { text: "Ask me where he studies, what he's building, or what he won. I'm fast.", gesture: "down" },
  { text: "His GitHub chart looks like a city skyline. It's on his About page.", gesture: "upright" },
  { text: "Careful, that name up there is bouncy.", gesture: "upleft" },
  { text: "Hehe, that tickles!", gesture: "wave" },
];

const TOUR_KEY = "bip-tour";
// Where the bubble may sit, in order of preference (see .bip__say[data-side] in globals.css).
const SIDES = ["right", "above", "narrow", "left", "low", "high"];
const TYPE_MS = 24;

/**
 * Bip, the desk mascot and guide: a blue fox in brass goggles and an orange vest. The body is public/bip.glb (generated
 * from his reference sheet, eyes painted out of the texture), rigged in code; the face is drawn on top. On a first visit he waves and tours the desk in a speech
 * bubble, pointing at things. He watches the cursor, glances around, blinks, flicks his ears, talks while the assistant's
 * answer is up, thinks with a paw on his chin, dances to the music and hops when poked. three.js loads after the desk.
 */
export function Bip({
  mood,
  busy,
  avoid,
  onPoke,
  alert = 0,
}: {
  mood: BipMood;
  busy: boolean;
  /** Selector for things the bubble must not cover. */
  avoid: string;
  onPoke: () => void;
  /** Change it (a timestamp works) to pop a "!" over his head: something caught his attention. */
  alert?: number;
}) {
  const box = useRef<HTMLButtonElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const [line, setLine] = useState<Line | null>(null);
  const [typed, setTyped] = useState(0);
  const queue = useRef<Line[]>([]);
  const chats = useRef(0);
  const live = useRef({ mood, gesture: "none" as Gesture, talking: false, hopAt: 0 });
  const [noticed, setNoticed] = useState(0);
  const notice = () => setNoticed(Date.now());
  useEffect(() => {
    if (alert) notice();
  }, [alert]);
  useEffect(() => {
    if (!noticed) return;
    const t = setTimeout(() => setNoticed(0), 1400);
    return () => clearTimeout(t);
  }, [noticed]);

  useEffect(() => {
    live.current.mood = mood;
    live.current.gesture = line?.gesture ?? "none";
    live.current.talking = mood === "talk" || (!!line && typed < line.text.length);
  });

  // Put the bubble on the first side where it covers nothing on the desk and stays on screen. Measured from layout
  // offsets, not getBoundingClientRect, because the pop-in animation scales it.
  useLayoutEffect(() => {
    const el = bubble.current;
    if (!el) return;
    const base = el.offsetParent!.getBoundingClientRect();
    const others = [...document.querySelectorAll(avoid)].map((e) => e.getBoundingClientRect());
    // How much of the desk the bubble covers on this side; off screen counts as covering everything.
    const cover = () => {
      const l = base.left + el.offsetLeft;
      const t = base.top + el.offsetTop;
      const r = l + el.offsetWidth;
      const b = t + el.offsetHeight;
      if (l < 4 || t < 40 || r > innerWidth - 4) return Infinity;
      return others.reduce((sum, o) => sum + Math.max(0, Math.min(r, o.right) - Math.max(l, o.left)) * Math.max(0, Math.min(b, o.bottom) - Math.max(t, o.top)), 0);
    };
    let best = SIDES[0];
    let least = Infinity;
    for (const side of SIDES) {
      el.dataset.side = side;
      const c = cover();
      if (c < least) [best, least] = [side, c];
      if (!c) break;
    }
    el.dataset.side = best;
  }, [line, avoid]);

  const next = useCallback(() => setLine(queue.current.shift() ?? null), []);
  const speak = useCallback(
    (lines: Line[]) => {
      queue.current = [...lines];
      next();
    },
    [next],
  );

  // Type each line out, hold it long enough to read, then move on.
  useEffect(() => {
    if (!line) return;
    let n = 0;
    const id = setInterval(() => {
      n += 1;
      setTyped(n);
      if (n >= line.text.length) clearInterval(id);
    }, TYPE_MS);
    // Phones: the bubble covers the page, so it leaves soon after it finishes typing.
    const phone = innerWidth <= 760;
    const hold = setTimeout(next, line.text.length * (phone ? TYPE_MS : TYPE_MS + 22) + (phone ? 1600 : 2200));
    return () => (clearInterval(id), clearTimeout(hold), setTyped(0));
  }, [line, next]);

  useEffect(() => {
    if (mood === "happy") live.current.hopAt = performance.now();
  }, [mood]);

  // While the assistant is busy he stays quiet; the answer card does the talking.
  useEffect(() => {
    if (!busy) return;
    queue.current = [];
    next();
  }, [busy, next]);

  // First visit this session: the tour. Afterwards, a quip now and then while the desk is quiet.
  useEffect(() => {
    let seen = false;
    try {
      seen = !!sessionStorage.getItem(TOUR_KEY);
      sessionStorage.setItem(TOUR_KEY, "1");
    } catch {}
    // Phones get only the greeting and no idle quips: the screen is too small for a running commentary.
    const phone = innerWidth <= 760;
    const t = seen ? 0 : window.setTimeout(() => speak(phone ? TOUR.slice(0, 1) : TOUR), 1400);
    const id = window.setInterval(() => {
      if (phone || document.hidden || chats.current >= 3 || box.current?.dataset.busy !== undefined) return;
      chats.current++;
      speak([QUIPS[Math.floor(Math.random() * 4)]]);
    }, 45_000);
    return () => (clearTimeout(t), clearInterval(id));
  }, [speak]);

  useEffect(() => {
    const el = box.current!;
    let stop = () => {};
    let dead = false;
    Promise.all([
      import("three"),
      import("three/examples/jsm/environments/RoomEnvironment.js"),
      import("three/examples/jsm/loaders/GLTFLoader.js").then(({ GLTFLoader }) => new GLTFLoader().loadAsync("/bip.glb")),
    ])
      .then(([T, { RoomEnvironment }, gltf]) => {
        if (dead) return;
        stop = build(T, RoomEnvironment, gltf.scene, el, live);
      })
      .catch(() => {}); // no model, no mascot: the desk works without him
    return () => {
      dead = true;
      stop();
    };
  }, []);

  const poke = () => {
    live.current.hopAt = performance.now();
    notice();
    if (line) return next();
    speak([QUIPS[Math.floor(Math.random() * QUIPS.length)]]);
    onPoke();
  };

  return (
    <div className={busy ? "bip bip--side" : "bip"} data-trail-ignore="">
      <button
        ref={box}
        className="bip__body"
        data-busy={busy ? "" : undefined}
        aria-label="Bip, Swapnil's mascot. Poke him, or ask him anything about Swapnil"
        onClick={poke}
      />
      {noticed > 0 && (
        <span className="bip__alert" key={noticed} aria-hidden="true">
          !
        </span>
      )}
      {line && (
        <div ref={bubble} className="bip__say" key={line.text}>
          <p aria-hidden="true" onClick={next}>
            {line.text.slice(0, typed)}
            <span className="bip__rest">{line.text.slice(typed)}</span>
          </p>
          <button className="bip__x" onClick={() => ((queue.current = []), next())} aria-label="Hide Bip's message">
            ×
          </button>
        </div>
      )}
      <p className="sr-only" role="status">
        {line?.text}
      </p>
    </div>
  );
}

type Three = typeof import("three");
type Obj = import("three").Object3D;
type V3 = [number, number, number];
type Live = { current: { mood: BipMood; gesture: Gesture; talking: boolean; hopAt: number } };

// Landmarks of public/bip.glb after it is stood on the floor and scaled to 2 units tall (see `fit` below).
const HIPS: V3 = [0, 0.42, 0.2];
const THIGH: V3 = [0.14, 0.38, 0.2];
const SPINE: V3 = [0, 0.58, 0.22];
const NECK: V3 = [0, 0.95, 0.2];
const SHOULDER: V3 = [0.27, 0.85, 0.25];
const ELBOW: V3 = [0.435, 0.675, 0.27];
const PAW: V3 = [0.6, 0.5, 0.28];
const EAR: V3 = [0.32, 1.5, 0.15];
const TAIL: V3 = [0.1, 0.25, -0.05];
const TAIL_MID: V3 = [0.3, 0.25, -0.4];
const EYE: V3 = [0.15, 1.27, 0.55];
const MOUTH: V3 = [0, 1.0, 0.62];

const ramp = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function build(T: Three, Room: typeof import("three/examples/jsm/environments/RoomEnvironment.js").RoomEnvironment, model: Obj, el: HTMLElement, live: Live) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // A small mascot: ask for the integrated GPU, it's plenty and spares laptop batteries.
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth <= 760 ? 1.5 : 2));
  renderer.toneMapping = T.NeutralToneMapping;
  const canvas = renderer.domElement;
  el.appendChild(canvas);

  const scene = new T.Scene();
  // A soft studio room for reflections, baked once.
  const pmrem = new T.PMREMGenerator(renderer);
  const room = new Room();
  const envMap = pmrem.fromScene(room, 0.04).texture;
  scene.environment = envMap;
  scene.environmentIntensity = 0.3;
  room.dispose();
  pmrem.dispose();
  const camera = new T.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 1.35, 5.1);
  camera.lookAt(0, 1.08, 0);
  scene.add(new T.HemisphereLight(0xffffff, 0xd4e6f0, 1.5));
  const key = new T.DirectionalLight(0xfff3e6, 1.6);
  key.position.set(1.6, 3, 4);
  const rim = new T.DirectionalLight(0xe6f6ff, 2.2);
  rim.position.set(-2.2, 2.5, -3);
  scene.add(key, rim);

  const M = {
    iris: new T.MeshBasicMaterial({ color: 0x1c2440 }),
    white: new T.MeshBasicMaterial({ color: 0xffffff }),
    brow: new T.MeshBasicMaterial({ color: 0x2b4670 }),
    mouth: new T.MeshBasicMaterial({ color: 0x4a2430 }),
    tongue: new T.MeshBasicMaterial({ color: 0xe57a8c }),
    blush: new T.MeshBasicMaterial({ color: 0xff8fa8, transparent: true, opacity: 0.45, depthWrite: false }),
    shadow: new T.MeshBasicMaterial({ color: 0x24405a, transparent: true, opacity: 0.16, depthWrite: false }),
  };
  const ball = new T.SphereGeometry(1, 24, 16);
  const arc = new T.TorusGeometry(0.055, 0.014, 8, 20, Math.PI);
  const browGeo = new T.CapsuleGeometry(0.012, 0.05, 4, 8);
  const disc = new T.CircleGeometry(1, 32);
  const geos: import("three").BufferGeometry[] = [ball, arc, browGeo, disc];

  const part = (geo: import("three").BufferGeometry, mat: import("three").Material, parent: Obj, p: V3, s: V3, r: V3 = [0, 0, 0]) => {
    const m = new T.Mesh(geo, mat);
    m.position.set(...p);
    m.scale.set(...s);
    m.rotation.set(...r);
    parent.add(m);
    return m;
  };
  const pivot = (parent: Obj, p: V3, r: V3 = [0, 0, 0]) => {
    const g = new T.Group();
    g.position.set(...p);
    g.rotation.set(...r);
    parent.add(g);
    return g;
  };

  // The model comes unrigged (one textured mesh). Stand it on the floor, scale it to 2 units, and rig it here: each vertex
  // follows a bone picked by where it sits, with soft blends at the joints so nothing cracks.
  let src: import("three").Mesh | undefined;
  model.traverse((o) => (src ??= (o as import("three").Mesh).isMesh ? (o as import("three").Mesh) : undefined));
  const geo = src!.geometry.clone();
  geo.applyMatrix4(src!.matrixWorld);
  geo.computeBoundingBox();
  const bb = geo.boundingBox!;
  const fit = 2 / (bb.max.y - bb.min.y);
  geo.translate(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2);
  geo.scale(fit, fit, fit);
  if (!geo.attributes.normal) geo.computeVertexNormals();
  const skin = src!.material as import("three").MeshStandardMaterial;
  skin.roughness = 0.9;
  skin.metalness = 0;

  const bone = (parent: Obj | null, at: V3, from: V3 = [0, 0, 0]) => {
    const b = new T.Bone();
    b.position.set(at[0] - from[0], at[1] - from[1], at[2] - from[2]);
    parent?.add(b);
    return b;
  };
  const side = (p: V3, sx: number): V3 => [sx * p[0], p[1], p[2]];
  // Feet stay planted on `root`; the hips carry the legs and tail; the spine carries the chest, arms and head.
  const root = bone(null, [0, 0, 0]);
  const hips = bone(root, HIPS);
  const legs = [-1, 1].map((sx) => bone(hips, side(THIGH, sx), HIPS));
  const spine = bone(hips, SPINE, HIPS);
  const head = bone(spine, NECK, SPINE);
  const ears = [-1, 1].map((sx) => bone(head, side(EAR, sx), NECK));
  const arms = [-1, 1].map((sx) => bone(spine, side(SHOULDER, sx), SPINE));
  const elbows = [-1, 1].map((sx, i) => bone(arms[i], side(ELBOW, sx), side(SHOULDER, sx)));
  const tail1 = bone(hips, TAIL, HIPS);
  const tail2 = bone(tail1, TAIL_MID, TAIL);
  const bones = [root, hips, legs[0], legs[1], spine, head, ears[0], ears[1], arms[0], arms[1], elbows[0], elbows[1], tail1, tail2];

  // How far along the arm a point is: 0 at the shoulder, 1 at the paw.
  const ax0 = PAW[0] - SHOULDER[0], ay0 = PAW[1] - SHOULDER[1], alen = ax0 * ax0 + ay0 * ay0;
  const pos = geo.attributes.position;
  const idx = new Uint16Array(pos.count * 4);
  const wt = new Float32Array(pos.count * 4);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), ax = Math.abs(x), L = x < 0 ? 0 : 1;
    const H = ramp(0.88, 1.0, y);
    const E = ramp(1.5, 1.62, y) * ramp(0.22, 0.3, ax) * (1 - ramp(0.3, 0.4, z));
    // Arms hang out on a slant, so "arm" means outside a slanted line from the shoulder; the vest's edges stay inside it.
    const A = (1 - H) * ramp(0, 0.06, ax - 0.25 - (SHOULDER[1] - y) * 0.45) * ramp(0.38, 0.45, y) * (1 - ramp(0.88, 0.95, y)) * ramp(-0.05, 0.05, z);
    const along = ((ax - SHOULDER[0]) * ax0 + (y - SHOULDER[1]) * ay0) / alen;
    const fore = ramp(0.38, 0.6, along);
    const Tl = (1 - H) * (1 - A) * ramp(-0.05, -0.2, z) * (1 - ramp(0.5, 0.6, y));
    const far = ramp(-0.3, -0.45, z);
    const Lg = (1 - H) * (1 - A) * (1 - Tl) * (1 - ramp(0.34, 0.46, y));
    const foot = 1 - ramp(0.06, 0.16, y);
    const right = ramp(-0.04, 0.04, x);
    const rest = Math.max(0, 1 - H - A - Tl - Lg);
    const up = ramp(0.46, 0.64, y);
    const w: [number, number][] = [
      [0, Lg * foot],
      [1, rest * (1 - up)],
      [2, Lg * (1 - foot) * (1 - right)],
      [3, Lg * (1 - foot) * right],
      [4, rest * up],
      [5, H * (1 - E)],
      [6 + L, H * E],
      [8 + L, A * (1 - fore)],
      [10 + L, A * fore],
      [12, Tl * (1 - far)],
      [13, Tl * far],
    ];
    w.sort((a, b) => b[1] - a[1]);
    const sum = w[0][1] + w[1][1] + w[2][1] + w[3][1] || 1;
    for (let k = 0; k < 4; k++) {
      idx[i * 4 + k] = w[k][0];
      wt[i * 4 + k] = w[k][1] / sum;
    }
  }
  geo.setAttribute("skinIndex", new T.Uint16BufferAttribute(idx, 4));
  geo.setAttribute("skinWeight", new T.Float32BufferAttribute(wt, 4));
  geos.push(geo);

  const shadow = part(disc, M.shadow, scene, [0, 0.005, 0.03], [0.5, 0.5, 1], [-Math.PI / 2, 0, 0]);
  const stage = pivot(scene, [0, 0, 0]); // hops, spins and sways the whole fox
  const mesh = new T.SkinnedMesh(geo, skin);
  mesh.add(root);
  stage.add(mesh);
  scene.updateMatrixWorld(true);
  mesh.bind(new T.Skeleton(bones));

  // The face is drawn here, not in the texture, so it can blink, look around, frown, smile and talk. It rides on the head
  // bone; `face` undoes the neck offset so the parts below use the same coordinates as the landmarks above.
  const face = pivot(head, [-NECK[0], -NECK[1], -NECK[2]]);
  const eyes = pivot(face, [0, EYE[1], 0]);
  const open = pivot(eyes, [0, 0, 0]);
  const look = pivot(open, [0, 0, 0]);
  const shut = pivot(eyes, [0, 0, 0]);
  for (const sx of [-1, 1]) {
    const yaw = sx * 0.32;
    part(ball, M.iris, look, [sx * EYE[0], 0, EYE[2]], [0.07, 0.092, 0.03], [0, yaw, 0]);
    part(ball, M.white, look, [sx * EYE[0] + 0.024, 0.034, EYE[2] + 0.028], [0.024, 0.028, 0.008], [0, yaw, 0]);
    part(ball, M.white, look, [sx * EYE[0] - 0.02, -0.036, EYE[2] + 0.027], [0.011, 0.011, 0.006], [0, yaw, 0]);
    part(arc, M.iris, shut, [sx * EYE[0], -0.01, EYE[2] + 0.02], [1, 1, 1], [0, yaw, 0]);
  }
  shut.visible = false;
  // Brows carry most of the expression: up for happy or surprised, one cocked for curious, knitted for thinking.
  const brows = [-1, 1].map((sx) => {
    const b = pivot(face, [sx * (EYE[0] + 0.005), EYE[1] + 0.13, EYE[2] - 0.005], [0, sx * 0.32, 0]);
    part(browGeo, M.brow, b, [0, 0, 0], [1, 1, 0.6], [0, 0, Math.PI / 2]);
    return b;
  });
  const jaw = pivot(face, MOUTH);
  part(ball, M.mouth, jaw, [0, 0, 0], [0.05, 1, 0.02]);
  part(ball, M.tongue, jaw, [0, -0.25, 0.004], [0.028, 0.5, 0.012]);
  jaw.scale.y = 0.001;
  const blush = [-1, 1].map((sx) => part(ball, M.blush, face, [sx * 0.29, 1.16, 0.47], [0.06, 0.032, 0.02], [0, sx * 0.7, 0]));

  // Input: where the pointer is, relative to Bip, and whether it rests on him.
  let px = 0;
  let py = 0;
  let movedAt = performance.now();
  let over = false;
  const onMove = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    px = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (innerWidth / 2)));
    py = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * 0.3)) / (innerHeight / 2)));
    movedAt = performance.now();
    if (reduced) frame(movedAt);
  };
  // He reacts to the page: looks where you click (and jumps if it's near him), and watches the ask box while you type.
  let typedAt = 0;
  let clickAt = 0;
  const onDown = (e: PointerEvent) => {
    if (el.contains(e.target as Node)) return;
    const r = el.getBoundingClientRect();
    glance = {
      yaw: Math.max(-0.7, Math.min(0.7, (e.clientX - (r.left + r.width / 2)) / 600)),
      pitch: Math.max(-0.35, Math.min(0.35, (e.clientY - (r.top + r.height * 0.3)) / 900)),
      at: performance.now() + 1600,
    };
    clickAt = performance.now();
    if (Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)) < 220) live.current.hopAt = clickAt;
  };
  const onType = (e: Event) => {
    if ((e.target as HTMLElement).closest?.(".mo-input")) typedAt = performance.now();
  };
  addEventListener("pointerdown", onDown, { passive: true });
  addEventListener("input", onType, true);
  const onEnter = () => (over = true);
  const onLeave = () => (over = false);
  addEventListener("pointermove", onMove, { passive: true });
  el.addEventListener("pointerenter", onEnter);
  el.addEventListener("pointerleave", onLeave);

  const size = () => {
    renderer.setSize(el.clientWidth, el.clientHeight, false);
    camera.aspect = el.clientWidth / el.clientHeight;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(() => (size(), frame(performance.now())));
  ro.observe(el);
  size();

  // Every pose change goes through a slightly bouncy spring, which is what makes him read as alive, not animated.
  const S: Record<string, { x: number; v: number }> = {};
  const spring = (name: string, to: number, dt: number, k = 90, d = 12) => {
    const s = (S[name] ??= { x: to, v: 0 });
    if (reduced) return (s.x = to);
    s.v += (k * (to - s.x) - d * s.v) * dt;
    s.x += s.v * dt;
    return s.x;
  };
  const pulse = (now: number, start: number, ms: number) => {
    const p = (now - start) / ms;
    return p >= 0 && p < 1 ? Math.sin(Math.PI * p) : 0;
  };

  let last = performance.now();
  let blinkAt = last + 2000;
  let twitchAt = last + 3000;
  let twitchEar = 0;
  let glance = { yaw: 0, pitch: 0, at: last + 4000 };
  type Fidget = "none" | "wave" | "hop" | "spin" | "wiggle" | "tilt" | "look";
  const FIDGETS: Fidget[] = ["wave", "tilt", "hop", "wiggle", "look", "spin", "tilt", "wave"];
  let fidget = { kind: "none" as Fidget, from: 0, until: 0, at: last + 5000 };
  // One arm's pose: how far it swings out from hanging straight down, how far forward, and how the elbow bends
  // (out/up in the arm's plane, and forward). Angles in radians.
  type Arm = [out: number, fwd: number, elbowOut: number, elbowFwd: number];
  const ARM_REST = 0.75; // the model was made with its arms out at this angle
  const relaxed: Arm = [0.2, 0.1, 0, 0.3];

  function frame(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = now / 1000;
    const { mood, gesture: said, talking, hopAt } = live.current;
    const playing = music.getState().playing;
    const idle = now - movedAt > 2500;

    // When the pointer rests he looks around on his own, and every so often fidgets.
    if (now > glance.at) glance = { yaw: (Math.random() - 0.5) * 0.9, pitch: (Math.random() - 0.6) * 0.3, at: now + 1400 + Math.random() * 2200 };
    if (now > fidget.at && mood === "idle" && said === "none" && !playing) {
      fidget = { kind: FIDGETS[Math.floor(Math.random() * FIDGETS.length)], from: now, until: now + 1900, at: now + 5000 + Math.random() * 4000 };
      if (fidget.kind === "hop") live.current.hopAt = now;
    }
    const doing = now < fidget.until ? fidget.kind : "none";
    const fp = Math.min(1, (now - fidget.from) / 1900); // fidget progress
    const typing = now - typedAt < 1200;
    const gesture: string = said !== "none" ? said : typing ? "down" : mood === "idle" && doing === "wave" ? "wave" : "none";
    const spin = doing === "spin" ? Math.PI * 2 * (1 - Math.cos(Math.PI * Math.min(1, (now - fidget.from) / 1100))) / 2 : 0;
    const wiggle = doing === "wiggle" ? Math.sin((now - fidget.from) / 80) * Math.sin(Math.PI * fp) : 0;
    const tilt = doing === "tilt" ? Math.sin(Math.PI * fp) : 0;

    // Hop: crouch, jump with a stretch, land with a squash. A click right next to him is a startled hop.
    const h = (now - hopAt) / 760;
    const hopping = h >= 0 && h < 1;
    const air = hopping && h > 0.18 && h < 0.82 ? Math.sin((Math.PI * (h - 0.18)) / 0.64) : 0;
    const crouch = hopping ? pulse(h, 0, 0.18) + pulse(h, 0.82, 0.18) : 0;
    const startled = hopAt === clickAt && now - hopAt < 650;
    const happy = !startled && (mood === "happy" || hopping || over || gesture === "wave" || playing);
    const beat = t * 3.75 * Math.PI; // the dance beat, about 112 bpm

    // Weight: he shifts slowly from foot to foot, the chest leaning against the hips, and breathes.
    const shift = Math.sin(t * 0.75) + 0.3 * Math.sin(t * 1.9);
    const breath = Math.sin(t * 2.4);
    const sway = playing ? Math.sin(beat) * 0.12 : shift * 0.05 + wiggle * 0.14;
    hips.position.set(HIPS[0] + (playing ? Math.sin(beat) * 0.03 : shift * 0.022), HIPS[1] - (playing ? Math.abs(Math.cos(beat)) * 0.035 : 0), HIPS[2]);
    hips.rotation.z = spring("hipz", sway, dt, 70, 10);
    for (const l of legs) l.rotation.z = -hips.rotation.z; // feet stay planted while the hips roll over them
    spine.rotation.set(-breath * 0.015 + (playing ? Math.abs(Math.sin(beat)) * 0.05 : 0), wiggle * 0.1, -hips.rotation.z * 1.4);

    // Where the head points: at what he's pointing at, up while thinking, otherwise at the cursor or a random glance.
    // Kept small: the big chibi head would fold into the vest if it turned far.
    const aim: Record<string, [number, number]> = { upleft: [-0.4, -0.2], upright: [0.45, -0.2], left: [-0.5, 0.05], down: [0.3, 0.22] };
    let [yaw, pitch] = aim[gesture] ?? (idle ? [glance.yaw * 0.85, glance.pitch] : [px * 0.45, py * 0.22]);
    if (doing === "look") yaw = Math.sin(fp * Math.PI * 2) * 0.5;
    if (mood === "think") [yaw, pitch] = [0.22, 0.12]; // chin down onto the paw, eyes up
    if (startled) pitch -= 0.15;
    const roll = mood === "think" ? 0.16 : playing ? Math.sin(beat) * 0.12 : talking ? Math.sin(t * 3) * 0.05 : tilt * 0.28 + (over ? 0.14 : 0);
    const nod = talking ? Math.sin(t * 9) * 0.035 : typing ? Math.sin(t * 7) * 0.045 : playing ? Math.abs(Math.sin(beat)) * 0.08 : Math.sin(t * 1.3) * 0.02;
    // The head counters part of the body's lean, the way a real head stays level.
    head.rotation.set(spring("pitch", pitch + nod, dt), spring("yaw", yaw, dt), spring("roll", roll + hips.rotation.z * 0.5 + Math.sin(t * 0.9) * 0.025, dt));
    look.position.set(spring("lookx", mood === "think" ? 0.02 : doing === "look" ? yaw * 0.04 : px * 0.02, dt, 200, 25), spring("looky", mood === "think" ? 0.025 : -py * 0.016, dt, 200, 25), 0);

    // Arms. Index 0 is his right (screen left), 1 his left (screen right).
    let pose: [Arm, Arm] = [relaxed, relaxed];
    const flap = Math.sin(t * 12) * 0.4;
    if (gesture === "wave") pose = [relaxed, [1.45, 0.25, 1.2 + flap, 0.2]];
    else if (gesture === "upleft") pose = [[2.3, 0.3, 0, 0.05], relaxed];
    else if (gesture === "upright") pose = [relaxed, [2.3, 0.3, 0, 0.05]];
    else if (gesture === "left") pose = [[1.5, 0.35, 0, 0], relaxed];
    else if (gesture === "down") pose = [relaxed, [0.6, 0.9, 0, 0.1]];
    else if (mood === "think") pose = [[0, 0.7, -0.7, 1.4], [0, 1.3, -0.5, 1.9]]; // one arm folded, the other paw up at his chin
    else if (playing) {
      const pump = Math.sin(beat);
      pose = [[0.45, 0.5 + pump * 0.4, 0.2, 1.5], [0.45, 0.5 - pump * 0.4, 0.2, 1.5]];
    } else if (over) pose = [[0.05, 1, -0.6, 1.5], [0.05, 1, -0.6, 1.5]]; // paws clasped at his chest: "eee, attention"
    else if (talking) pose = [relaxed, [0.35, 0.7 + Math.sin(t * 4) * 0.15, 0, 1 + Math.sin(t * 4.7) * 0.3]];
    else if (startled) pose = [[0.9, 0.4, 0.4, 0.6], [0.9, 0.4, 0.4, 0.6]];
    for (const [i, [out, fwd, eo, ef]] of pose.entries()) {
      const sx = i ? 1 : -1;
      const lift = air * 0.9 - crouch * 0.15; // arms fly up in the air and swing back in the crouch
      // Bouncy springs: the arms overshoot a little and settle, and trail behind when the hips shift.
      arms[i].rotation.set(-spring(`af${i}`, fwd - crouch * 0.4, dt, 70, 9), 0, sx * spring(`ao${i}`, out + lift - ARM_REST + hips.rotation.z * sx * 0.6, dt, 70, 9));
      elbows[i].rotation.set(-spring(`ef${i}`, ef, dt, 90, 10), 0, sx * spring(`eo${i}`, eo, dt, 90, 10));
    }

    // Face: happy arcs instead of eyes, wide eyes when startled, brows for everything else, a mouth that moves.
    shut.visible = happy;
    open.visible = !happy;
    open.scale.setScalar(spring("wide", startled ? 1.18 : 1, dt, 160, 14));
    for (const b of blush) b.scale.set(happy ? 0.07 : 0.06, happy ? 0.04 : 0.032, 0.02);
    for (const [i, b] of brows.entries()) {
      const sx = i ? 1 : -1;
      // lift: up/down; knit: inner end down (thinking), negative tilts it up (soft, cute)
      const lift = startled ? 0.05 : happy ? 0.03 : mood === "think" ? (i ? 0.035 : -0.01) : tilt && i ? 0.04 * tilt : talking ? 0.012 + Math.sin(t * 5) * 0.008 : 0;
      const knit = mood === "think" && !i ? 0.35 : startled ? -0.15 : -0.08;
      b.position.y = EYE[1] + 0.13 + spring(`bl${i}`, lift, dt, 140, 14);
      b.rotation.z = sx * spring(`bk${i}`, knit, dt, 140, 14);
    }
    // With his voice on, the mouth follows how loud he is; otherwise it flaps along while the answer is read.
    const level = voiceLevel();
    const talk = level > 0.02 ? 0.006 + level * 0.05 : talking ? 0.01 + Math.abs(Math.sin(t * 13) * Math.sin(t * 5.3)) * 0.035 : 0;
    jaw.scale.set(startled ? 0.55 : 1, startled ? 0.03 : talk || (happy ? 0.016 : mood === "think" ? 0.004 : 0.001), 1);
    jaw.position.x = mood === "think" ? 0.03 : 0;

    // Ears: springy, so they flop behind fast head moves, perk up when happy, droop one while thinking, flick now and then.
    if (now > twitchAt + 260) {
      twitchAt = now + 2200 + Math.random() * 4000;
      twitchEar = Math.random() < 0.5 ? 0 : 1;
    }
    for (const [i, e] of ears.entries()) {
      const sx = i ? 1 : -1;
      const flick = Math.max(i === twitchEar ? pulse(now, twitchAt, 260) : 0, pulse(now, clickAt, 300));
      const droop = happy ? -0.12 : mood === "think" && i === 0 ? 0.4 : startled ? -0.2 : 0;
      e.rotation.z = sx * -spring(`ez${i}`, droop - S.roll.v * 0.08 * sx + (playing ? Math.sin(beat + i) * 0.1 : 0), dt, 110, 7) + sx * flick * 0.2;
      e.rotation.x = spring(`ex${i}`, S.pitch.v * 0.1 - air * 0.3, dt, 110, 7) - flick * 0.35;
    }

    // Blink smoothly, sometimes twice in a row.
    if (now > blinkAt + 170) blinkAt = now + (Math.random() < 0.2 ? 240 : 2000 + Math.random() * 3500);
    eyes.scale.y = 1 - pulse(now, blinkAt, 170) * 0.92;

    if (reduced) return renderer.render(scene, camera);

    root.scale.set(1 + crouch * 0.1 - air * 0.04, 1 - crouch * 0.14 + air * 0.08, 1 + crouch * 0.1);
    spine.scale.setScalar(1 + breath * 0.008);
    stage.position.y = air * 0.32;
    stage.rotation.z = Math.sin(t * 1.1) * 0.025;
    stage.rotation.y = 0.12 + Math.sin(t * 0.6) * 0.1 + spin;
    shadow.scale.setScalar(0.5 * (1 - air * 0.35));
    M.shadow.opacity = 0.16 * (1 - air * 0.5);

    // Tail: a wave from base to tip, faster and bigger to music, when happy or wiggling; it trails the hips' sway.
    const w = playing ? 7.5 : happy || wiggle ? 6 : 2.2;
    const amp = playing || happy || wiggle ? 0.32 : 0.14;
    tail1.rotation.y = Math.sin(t * w) * amp - S.hipz.v * 0.15;
    tail2.rotation.y = Math.sin(t * w - 0.9) * amp * 1.3;
    tail1.rotation.x = Math.sin(t * w * 0.5) * amp * 0.3 - air * 0.3;

    renderer.render(scene, camera);
  }

  // Draw only while on screen and the tab is visible.
  let raf = 0;
  let seen = false;
  // Phones draw at 30 fps: the fox is small there and the GPU is shared with scrolling.
  const phone = matchMedia("(max-width: 760px)").matches;
  let drawn = 0;
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    if (phone && now - drawn < 30) return;
    drawn = now;
    frame(now);
  };
  const sync = () => {
    cancelAnimationFrame(raf);
    last = performance.now();
    if (seen && !document.hidden && !reduced) raf = requestAnimationFrame(loop);
  };
  const io = new IntersectionObserver(([e]) => ((seen = e.isIntersecting), sync()));
  io.observe(el);
  document.addEventListener("visibilitychange", sync);
  frame(performance.now());

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    document.removeEventListener("visibilitychange", sync);
    removeEventListener("pointermove", onMove);
    removeEventListener("pointerdown", onDown);
    removeEventListener("input", onType, true);
    el.removeEventListener("pointerenter", onEnter);
    el.removeEventListener("pointerleave", onLeave);
    for (const g of geos) g.dispose();
    for (const m of Object.values(M)) m.dispose();
    skin.map?.dispose();
    skin.dispose();
    src!.geometry.dispose();
    envMap.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}
