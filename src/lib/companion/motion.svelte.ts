// Pip's life outside its corner. Now and then it takes a short walk along the bottom of the
// screen, hops onto a card marked with data-pip-perch, or ducks out of sight and peeks in
// from the edge. It can be dragged and thrown, it does a flip when something is celebrated,
// and at home it fidgets: looks around, stretches, spins its leaf.
//
// Everything is a transform on top of Pip's home spot (the `pose`), animated with
// requestAnimationFrame only while something moves. The mini version moves just like the
// full one. Pip stays home with reduced motion, while it talks or its menu is open, while
// the person types, and inside anything marked data-pip-calm (timed challenges and games).
//
// In a lesson, Pip also goes to the ideas that matter most (a `seat` in the text) and stays
// there, almost twice its size, until the reader moves on.
import { reducedMotion, settings } from '$lib/state/settings.svelte';
import { companion } from './brain.svelte';

export type Action =
  | 'home'
  | 'stand'
  | 'walk'
  | 'jump'
  | 'perch'
  | 'peek'
  | 'hidden'
  | 'drag'
  | 'fall'
  | 'sprout'
  | 'flip'
  | 'seat';
export type Fidget = '' | 'look' | 'stretch' | 'twirl' | 'hop' | 'wiggle';
type Point = { x: number; y: number };

/**
 * Offset from home in px, rotation and squash. `spin` turns around Pip's middle, for flips, and
 * `size` is how many times bigger than at home Pip is.
 */
export const pose = $state({ x: 0, y: 0, rot: 0, sx: 1, sy: 1, spin: 0, size: 1 });

export const actor = $state({
  action: 'home' as Action,
  fidget: '' as Fidget,
  /** Where the pupils point while Pip looks at something on purpose; null follows the pointer. */
  look: null as Point | null,
  /** The place in a lesson where Pip is, or is on its way to. */
  seat: null as string | null,
  /** Grow by one per confetti burst or dust puff, so the dock can play them. */
  burst: 0,
  puff: 0,
});

/** True while Pip is somewhere other than its corner. */
export function isAway(): boolean {
  return !['home', 'flip', 'sprout'].includes(actor.action);
}

// ---------- timing helpers ----------

// Each run of moves keeps the token it started with and stops as soon as another run takes
// over. A move resolves false only then, so a false always means "someone else has Pip now".
let token = 0;
let homeRect: () => DOMRect = () => new DOMRect();

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeIn = (t: number) => t * t * t;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const easeOutBack = (t: number) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;
/** Grows past the target and settles, like something springing out of the ground. */
const springOut = (t: number) => 1 - Math.exp(-6 * t) * Math.cos(9 * t);
const pick = <T>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)];
/** Walking speed back home: a stroll nearby, brisker from far away, never more than about 4 s. */
const homeward = (x: number) => clamp(Math.abs(x) / 4, 120, 260);

const frame = () => new Promise<number>((r) => requestAnimationFrame(r));
const wait = (ms: number, my: number) => new Promise<boolean>((r) => setTimeout(() => r(my === token), ms));

/** Runs `step` with t going from 0 to 1 over `ms`. Resolves false if something else took over. */
async function tween(ms: number, step: (t: number) => void, my: number): Promise<boolean> {
  const start = performance.now();
  for (;;) {
    const now = await frame();
    if (my !== token) return false;
    const t = Math.min(1, (now - start) / ms);
    step(t);
    if (t >= 1) return true;
  }
}

function settle() {
  actor.action = 'home';
  actor.look = null;
  actor.seat = null;
  Object.assign(pose, { x: 0, y: 0, rot: 0, sx: 1, sy: 1, spin: 0, size: 1 });
}

/** Where Pip may go, as offsets from home. The floor is y = 0. */
function bounds() {
  const h = homeRect();
  const rail = document.querySelector('.rail')?.getBoundingClientRect();
  const railRight = rail && rail.height > innerHeight / 2 ? rail.right : 0;
  return {
    minX: 8 - h.left,
    maxX: innerWidth - 8 - h.right,
    minY: 8 - h.top,
    /** Walks stay over the content, not over the side rail. */
    minWalkX: railRight + 24 - h.left,
  };
}

// ---------- moves ----------

async function walkTo(x: number, my: number, speed = 110): Promise<boolean> {
  const x0 = pose.x;
  const dist = Math.abs(x - x0);
  if (dist < 2) return true;
  const dir = Math.sign(x - x0);
  const stride = 24 * Math.sqrt(speed / 110);
  actor.action = 'walk';
  actor.look = { x: dir * 4, y: 1 };
  const ok = await tween(
    (dist / speed) * 1000,
    (t) => {
      const d = dist * t;
      const phase = (d / stride) * Math.PI;
      pose.x = x0 + dir * d;
      pose.y = -Math.abs(Math.sin(phase)) * 4;
      pose.rot = dir * 3 + Math.sin(phase) * 2;
    },
    my,
  );
  pose.y = 0;
  pose.rot = 0;
  actor.look = null;
  if (ok) actor.action = 'stand';
  return ok;
}

async function squash(my: number, sx: number, sy: number, ms: number): Promise<boolean> {
  const x0 = pose.sx;
  const y0 = pose.sy;
  return tween(
    ms,
    (t) => {
      pose.sx = lerp(x0, sx, easeOut(t));
      pose.sy = lerp(y0, sy, easeOut(t));
    },
    my,
  );
}

/** Scale `ms` after touching down: a quick squash that springs back. */
function landing(ms: number, hard: number) {
  const sx = 1 + 0.16 * hard;
  const sy = 1 - 0.18 * hard;
  if (ms < 90) {
    const k = easeOut(ms / 90);
    return { sx: lerp(1, sx, k), sy: lerp(1, sy, k) };
  }
  const k = springOut(Math.min(1, (ms - 90) / 320));
  return { sx: lerp(sx, 1, k), sy: lerp(sy, 1, k) };
}
const LANDING_MS = 410;

async function land(my: number, hard = 1): Promise<boolean> {
  actor.puff++;
  const ok = await tween(LANDING_MS, (t) => Object.assign(pose, landing(t * LANDING_MS, hard)), my);
  if (ok) pose.sx = pose.sy = 1;
  return ok;
}

/**
 * A jump along an arc, with a crouch before and a squash on landing. The target can be a
 * function, for a card that moves while Pip is in the air. `spin` adds full turns, `size` grows
 * or shrinks Pip on the way and `land: false` leaves the landing to the caller.
 */
async function jumpTo(
  to: Point | (() => Point),
  my: number,
  o: { height?: number; spin?: number; size?: number; land?: boolean } = {},
): Promise<boolean> {
  const target = typeof to === 'function' ? to : () => to;
  const x0 = pose.x;
  const y0 = pose.y;
  const size0 = pose.size;
  const first = target();
  const dist = Math.hypot(first.x - x0, first.y - y0);
  const lift = (o.height ?? 40 + dist * 0.16) + Math.abs(first.y - y0) / 2;
  const dir = Math.sign(first.x - x0);
  const flip = !!o.spin;
  if (!flip) actor.action = 'jump';
  if (!(await squash(my, 1.14, 0.84, 130))) return false;
  const ok = await tween(
    clamp(380 + dist * 0.55, 420, 900),
    (t) => {
      const p = target();
      const arc = Math.sin(Math.PI * t);
      pose.x = lerp(x0, p.x, t);
      pose.y = lerp(y0, p.y, t) - 4 * lift * t * (1 - t);
      pose.rot = dir * 8 * arc;
      pose.sx = 1 - 0.07 * arc;
      pose.sy = 1 + 0.09 * arc;
      if (o.spin) pose.spin = 360 * o.spin * easeInOut(t);
      if (o.size) pose.size = lerp(size0, o.size, easeInOut(t));
    },
    my,
  );
  if (!ok) return false;
  pose.rot = 0;
  pose.spin = 0;
  if (o.land === false) return true;
  if (!flip) actor.action = 'stand';
  return land(my, clamp(dist / 300, 0.6, 1.2));
}

/** Free fall with bounces, after a throw or when a card scrolls away under Pip. */
async function fall(vx: number, vy: number, my: number): Promise<boolean> {
  actor.action = 'fall';
  let last = performance.now();
  for (;;) {
    const now = await frame();
    if (my !== token) return false;
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    const b = bounds();
    vy += 2600 * dt;
    pose.x += vx * dt;
    pose.y += vy * dt;
    if (pose.x < b.minX) {
      pose.x = b.minX;
      vx = -vx * 0.5;
    } else if (pose.x > b.maxX) {
      pose.x = b.maxX;
      vx = -vx * 0.5;
    }
    if (pose.y < b.minY) {
      pose.y = b.minY;
      vy = Math.abs(vy) * 0.3;
    }
    pose.rot = clamp(vx * 0.03, -22, 22);
    pose.sx += (1 - pose.sx) * 0.2;
    pose.sy += (1 - pose.sy) * 0.2;
    if (pose.y >= 0) {
      pose.y = 0;
      if (vy > 420) {
        // Bounce: squash on the floor and go up again, a little lower each time.
        actor.puff++;
        pose.sx = 1.18;
        pose.sy = 0.8;
        vy = -vy * 0.4;
        vx *= 0.7;
      } else break;
    }
  }
  pose.rot = 0;
  actor.action = 'stand';
  return land(my, 0.8);
}

async function lookAround(my: number): Promise<boolean> {
  for (const look of [
    { x: -5, y: 0 },
    { x: 5, y: -1 },
    { x: 0, y: -4 },
  ]) {
    actor.look = look;
    if (!(await wait(650, my))) return false;
  }
  actor.look = null;
  return true;
}

/** Shrinks into the ground, the reverse of sprouting. */
async function burrow(my: number): Promise<boolean> {
  actor.puff++;
  const ok = await tween(
    300,
    (t) => {
      const k = easeIn(t);
      pose.sy = 1 - 0.95 * k;
      pose.sx = 1 + 0.18 * Math.sin(Math.PI * Math.min(1, t * 1.4));
    },
    my,
  );
  pose.sy = 0;
  return ok;
}

async function sprout(my: number): Promise<boolean> {
  actor.action = 'sprout';
  Object.assign(pose, { x: 0, y: 0, rot: 0, spin: 0, sx: 1.15, sy: 0.05, size: 1 });
  actor.puff++;
  const ok = await tween(
    650,
    (t) => {
      const s = springOut(t);
      pose.sy = 0.05 + 0.95 * s;
      pose.sx = 1.15 - 0.15 * s;
    },
    my,
  );
  pose.sx = 1;
  pose.sy = 1;
  if (ok) actor.action = 'home';
  return ok;
}

/** A short walk along the bottom, a look around and back. */
async function stroll(my: number): Promise<boolean> {
  const b = bounds();
  const right = settings.companion.side !== 'left';
  const room = (right ? -b.minWalkX : b.maxX) - 20;
  const dist = Math.min(room, 160 + Math.random() * 360);
  if (dist < 100) return true;
  if (!(await walkTo((right ? -1 : 1) * dist, my))) return false;
  if (!(await lookAround(my))) return false;
  if (Math.random() < 0.5) {
    actor.fidget = 'hop';
    if (!(await wait(650, my))) return false;
    actor.fidget = '';
  }
  return walkTo(0, my, homeward(pose.x));
}

/** Ducks out of sight, peeks in sideways from the screen edge, then sprouts back home. */
async function peek(my: number): Promise<boolean> {
  actor.action = 'peek';
  if (!(await burrow(my))) return false;
  actor.action = 'hidden';
  if (!(await wait(700, my))) return false;

  const h = homeRect();
  const right = settings.companion.side !== 'left';
  const hx = h.left + h.width / 2;
  // Pip lies on its side with its feet beyond the edge and its eyes just inside.
  const outX = right ? innerWidth + h.height * 1.1 : -h.height * 1.1;
  const inX = right ? innerWidth + h.height * 0.42 : -h.height * 0.42;
  Object.assign(pose, {
    rot: right ? -90 : 90,
    sx: 1,
    sy: 1,
    y: innerHeight * (0.3 + Math.random() * 0.35) - h.bottom,
  });
  pose.x = outX - hx;
  actor.action = 'peek';
  actor.look = { x: 0, y: -4 };
  if (!(await tween(450, (t) => (pose.x = lerp(outX, inX, easeOutBack(t)) - hx), my))) return false;
  for (const look of [
    { x: -4, y: -4 },
    { x: 4, y: -4 },
    { x: 0, y: -4 },
  ]) {
    if (!(await wait(800, my))) return false;
    actor.look = look;
  }
  if (!(await wait(600, my))) return false;
  if (!(await tween(320, (t) => (pose.x = lerp(inX, outX, easeIn(t)) - hx), my))) return false;
  actor.look = null;
  if (!(await wait(400, my))) return false;
  return sprout(my);
}

function perchTargets(): HTMLElement[] {
  const h = homeRect();
  return [...document.querySelectorAll<HTMLElement>('[data-pip-perch]')].filter((el) => {
    const r = el.getBoundingClientRect();
    return r.width >= 140 && r.top > 100 && r.top < h.top - 40 && r.left >= 0 && r.right <= innerWidth;
  });
}

/** Jumps onto the top edge of a card, rides along if the page scrolls, then hops down and walks home. */
async function perch(el: HTMLElement, my: number): Promise<boolean> {
  const h = homeRect();
  const hx = h.left + h.width / 2;
  const along = 0.2 + Math.random() * 0.6;
  /** Where Pip stands on the card, as an offset from home; null once the card is out of reach. */
  const spot = (): Point | null => {
    if (!el.isConnected) return null;
    const r = el.getBoundingClientRect();
    if (r.top < 70 || r.top + 3 > h.bottom - 10) return null;
    const x = clamp(r.left + r.width * along, h.width / 2 + 8, innerWidth - h.width / 2 - 8);
    return { x: x - hx, y: r.top + 3 - h.bottom };
  };
  let s = spot();
  if (s && Math.abs(s.x - pose.x) > 380) {
    if (!(await walkTo(s.x + Math.sign(pose.x - s.x) * 240, my, 150))) return false;
    s = spot();
  }
  // The card scrolled away while Pip walked over: never mind.
  if (!s) return walkTo(0, my, homeward(pose.x));
  let last = s;
  if (!(await jumpTo(() => (last = spot() ?? last), my, { land: false }))) return false;

  actor.action = 'perch';
  actor.puff++;
  const landed = performance.now();
  const until = landed + 4500 + Math.random() * 2500;
  let nextLook = landed + 600;
  for (;;) {
    const now = await frame();
    if (my !== token) return false;
    const p = spot();
    if (!p) {
      // The card scrolled away under Pip: it loses its footing.
      pose.sx = pose.sy = 1;
      actor.look = { x: 0, y: 3 };
      if (!(await fall(0, -200, my))) return false;
      actor.look = null;
      return walkTo(0, my, homeward(pose.x));
    }
    pose.x = p.x;
    pose.y = p.y;
    if (now - landed <= LANDING_MS) Object.assign(pose, landing(now - landed, 1));
    else pose.sx = pose.sy = 1;
    if (now > nextLook) {
      actor.look = pick([{ x: -5, y: 2 }, { x: 5, y: 2 }, { x: 0, y: 4 }, null]);
      nextLook = now + 800 + Math.random() * 1000;
    }
    if (now > until) break;
  }
  actor.look = null;
  const b = bounds();
  const down = clamp(pose.x - Math.sign(pose.x) * Math.min(Math.abs(pose.x) * 0.3, 120), b.minX, b.maxX);
  if (!(await jumpTo({ x: down, y: 0 }, my, { height: 30 }))) return false;
  return walkTo(0, my, homeward(pose.x));
}

let seatRect: () => DOMRect = () => new DOMRect();

/** Where the seat of a lesson is and how big Pip is there; null once it is out of sight. */
function seatSpot(): (Point & { size: number }) | null {
  const h = homeRect();
  const r = seatRect();
  if (!r.width || !h.width || r.bottom < 90 || r.top > innerHeight) return null;
  return {
    x: r.left + r.width / 2 - h.left - h.width / 2,
    y: r.bottom - h.bottom,
    size: r.width / h.width,
  };
}

/** Walks up to a place in a lesson and stays there, for as long as nobody calls Pip back. */
export function visit(id: string, rect: () => DOMRect) {
  if (actor.seat || ['drag', 'flip', 'sprout'].includes(actor.action) || writing()) return;
  if (actor.action === 'peek' || actor.action === 'hidden') settle();
  seatRect = rect;
  const to = seatSpot();
  if (!to) return;
  const my = ++token;
  actor.fidget = '';
  actor.seat = id;
  if (!canMove() || !settings.companion.roam) {
    actor.action = 'seat';
    return;
  }
  void (async () => {
    let last = to;
    const spot = () => (last = seatSpot() ?? last);
    if (!(await jumpTo(spot, my, { height: 70, size: to.size, land: false }))) return;
    actor.action = 'seat';
    actor.puff++;
  })();
}

/** Hops from the seat back to the corner, or sprouts there when the seat is out of sight. */
async function leaveSeat(my: number): Promise<boolean> {
  const from = canMove() && settings.companion.roam ? seatSpot() : null;
  actor.seat = null;
  if (!canMove()) return true;
  if (!from) return sprout(my);
  Object.assign(pose, from);
  return jumpTo({ x: 0, y: 0 }, my, { height: 50, size: 1 });
}

let homing = -1;

/** Brings Pip back to its corner from wherever it is, running. */
async function goHome(my: number): Promise<boolean> {
  homing = my;
  actor.fidget = '';
  if (actor.action === 'seat') return leaveSeat(my);
  if (actor.seat) {
    // Called back halfway to the seat.
    actor.seat = null;
    return jumpTo({ x: 0, y: 0 }, my, { height: 20, size: 1 });
  }
  if (actor.action === 'peek' || actor.action === 'hidden') return sprout(my);
  if (pose.y < -4) {
    const ok =
      actor.action === 'perch'
        ? await jumpTo({ x: pose.x * 0.6, y: 0 }, my, { height: 20 })
        : await fall(0, 0, my);
    if (!ok) return false;
  }
  return walkTo(0, my, 380);
}

// ---------- when to move ----------

let lastKey = 0;

function canMove(): boolean {
  return (
    settings.companion.enabled &&
    !reducedMotion() &&
    document.visibilityState === 'visible' &&
    innerWidth >= 360
  );
}

/** The keyboard is in a text field or in an editor. */
const writing = () => !!document.activeElement?.closest('input, textarea, select, [contenteditable="true"]');

/**
 * While the person types, plays, takes a timed challenge or has a dialog open, Pip keeps still.
 * A game left paused in a hidden section does not count.
 */
function calm(): boolean {
  return (
    Date.now() - lastKey < 8000 ||
    [...document.querySelectorAll('[data-pip-calm], [aria-modal="true"], dialog[open]')].some(
      (el) => !el.closest('[hidden]'),
    )
  );
}

function canFidget(): boolean {
  return (
    canMove() &&
    actor.action === 'home' &&
    !companion.menuOpen &&
    !companion.talking &&
    companion.mood === 'idle' &&
    !calm()
  );
}

function canRoam(): boolean {
  return canFidget() && settings.companion.roam && !companion.visible;
}

const FIDGET_MS: Record<Exclude<Fidget, ''>, number> = {
  look: 2000,
  stretch: 1250,
  twirl: 1050,
  hop: 650,
  wiggle: 900,
};

async function fidget(my: number) {
  const f = pick(['look', 'look', 'stretch', 'twirl', 'twirl', 'hop', 'wiggle'] as const);
  actor.fidget = f;
  if (f === 'look') await lookAround(my);
  else await wait(FIDGET_MS[f], my);
  if (actor.fidget === f) actor.fidget = '';
}

export type Trip = 'stroll' | 'perch' | 'peek';

async function trip(my: number, kind?: Trip) {
  actor.fidget = '';
  const perches = perchTargets();
  if (!kind) {
    const r = Math.random();
    kind = perches.length && r < 0.4 ? 'perch' : r < 0.78 ? 'stroll' : 'peek';
  }
  if (kind === 'perch' && !perches.length) kind = 'stroll';
  const ok =
    kind === 'perch' ? await perch(pick(perches), my) : kind === 'peek' ? await peek(my) : await stroll(my);
  if (ok && my === token) settle();
}

/** Sends Pip on a trip right away, when someone asks for it from its menu. */
export function excursion(kind?: Trip) {
  if (!canMove() || isAway()) return;
  void trip(++token, kind);
}

/** Starts Pip's routine. `home` measures Pip's corner. Returns a cleanup function. */
export function initMotion(home: () => DOMRect): () => void {
  homeRect = home;
  let fidgetTimer: ReturnType<typeof setTimeout>;
  let tripTimer: ReturnType<typeof setTimeout>;

  const nextFidget = () => {
    fidgetTimer = setTimeout(
      () => {
        if (canFidget()) void fidget(token);
        nextFidget();
      },
      7000 + Math.random() * 8000,
    );
  };
  // The first trip comes soon, so the walks get noticed; then one every half a minute or more.
  const nextTrip = (first = false) => {
    tripTimer = setTimeout(
      () => {
        if (canRoam()) void trip(++token);
        nextTrip();
      },
      first ? 12000 + Math.random() * 8000 : 30000 + Math.random() * 40000,
    );
  };
  nextFidget();
  nextTrip(true);

  let width = innerWidth;
  const onResize = () => {
    if (innerWidth === width) return;
    width = innerWidth;
    if (actor.action !== 'seat') homeNow();
  };
  const onVisibility = () => {
    if (document.visibilityState !== 'visible' && actor.action !== 'seat') homeNow();
  };
  const onKey = () => {
    lastKey = Date.now();
    // Pip gets out of the way when you start typing. In a lesson, keys are for scrolling.
    if (isAway() && actor.action !== 'drag' && !actor.seat) recall();
  };
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('resize', onResize);
  window.addEventListener('keydown', onKey, true);
  return () => {
    clearTimeout(fidgetTimer);
    clearTimeout(tripTimer);
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('keydown', onKey, true);
    homeNow();
  };
}

/** Pip sprouts out of the ground in its corner. */
export function entrance() {
  if (!canMove()) return;
  void sprout(++token);
}

/** Calls Pip back to its corner (for example, to talk or open its menu). Safe to call repeatedly. */
export function recall() {
  if (!isAway() || actor.action === 'drag' || homing === token) return;
  const my = ++token;
  void goHome(my).then((ok) => ok && my === token && settle());
}

/** Puts Pip back in its corner at once, for example when its corner moves. */
export function homeNow() {
  token++;
  actor.fidget = '';
  settle();
}

/** A flip in the air with a burst of petals, for achievements and level ups. */
export function celebrate() {
  if (!canMove()) return;
  const my = ++token;
  void (async () => {
    actor.fidget = '';
    if (isAway() && !(await goHome(my))) return;
    actor.action = 'flip';
    actor.burst++;
    // About one Pip high: the small one jumps lower, so it looks just as springy.
    const height = clamp(homeRect().height * 0.9, 44, 70);
    if (await jumpTo({ x: 0, y: 0 }, my, { height, spin: 1 })) settle();
  })();
}

let dragged = false;

/** Lets the pointer pick Pip up. A press without movement stays a click. */
export function grab(e: PointerEvent, el: HTMLElement) {
  if (!canMove() || e.button !== 0) return;
  const start = { x: e.clientX, y: e.clientY, px: pose.x, py: pose.y };
  const trail: { t: number; x: number; y: number }[] = [];
  let dragging = false;

  /** Pointer speed over the last tenth of a second, in px/s. */
  const velocity = () => {
    const now = performance.now();
    const recent = trail.filter((p) => now - p.t < 100);
    if (recent.length < 2) return { x: 0, y: 0 };
    const a = recent[0];
    const z = recent[recent.length - 1];
    const dt = (z.t - a.t) / 1000 || 1 / 60;
    return { x: (z.x - a.x) / dt, y: (z.y - a.y) / dt };
  };
  // Pip dangles from the pointer: it tilts with the movement and swings back upright.
  const swing = async (my: number) => {
    for (;;) {
      await frame();
      if (my !== token || !dragging) return;
      const target = clamp(velocity().x * 0.025, -26, 26);
      pose.rot += (target - pose.rot) * 0.16;
    }
  };

  const move = (ev: PointerEvent) => {
    const dx = ev.clientX - start.x;
    const dy = ev.clientY - start.y;
    if (!dragging) {
      if (Math.hypot(dx, dy) < 8) return;
      dragging = true;
      const my = ++token;
      actor.action = 'drag';
      actor.fidget = '';
      actor.look = { x: 0, y: 4 };
      companion.menuOpen = false;
      pose.sx = 0.95;
      pose.sy = 1.07;
      try {
        el.setPointerCapture(ev.pointerId);
      } catch {
        /* the pointer is gone */
      }
      void swing(my);
    }
    const b = bounds();
    trail.push({ t: performance.now(), x: ev.clientX, y: ev.clientY });
    if (trail.length > 12) trail.shift();
    pose.x = clamp(start.px + dx, b.minX, b.maxX);
    pose.y = clamp(start.py + dy, b.minY, 0);
  };
  const up = () => {
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', up);
    window.removeEventListener('pointercancel', up);
    if (!dragging) return;
    // The click that follows this release must not open the menu.
    dragged = true;
    setTimeout(() => (dragged = false), 60);
    const v = velocity();
    const vx = clamp(v.x, -2200, 2200);
    const vy = clamp(v.y, -2200, 2200);
    dragging = false;
    actor.look = null;
    const my = ++token;
    void (async () => {
      if ((await fall(vx, vy, my)) && (await walkTo(0, my, homeward(pose.x))) && my === token) settle();
    })();
  };
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', up);
}

/** True once right after a drag, so the release does not also count as a click. */
export function consumeDrag(): boolean {
  const d = dragged;
  dragged = false;
  return d;
}
