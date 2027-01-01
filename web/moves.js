// Animated demonstrations, and the ready-made workouts that use them.
// A pose is where the joints are: hip x, hip y, torso angle (270 is upright), near hand x y, far hand x y, near foot x y, far foot x y,
// and optionally the bend of the back and the angle of the feet. Elbows and knees are worked out from those, so planted hands and feet stay put.
const safe = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const LIMB = { torso: 44, arm: [23, 21], leg: [33, 33] };
const joint = (a, b, [p, q], side) => { let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || .01; const m = Math.min(p + q - .2, Math.max(Math.abs(p - q) + .2, d)); dx *= m / d; dy *= m / d; const k = (p * p - q * q + m * m) / (2 * m), h = Math.sqrt(Math.max(0, p * p - k * k)) * side, ux = dx / m, uy = dy / m; return [[a[0] + ux * k - uy * h, a[1] + uy * k + ux * h], [a[0] + dx, a[1] + dy]]; };
const UP_ = [95, 81, 270], HINGE = [80, 88, 340];
// props: c chair at x, b box or bench [x, width, top], w wall at x. d dumbbells. e and k flip elbows and knees. f front view. h is held still.
const DEMOS = {
  Squat: { a: [95, 81, 272, 137, 45, 139, 47, 90, 146, 98, 146], b: [76, 113, 297, 138, 76, 140, 78, 90, 146, 98, 146] },
  'Goblet squat': { d: 1, one: 1, a: [95, 81, 271, 111, 52, 112, 53, 90, 146, 98, 146], b: [77, 113, 293, 110, 88, 111, 89, 90, 146, 98, 146] },
  'Chair stand': { c: 42, a: [70, 108, 285, 96, 76, 98, 77, 100, 146, 106, 146], b: [98, 81, 271, 112, 55, 113, 56, 100, 146, 106, 146] },
  'Reverse lunge': { a: [108, 81, 270, 110, 79, 112, 80, 110, 146, 106, 146], b: [90, 111, 272, 92, 109, 94, 110, 112, 146, 44, 142] },
  'Bulgarian split squat': { c: 22, a: [97, 86, 274, 101, 84, 103, 85, 110, 146, 42, 110], b: [87, 112, 282, 97, 112, 99, 113, 110, 146, 42, 110] },
  'Step-up': { b_: [104, 50, 126], a: [88, 82, 278, 96, 80, 98, 81, 120, 122, 84, 146], b: [118, 58, 271, 120, 56, 122, 57, 120, 122, 126, 122] },
  'Wall sit': { w: 56, h: 1, a: [70, 112, 270, 98, 104, 100, 105, 101, 146, 106, 146], b: [70, 113, 270, 98, 105, 100, 106, 101, 146, 106, 146] },
  'Calf raise': { a: [95, 81, 270, 97, 80, 99, 81, 92, 146, 98, 146, 0, 0], b: [98, 72, 270, 100, 71, 102, 72, 95, 137, 101, 137, 0, 52] },
  'Glute bridge': { lie: 1, a: [98, 141, 180, 97, 145, 99, 146, 134, 146, 138, 146], b: [99, 117, 147, 97, 145, 99, 146, 134, 146, 138, 146] },
  'Single-leg glute bridge': { lie: 1, a: [98, 141, 180, 97, 145, 99, 146, 134, 146, 156, 110], b: [99, 117, 147, 97, 145, 99, 146, 134, 146, 158, 92] },
  'Hip thrust': { b_: [16, 44, 116], a: [90, 138, 218, 90, 128, 92, 129, 138, 146, 142, 146], b: [100, 112, 181, 99, 103, 101, 104, 138, 146, 142, 146], d: 1, one: 1 },
  'Donkey kick': { a: [84, 109, 354, 128, 147, 131, 147, 53, 145, 55, 145], b: [84, 108, 354, 128, 147, 131, 147, 53, 145, 60, 70], k2: 1 },
  'Bird dog': { a: [84, 109, 354, 128, 147, 131, 147, 53, 145, 55, 145], b: [84, 108, 354, 128, 147, 171, 96, 20, 106, 55, 145] },
  'Romanian deadlift': { d: 1, a: [95, 81, 270, 101, 79, 103, 80, 92, 146, 98, 146], b: [77, 86, 347, 114, 120, 117, 121, 92, 146, 98, 146] },
  'Dumbbell row': { d: 1, only: 1, c: 126, a: [...HINGE, 120, 115, 138, 110, 74, 146, 92, 146], b: [...HINGE, 99, 87, 138, 110, 74, 146, 92, 146] },
  'Triceps kickback': { d: 1, a: [80, 88, 336, 104, 99, 106, 100, 78, 146, 88, 146], b: [80, 88, 336, 78, 80, 80, 82, 78, 146, 88, 146] },
  Superman: { a: [92, 141, 0, 179, 143, 177, 145, 27, 143, 28, 145, 0, 170], b: [92, 141, 343, 176, 108, 174, 111, 28, 124, 29, 127, 7, 170] },
  'Push-up': { a: [93, 118, 340, 134, 146, 137, 147, 31, 141, 32, 142, 0, 78], b: [95, 133, 354, 134, 146, 137, 147, 31, 141, 32, 142, 0, 78] },
  'Incline push-up': { b_: [132, 44, 114], a: [91, 100, 320, 139, 111, 142, 112, 40, 142, 42, 143, 0, 70], b: [98, 112, 333, 139, 111, 142, 112, 40, 142, 42, 143, 0, 70] },
  'Wall push-up': { w: 162, a: [102, 82, 285, 158, 48, 159, 50, 85, 146, 88, 146], b: [115, 88, 299, 158, 48, 159, 50, 85, 146, 88, 146] },
  'Pike push-up': { a: [95, 81, 50, 149, 147, 151, 147, 70, 143, 72, 144, 0, 62], b: [101, 86, 62, 149, 147, 151, 147, 70, 143, 72, 144, 0, 62], e: 1 },
  'Shoulder press': { d: 1, e: 1, a: [95, 81, 270, 108, 31, 110, 33, 90, 146, 99, 146], b: [95, 81, 270, 98, -6, 100, -5, 90, 146, 99, 146] },
  'Floor press': { d: 1, e: 1, a: [98, 141, 180, 62, 120, 65, 121, 134, 146, 138, 146], b: [98, 141, 180, 56, 98, 59, 99, 134, 146, 138, 146] },
  Pullover: { d: 1, one: 1, a: [98, 141, 180, 56, 98, 57, 99, 134, 146, 138, 146], b: [98, 141, 180, 15, 129, 16, 130, 134, 146, 138, 146] },
  Curl: { d: 1, a: [95, 81, 270, 98, 80, 100, 81, 90, 146, 99, 146], b: [95, 81, 270, 111, 46, 113, 47, 90, 146, 99, 146] },
  'Overhead extension': { d: 1, one: 1, e: 1, a: [95, 81, 270, 82, 20, 83, 21, 90, 146, 99, 146], b: [95, 81, 270, 97, -6, 98, -5, 90, 146, 99, 146] },
  'Bench dip': { b_: [30, 44, 112], a: [82, 110, 264, 70, 110, 71, 111, 138, 146, 141, 146, 0, 330], b: [86, 130, 266, 70, 110, 71, 111, 138, 146, 141, 146, 0, 330] },
  Plank: { h: 1, a: [94, 127, 347, 153, 146, 155, 147, 30, 141, 31, 142, 0, 80], b: [94, 128, 348, 153, 146, 155, 147, 30, 141, 31, 142, 0, 80] },
  'Side plank': { h: 1, a: [93, 122, 342, 152, 146, 133, 64, 31, 143, 32, 144, 0, 0], b: [93, 121, 341, 152, 146, 133, 63, 31, 143, 32, 144, 0, 0] },
  'Dead bug': { k: 1, a: [98, 141, 180, 56, 98, 58, 99, 130, 110, 132, 112], b: [98, 141, 180, 56, 98, 14, 130, 161, 130, 132, 112] },
  'Bicycle crunch': { k: 1, e: 1, a: [98, 141, 197, 50, 116, 52, 117, 112, 112, 160, 128], b: [98, 141, 197, 50, 116, 52, 117, 160, 128, 112, 112] },
  'The hundred': { k: 1, a: [98, 141, 199, 99, 127, 100, 129, 148, 98, 149, 100], b: [98, 141, 199, 99, 137, 100, 139, 148, 98, 149, 100], fast: 1 },
  'Leg lowers': { a: [98, 141, 180, 97, 145, 99, 146, 106, 76, 108, 77, 0, 290], b: [98, 141, 180, 97, 145, 99, 146, 160, 120, 161, 121, 0, 290] },
  'Mountain climber': { a: [93, 118, 340, 134, 146, 137, 147, 31, 141, 92, 139, 0, 78], b: [93, 118, 340, 134, 146, 137, 147, 92, 139, 31, 141, 0, 78], fast: 1 },
  March: { a: [95, 81, 270, 112, 62, 80, 74, 92, 146, 108, 112], b: [95, 81, 270, 80, 74, 112, 62, 108, 112, 98, 146] },
  'High knees': { fast: 1, a: [95, 80, 274, 114, 58, 79, 68, 92, 146, 110, 102], b: [95, 80, 274, 79, 68, 114, 58, 110, 102, 98, 146] },
  'Air punches': { fast: 1, a: [95, 86, 274, 142, 44, 113, 50, 82, 146, 112, 146], b: [95, 86, 274, 113, 48, 143, 46, 82, 146, 112, 146] },
  'Squat to reach': { a: [77, 113, 297, 120, 108, 122, 109, 90, 146, 98, 146], b: [95, 81, 270, 101, -6, 103, -5, 90, 146, 98, 146] },
  'Squat jump': { a: [78, 110, 297, 78, 84, 80, 85, 90, 146, 98, 146, 0, 0], b: [96, 62, 272, 86, 102, 88, 103, 92, 127, 98, 127, 0, 55], fast: 1 },
  'Single-leg stand': { h: 1, c: 128, a: [88, 81, 270, 130, 78, 86, 80, 88, 146, 98, 118], b: [88, 81, 270, 130, 78, 86, 80, 88, 146, 98, 117] },
  'Hamstring stretch': { h: 1, a: [78, 86, 322, 100, 98, 102, 99, 112, 145, 78, 146, 0, 335], b: [77, 87, 330, 103, 103, 105, 104, 112, 145, 78, 146, 0, 335] },
  'Hip flexor stretch': { h: 1, a: [86, 112, 270, 104, 100, 106, 101, 120, 146, 46, 145], b: [94, 113, 268, 110, 102, 112, 103, 120, 146, 46, 145] },
  'Child’s pose': { h: 1, a: [70, 119, 21, 154, 146, 156, 147, 58, 146, 60, 147, -4, 180], b: [69, 121, 20, 155, 146, 157, 147, 58, 146, 60, 147, -4, 180] },
  'Cat-cow': { a: [84, 109, 355, 128, 147, 131, 147, 53, 145, 55, 145, -15], b: [84, 109, 355, 128, 147, 131, 147, 53, 145, 55, 145, 13], nod: 1 },
  'Quad stretch': { h: 1, c: 128, a: [90, 81, 270, 74, 98, 130, 78, 73, 101, 92, 146, 0, 200], b: [90, 81, 270, 74, 97, 130, 78, 73, 100, 92, 146, 0, 200] },
  'Lateral raise': { f: 1, d: 1, a: [100, 81, 270, 80, 79, 120, 79, 92, 146, 108, 146], b: [100, 81, 270, 44, 40, 156, 40, 92, 146, 108, 146] },
  'Jumping jack': { f: 1, fast: 1, a: [100, 81, 270, 82, 79, 118, 79, 95, 146, 105, 146], b: [100, 85, 270, 72, 2, 128, 2, 72, 146, 128, 146] },
  'Step touch': { f: 1, a: [80, 83, 270, 58, 74, 102, 74, 62, 146, 86, 146], b: [120, 83, 270, 98, 74, 142, 74, 114, 146, 138, 146] },
  'Side bend': { f: 1, a: [100, 81, 268, 82, 78, 116, -2, 88, 146, 112, 146], b: [102, 81, 248, 74, 92, 76, 6, 88, 146, 112, 146] }
};
// Exercise names that share a demonstration
const SAME = { 'Bodyweight squat': 'Squat', 'Dumbbell Romanian deadlift': 'Romanian deadlift', 'Dumbbell floor press': 'Floor press', 'Dumbbell shoulder press': 'Shoulder press', 'Overhead press': 'Shoulder press', 'Dumbbell pullover': 'Pullover', 'Dumbbell curl': 'Curl', 'Hammer curl': 'Curl', 'Overhead triceps extension': 'Overhead extension', 'Barbell curl': 'Curl' };
const demoOf = n => DEMOS[n] || DEMOS[SAME[n]] || null;
// One frame. t runs from 0, the first pose, to 1, the second.
function demoFrame(m, t) {
  const P = m.a.map((v, i) => v + ((m.b[i] ?? v) - v) * t), [hx, hy, ta, ax, ay, bx, by, fx, fy, gx, gy, arch = 0, ft = 0] = P, r = ta * Math.PI / 180, sh = [hx + LIMB.torso * Math.cos(r), hy + LIMB.torso * Math.sin(r)], n = (m.nod ? arch * 2.2 : 0) * Math.PI / 180, hr = m.lie ? Math.PI : r + n, hd = [sh[0] + 17 * Math.cos(hr), sh[1] + 17 * Math.sin(hr)], f = m.f, sw = f ? 11 : 0, hw = f ? 6 : 0, e = m.e ? -1 : 1, k = m.k ? 1 : -1, p = a => a.map(v => v.toFixed(1)).join(' ');
  const A = joint([sh[0] - sw, sh[1] + (f ? 2 : 0)], [ax, ay], LIMB.arm, f ? -1 : e), B = joint([sh[0] + sw, sh[1] + (f ? 2 : 0)], [bx, by], LIMB.arm, f ? 1 : e), F = joint([hx - hw, hy], [fx, fy], LIMB.leg, f ? 1 : k), G = joint([hx + hw, hy], [gx, gy], LIMB.leg, f ? -1 : m.k2 ? -k * (t > .5 ? 1 : -1) * 1 : k);
  const limb = (s, [j, x], c, w) => { const d = `M${p(s)}L${p(j)}L${p(x)}`; return `<path d="${d}" stroke="var(--ink)" stroke-width="${w + 3.4}"/><path d="${d}" stroke="${c}" stroke-width="${w}"/>`; }, foot = (x, c, s) => { const a = (f ? s > 0 ? 20 : 160 : ft) * Math.PI / 180, d = `M${p(x)}l${(10 * Math.cos(a)).toFixed(1)} ${(10 * Math.sin(a)).toFixed(1)}`; return `<path d="${d}" stroke="var(--ink)" stroke-width="9.4"/><path d="${d}" stroke="${c}" stroke-width="6"/>`; };
  const far = 'light-dark(#d8c8dc,#8d7596)', near = '#fffaf0', bell = x => m.d ? `<g transform="translate(${p(x)})"><path d="M-7 0H7" stroke="var(--ink)" stroke-width="4"/><path d="M-8-5V5M8-5V5" stroke="var(--ink)" stroke-width="5.500"/></g>` : '', mid = [(hx + sh[0]) / 2 - Math.sin(r) * arch * -1, (hy + sh[1]) / 2 + Math.cos(r) * arch * -1], tor = `M${p([hx, hy])}Q${p(mid)} ${p(sh)}`;
  const prop = `<path d="M4 152.500H196" stroke="var(--soft)" stroke-width="2"/>${m.w ? `<path d="M${m.w} 152V-10" stroke="var(--soft)" stroke-width="5"/>` : ''}${m.b_ ? `<rect x="${m.b_[0]}" y="${m.b_[2] + 4}" width="${m.b_[1]}" height="${147 - m.b_[2]}" rx="4" fill="light-dark(#ffe08a,#5a3a66)" stroke="var(--ink)" stroke-width="2"/>` : ''}${m.c ? `<path d="M${m.c} 151V${m.c > 100 ? 78 : 76}M${m.c} 117H${m.c + 34}V151" stroke="light-dark(#b98a1a,#b795c2)" stroke-width="5"/>` : ''}`;
  return `<g fill="none" stroke-linecap="round" stroke-linejoin="round">${prop}${limb([hx + hw, hy], G, f ? near : far, 9)}${foot(G[1], f ? near : far, 1)}${f ? '' : limb(sh, B, far, 7)}${f || m.one || m.only ? '' : bell(B[1])}<path d="${tor}" stroke="var(--ink)" stroke-width="${f ? 27 : 21.4}"/><path d="${tor}" stroke="#ff8468" stroke-width="${f ? 23.6 : 18}"/>${limb([hx - hw, hy], F, near, 9.500)}${foot(F[1], near, -1)}<circle cx="${hd[0].toFixed(1)}" cy="${hd[1].toFixed(1)}" r="10" fill="${near}" stroke="var(--ink)" stroke-width="2"/>${f ? limb([sh[0] + sw, sh[1] + 2], B, near, 7.500) + bell(B[1]) : ''}${limb([sh[0] - sw, sh[1] + (f ? 2 : 0)], A, near, 7.500)}${bell(A[1])}</g>`;
}
const demoSvg = (n, t = .9, cls = 'demo', live = false) => { const m = demoOf(n); return m ? `<svg class="${cls}" viewBox="0 -18 200 174" role="img" aria-label="How to do ${safe(n.toLowerCase())}"${live ? ` data-demo="${safe(n)}"` : ''}>${demoFrame(m, t)}</svg>` : ''; };
// Moves every demonstration that is on screen. People who asked their device for less motion get both positions side by side instead.
const calm = matchMedia('(prefers-reduced-motion: reduce)'); let demoOn = false;
function playDemos() {
  if (calm.matches) { document.querySelectorAll('svg[data-demo]:not([data-set])').forEach(s => { const m = demoOf(s.dataset.demo); s.dataset.set = 1; s.setAttribute('viewBox', '0 -18 400 174'); s.innerHTML = demoFrame(m, 0) + `<g transform="translate(200 0)">${demoFrame(m, 1)}</g>`; }); return; }
  if (demoOn) return; demoOn = true; const tick = now => { const L = [...document.querySelectorAll('svg[data-demo]')].filter(s => s.isConnected && s.clientWidth); if (!L.length) { demoOn = false; return; } for (const s of L) { const m = demoOf(s.dataset.demo), per = m.fast ? 900 : m.h ? 5000 : 3000, x = now % per / per, y = x < .5 ? x * 2 : 2 - x * 2, c = Math.min(1, Math.max(0, (y - .12) / .76)); s.innerHTML = demoFrame(m, c * c * (3 - 2 * c)); } requestAnimationFrame(tick); }; requestAnimationFrame(tick);
}

// ---------- Ready-made workouts ----------
// key, name, minutes, level, what you need, type for the log, muscles, rounds, seconds on, seconds off, moves, what it is for
const WORKOUTS = [
  ['start', 'First workout', 10, 'Beginner', 'A chair and a wall', 'Full body', ['Legs', 'Chest', 'Glutes', 'Core'], 2, 30, 20, ['Chair stand', 'Wall push-up', 'Glute bridge', 'Bird dog', 'March'], 'New to this, or coming back after a break. Gentle on the joints.'],
  ['full', 'Full body, no equipment', 20, 'Everyone', 'A chair', 'Full body', ['Legs', 'Glutes', 'Chest', 'Back', 'Core'], 3, 40, 20, ['Squat', 'Incline push-up', 'Reverse lunge', 'Superman', 'Glute bridge', 'Plank'], 'If you only do one workout a week, do this one.'],
  ['fulldb', 'Full body with dumbbells', 25, 'Everyone', 'Dumbbells', 'Full body', ['Legs', 'Glutes', 'Back', 'Chest', 'Shoulders', 'Core'], 3, 40, 25, ['Goblet squat', 'Dumbbell row', 'Romanian deadlift', 'Floor press', 'Shoulder press', 'Dead bug'], 'Every big muscle in one go. Twice a week is plenty.'],
  ['lower', 'Legs and glutes', 20, 'Everyone', 'A chair', 'Lower', ['Legs', 'Glutes'], 3, 40, 20, ['Squat', 'Glute bridge', 'Reverse lunge', 'Donkey kick', 'Wall sit', 'Calf raise'], 'Strong legs make stairs, walks and everything else easier.'],
  ['upper', 'Arms, chest and back', 20, 'Everyone', 'Dumbbells', 'Upper', ['Back', 'Chest', 'Shoulders', 'Biceps', 'Triceps'], 3, 40, 20, ['Dumbbell row', 'Floor press', 'Lateral raise', 'Curl', 'Triceps kickback', 'Shoulder press'], 'Posture, carrying and lifting.'],
  ['core', 'Core in 10', 10, 'Everyone', 'A mat', 'Core', ['Core'], 2, 40, 15, ['Dead bug', 'Plank', 'Bicycle crunch', 'Side plank', 'Bird dog'], 'Short enough to add after a walk.'],
  ['mat', 'Mat core and glutes', 15, 'Everyone', 'A mat', 'Core', ['Core', 'Glutes'], 2, 45, 15, ['The hundred', 'Glute bridge', 'Leg lowers', 'Single-leg glute bridge', 'Side plank', 'Bird dog', 'Cat-cow'], 'Slow and controlled, in the style of a mat class.'],
  ['low', 'Low-impact cardio', 15, 'Everyone', 'Nothing', 'Cardio', [], 3, 40, 15, ['March', 'Step touch', 'Squat to reach', 'Air punches', 'High knees'], 'Gets you breathing without any jumping. Quiet for the neighbours too.'],
  ['quick', 'Quick sweat', 12, 'Harder', 'Nothing', 'Cardio', [], 3, 30, 15, ['Jumping jack', 'Squat jump', 'Mountain climber', 'High knees', 'Plank'], 'Short and hard. Skip it if jumping hurts.'],
  ['stretch', 'Evening stretch', 8, 'Everyone', 'A mat and a chair', 'Stretch', [], 1, 45, 10, ['Cat-cow', 'Child’s pose', 'Hip flexor stretch', 'Hip flexor stretch', 'Hamstring stretch', 'Hamstring stretch', 'Quad stretch', 'Quad stretch', 'Side bend'], 'Loosen up after sitting all day, or on a rest day.'],
  ['desk', 'Desk break', 5, 'Everyone', 'Your chair', 'Stretch', [], 1, 35, 10, ['March', 'Chair stand', 'Side bend', 'Hamstring stretch', 'Calf raise', 'Air punches'], 'Five minutes between meetings.'],
  ['balance', 'Balance and steady legs', 10, 'Beginner', 'A chair', 'Lower', ['Legs', 'Core'], 2, 35, 20, ['Single-leg stand', 'Calf raise', 'Chair stand', 'Bird dog', 'Side bend'], 'Good at any age, and worth more every year.']
].map(([k, n, m, lvl, need, z, f, rounds, on, off, moves, about]) => ({ k, n, m, lvl, need, z, f, rounds, on, off, moves, about }));
// How to do each move in one line. Gym and dumbbell moves keep the lines from the daily ideas.
const CUES = { 'Chair stand': 'Sit down slowly, then stand without using your hands if you can.', 'Wall push-up': 'Body in one line. Step further back to make it harder.', Squat: 'Sit down and back, chest up. Go as low as feels good.', 'Romanian deadlift': 'Push your hips back with a flat back until you feel your hamstrings.', 'Floor press': 'Elbows touch the floor softly, then press.', 'Shoulder press': 'Ribs down, press straight up.', Curl: 'Elbows stay by your sides.', March: 'Stand tall and swing your arms.', 'High knees': 'Lift your knees as high as is comfortable. Stay light on your feet.', 'Step touch': 'Step to the side and bring the other foot in.', 'Air punches': 'Turn from the waist and keep your knees soft.', 'Squat to reach': 'Sit down, then stand and reach for the ceiling.', 'Squat jump': 'Land softly with bent knees. Swap for plain squats any time.', 'Jumping jack': 'Step out instead of jumping to make it quieter.', 'Mountain climber': 'Hands under shoulders. Slow is fine.', 'The hundred': 'Pump your arms and breathe: five in, five out. Bend your knees if your back lifts.', 'Leg lowers': 'Lower only as far as your back stays down.', 'Single-leg stand': 'Hold the chair lightly. Swap legs halfway.', 'Cat-cow': 'Round your back as you breathe out, and let it dip as you breathe in.', 'Child’s pose': 'Sit back to your heels and reach long. Breathe.', 'Hip flexor stretch': 'Tuck your hips under and lean forward a little.', 'Hamstring stretch': 'Front leg straight, back flat, lean forward from the hips.', 'Quad stretch': 'Hold the chair, knees together.', 'Side bend': 'Reach up and over. Swap sides halfway.', 'Reverse lunge': 'Step back softly. Swap legs each time.', 'Donkey kick': 'Lift without arching your back. Swap legs halfway.', 'Single-leg glute bridge': 'Keep your hips level. Swap legs halfway.', 'Side plank': 'Hips high. Swap sides halfway, or drop to your knees.', 'Dumbbell row': 'Pull your elbow to your hip. Swap sides halfway.' };
const cueOf = n => CUES[n] || IDEAS.find(x => x.n === n || SAME[x.n] === n)?.how || '';
const muscleOf = n => { const x = IDEAS.find(q => q.n === n || SAME[q.n] === n); return x ? x.m : null; };
