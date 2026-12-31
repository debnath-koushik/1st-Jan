"use strict";

// ---------- config ----------
const IMAGE_SRC = "rai.jpg";
const ASCII_CHARS = "@%#*+=-:. ";
const IMAGE_CHAR_DELAY = 10; // milliseconds per character of the ascii picture

// ---------- text ----------
// And there's something else I wanted to say...

// Sorry I didn't hear the whole story from you that day. Maybe you got upset after seeing my messages, so I thought I'd ask you about it later. But, it was already too late. You had blocked me, and even though I wanted to talk to you, you weren't willing to talk to me.

const MSG = `Heyy, what's up!!

I hope you're well and enjoying your everyday life ❤️

I don't know if you'll ever see this, but there's something I wanted to share with you...

I know we don't talk anymore, and maybe things aren't the same as they used to be. But back when we were talking, I made something special for your birthday. I put my heart into making this, with you in my thoughts 🥰

I don't know whether you'll like it or how you'll feel when you see it, but I genuinely hope it brings a little smile to your face (●'◡'●)

Maybe this would have meant even more if things had turned out differently, if we were still close, if we were together...

I won't lie, I wish things had turned out differently. But it's okay. Things don't always turn out the way we imagine
＞︿＜


Alright, enough of my nonsense...

I just hope you like it, and Take care of yourself ❤️`;

const WISH = `Not everyone around you can make you laugh when you don’t even feel like smiling
Not everyone around you can make you feel better just by listening to you
Not everyone around you can promise they’ll always be there—and truly mean it
Not everyone around you can turn your life on earth into something that feels like paradise
That’s why the ones who can are so rare…


And I’m grateful to have you in my life (◕‿◕)`;

const WISH2 = `On your birthday, I wanted to give you something truly beautiful
But then I realized nothing could ever compare to you
Because you are already the most precious and beautiful gift
So how could I ever give you… you?`;

const CAKE_TEXT = `Wait for the cake and candles <(￣︶￣)>
Hope you enjoy it (－ｏ⌒)`;

const FINAL_WISH = `Have a great day dear...ᵔᴥᵔ
Many many happy returns of the day! ❤️
Wishing you a very Happy New Year too!! 🎉✨
I wish you happiness, and all the good things life has to offer <3`;

const HBD = [
  `0))     0))      0)       0)))))))  0)))))))  0))      0))
0))     0))     0) ))     0))    0))0))    0)) 0))    0))
0))     0))    0)  0))    0))    0))0))    0))  0)) 0))
0)))))) 0))   0))   0))   0)))))))  0)))))))      0))
0))     0))  0)))))) 0))  0))       0))           0))
0))     0)) 0))       0)) 0))       0))           0))
0))     0))0))         0))0))       0))           0))`,
  `0)) 0))   0)) 0)))))))    0))) 0))))))0))     0))0)))))          0)       0))     0))
0)    0)) 0)) 0))    0))       0))    0))     0)) 0)   0))      0) ))      0))   0))
0)     0))0)) 0))    0))       0))    0))     0)) 0)    0))    0)  0))      0)) 0))
0))) 0)   0)) 0) 0))           0))    0)))))) 0)) 0)    0))   0))   0))       0))
0)     0))0)) 0))  0))         0))    0))     0)) 0)    0))  0)))))) 0))      0))
0)      0)0)) 0))    0))       0))    0))     0)) 0)   0))  0))       0))     0))
0)))) 0)) 0)) 0))      0))     0))    0))     0))0)))))    0))         0))    0))`,
  `O)))))))          O)       O))
O))    O))       O) ))     O))
O))    O))      O)  O))    O))
O) O))         O))   O))   O))
O))  O))      O)))))) O))  O))
O))    O))   O))       O)) O))
O))      O))O))         O))O))`,
];

// [indent, html]
const CAKE = [
  [12, '<span class="y">* * * * * </span>'],
  [12, '<span class="y2">/ / / / / </span>'],
  [12, '<span class="r2"># # # # #</span>'],
  [11, '<span class="r">_ _ _ _ _ _</span>'],
  [10, '<span class="r">(_* * * * *_)</span>'],
  [9,  '<span class="r">_(_._._._._._)_</span>'],
  [8,  '<span class="r">{_  <span class="w">H A P P Y</span>  _}</span>'],
  [7,  '<span class="y">_{_._._._._._._._}_</span>'],
  [6,  '<span class="y">{_ <span class="w">B I R T H D A Y</span> _}</span>'],
  [2,  '<span class="y">.---{_._._._._._._._._._}---.</span>'],
  [0,  '<span class="y">(.  ******* <span class="w">A N G E L</span> *******  .)</span>'],
  [3,  '<span class="y2">~~~~~~~~~~~~~~~~~~~~~~~~~~~</span>'],
];

const TEDDY = [
  ['<span class="r">( )_( )</span>',
   '<span class="r">( )_( )</span>'],
  ['<span class="r">(<span class="w">  •_• </span>)</span>',
   '<span class="r">( <span class="w">•_•  </span>)</span>'],
  ['<span class="r">(<span class="w">"</span>)___(<span class="w">"</span>)</span>',
   '<span class="r">(<span class="w">"</span>)___(<span class="w">"</span>)</span>'],
  ['<span class="r">(<span class="w">O</span>)___(<span class="w">O</span>)</span>',
   '<span class="r">(<span class="w">O</span>)___(<span class="w">O</span>)</span>'],
];

// ---------- helpers ----------
const screen = document.getElementById("screen");
const music = document.getElementById("music");
const introMusic = document.getElementById("introMusic");

// Lowers the volume to silence over `ms`, then pauses.
function fadeOut(audio, ms) {
  return new Promise((resolve) => {
    const start = performance.now(), from = audio.volume;
    const timer = setInterval(() => {
      const k = Math.min(1, (performance.now() - start) / ms);
      audio.volume = from * (1 - k);
      if (k < 1) return;
      clearInterval(timer);
      audio.pause();
      resolve();
    }, 50);
  });
}
// let fast = false;

// const sleep = (ms) => new Promise((r) => setTimeout(r, fast ? ms / 10 : ms));

// ---------- typing configuration ----------

const TYPING_SPEED = 50; // milliseconds per character

const sleep = (ms) =>
    new Promise((resolve) => setTimeout(resolve, ms));

async function typeText(target, text) {
    const node = document.createTextNode("");
    target.appendChild(node);

    for (const ch of graphemes(text)) {
        node.data += ch;
        follow();
        await sleep(TYPING_SPEED);
    }
}

async function typeBlock(text, { cls = "", center = false } = {}) {
    const box = make("div", `text ${center ? "center" : ""} ${cls}`);
    await typeText(box, text);
}

function make(tag, cls, parent = screen) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  parent.appendChild(e);
  return e;
}

function gap(lines = 1) {
  const d = make("div");
  d.style.height = `${lines * 1.4}em`;
}

function follow() {
  window.scrollTo({ top: document.body.scrollHeight });
}

function graphemes(text) {
  if (window.Intl && Intl.Segmenter) {
    return Array.from(new Intl.Segmenter().segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

async function typeText(target, text, delay = 50) {
  const node = document.createTextNode("");
  target.appendChild(node);
  for (const ch of graphemes(text)) {
    node.data += ch;
    follow();
    await sleep(delay);
  }
}

async function typeBlock(text, { cls = "", delay = 50, center = false } = {}) {
  const box = make("div", `text ${center ? "center" : ""} ${cls}`);
  await typeText(box, text, delay);
}

// Reveals a multi-line block of pre-formatted art one line at a time.
async function revealLines(pre, lines, delay = 300) {
  for (const line of lines) {
    pre.insertAdjacentHTML("beforeend", line + "\n");
    follow();
    await sleep(delay);
  }
}

function artBlock(cls = "art", cols) {
  const wrap = make("div", "art-wrap");
  const pre = make("pre", cls, wrap);
  if (cols) pre.style.setProperty("--cols", cols);
  return pre;
}

// Width in characters of the widest line, ignoring any HTML tags.
function widestLine(lines) {
  return Math.max(...lines.map((l) => graphemes(l.replace(/<[^>]*>/g, "")).length));
}

// ---------- image -> ascii ----------
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

// Colored ASCII from the photo. If the photo can't be read, show the EYE art instead.
async function showAsciiImage(src) {
  let img, data, cols, rows;
  try {
    img = await loadImage(src);
    const w = screen.clientWidth;
    cols = w < 480 ? 70 : w < 900 ? 100 : 155;
    rows = Math.max(1, Math.floor((img.height * cols) / img.width * 0.45));
    const canvas = document.createElement("canvas");
    canvas.width = cols;
    canvas.height = rows;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, cols, rows);
    data = ctx.getImageData(0, 0, cols, rows).data;
  } catch {
    if (typeof EYE !== "undefined") return showEye();
    await typeBlock(`[Could not open ${src}]`, { cls: "r" });
    return;
  }

  // CSS sizes the font so `cols` characters exactly fill the screen width.
  const box = make("pre", "ascii-img");
  box.style.setProperty("--cols", cols);

  const cells = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
      const ch = ASCII_CHARS[Math.floor((brightness / 256) * ASCII_CHARS.length)];
      cells.push([ch, ch === " " ? null : `rgb(${r},${g},${b})`]);
    }
    cells.push(["\n", null]);
  }
  await typeArt(box, cells);
}

// Types ascii art one character at a time. `cells` holds [char, colour] pairs (colour may be null).
// Paced by the clock rather than one timer per char, so delays below the browser's ~4ms timer floor still work.
async function typeArt(box, cells) {
  const start = performance.now();
  let i = 0;
  while (i < cells.length) {
    const due = Math.min(cells.length, Math.floor((performance.now() - start) / IMAGE_CHAR_DELAY) + 1);
    for (; i < due; i++) {
      const [ch, colour] = cells[i];
      if (colour) {
        const span = document.createElement("span");
        span.style.color = colour;
        span.textContent = ch;
        box.appendChild(span);
      } else {
        box.append(ch);
      }
    }
    follow();
    await new Promise(requestAnimationFrame);
  }
}

// ---------- fallback ascii art (EYE comes from eye.js) ----------
async function showEye() {
  const lines = EYE.split("\n")
    .map((l) => l.replace(/^ {4}/, "").trimEnd())
    .filter((l) => l.length);
  const cols = Math.max(...lines.map((l) => l.length));

  // CSS sizes the font so the widest line exactly fills the screen width.
  const box = make("pre", "ascii-img");
  box.style.setProperty("--cols", cols);

  const cells = lines.flatMap((l) => [...Array.from(l, (ch) => [ch, null]), ["\n", null]]);
  await typeArt(box, cells);
}

// ---------- scenes ----------
// async function teddy() {
//   const row = make("div", "teddies");
//   const left = make("pre", "", row);
//   const right = make("pre", "", row);
//   for (const [l, r] of TEDDY) {
//     left.insertAdjacentHTML("beforeend", l + "\n");
//     right.insertAdjacentHTML("beforeend", r + "\n");
//     follow();
//     await sleep(300);
//   }
// }

async function teddy() {
  const row = make("div", "teddies");

  const left = make("pre", "teddy-left", row);
  const right = make("pre", "teddy-right", row);

  for (const [l, r] of TEDDY) {
    left.insertAdjacentHTML("beforeend", l + "\n");
    right.insertAdjacentHTML("beforeend", r + "\n");

    follow();
    await sleep(300);
  }
}

async function cake() {
  const lines = CAKE.map(([indent, html]) => " ".repeat(indent) + html);
  const pre = artBlock("art", widestLine(lines));
  await revealLines(pre, lines, 300);
}

// Types "Loading", bounces the three dots for `ms`, then leaves them still.
async function loading(ms = 5000) {
  const box = make("div", "text wish-font");
  await typeText(box, "Loading");
  const dots = make("span", "dots", box);
  for (let i = 0; i < 3; i++) make("span", "", dots).textContent = ".";
  follow();
  await sleep(ms);
  dots.classList.add("done");
}

async function run() {
  await typeBlock(MSG, { cls: "msg wish-font" });
  gap(2);

  preloadRose(); // heavy 3D setup happens during this quiet pause
  await Promise.all([fadeOut(introMusic, 2500), loading()]);
  gap(2);

  // Music starts when the picture appears, like the original.
  music.play().catch(() => {});
  await showAsciiImage(IMAGE_SRC);
  gap(3);

  await typeBlock(WISH, { center: true, cls: "r hand-font", delay: 80 });
  await sleep(2000);
  gap(2);

  await loading();
  gap(2);

  // All three words share one size, set by the widest so they match.
  const hbdCols = widestLine(HBD.flatMap((b) => b.split("\n")));
  for (const block of HBD) {
    const pre = artBlock("art y", hbdCols);
    await revealLines(pre, block.split("\n"), 300);
    gap(1);
  }
  await sleep(1000);
  gap(2);

  await typeBlock(WISH2, { center: true, cls: "r hand-font", delay: 80 });
  gap(2);

  await typeBlock(CAKE_TEXT, { center: true, cls: "r hand-font", delay: 80 });
  await sleep(2000);
  gap(2);

  await teddy();
  gap(2);
  await cake();
  gap(2);
  await teddy();
  gap(2);

  await sleep(300);
  await typeBlock(FINAL_WISH, { center: true, cls: "r hand-font" });

  await sleep(3000);
  await showRose();
}

// The white rose scene (rose.html) fills the screen at the very end.
// It runs in an iframe, so the music keeps playing. It is loaded early and
// stays invisible and paused until showRose() fades it in.
let roseWrap, roseFrame, roseReady;

function preloadRose() {
  if (roseWrap) return;
  roseWrap = document.createElement("div");
  roseWrap.id = "rose";
  roseFrame = document.createElement("iframe");
  roseFrame.title = "White rose";
  const btn = document.createElement("button");
  btn.className = "replay";
  btn.textContent = "Replay";
  btn.addEventListener("click", () => location.reload());
  roseWrap.append(roseFrame, btn);

  roseReady = new Promise((resolve) => {
    window.addEventListener("message", (e) => {
      if (e.source !== roseFrame.contentWindow) return;
      if (e.data === "rose:ready") resolve();
      if (e.data === "rose:interactive") roseWrap.classList.add("interactive");
      if (e.data === "rose:locked") roseWrap.classList.remove("interactive");
    });
  });
  document.body.appendChild(roseWrap);
  roseFrame.src = "rose.html";
}

async function showRose() {
  preloadRose();
  // Don't wait forever if the 3D library can't be downloaded.
  await Promise.race([roseReady, sleep(15000)]);

  screen.classList.add("fade-out");
  await sleep(1500);

  roseFrame.contentWindow.postMessage("rose:start", "*");
  roseWrap.classList.add("show");
}

// ---------- white rose petal overlay ----------
function startPetals() {
  const canvas = document.getElementById("petals");
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, petals = [];

  const petal = (y) => ({
    x: Math.random() * w,
    y,
    size: (14 + Math.random() * 16) * 0.4 * 0.7,
    speed: 22 + Math.random() * 32, // px per second
    sway: 22 + Math.random() * 40,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 1.4,
    flip: Math.random() * Math.PI * 2,
    flipSpeed: 0.9 + Math.random() * 1.6,
    alpha: 0.7 + Math.random() * 0.28,
    tint: 0.94 + Math.random() * 0.06,
    burst: false,
    vx: 0,
    vy: 0,
  });

  const burstPetal = (cx, cy) => {
    const p = petal(cy);
    const angle = Math.random() * Math.PI * 2;
    const force = 140 + Math.random() * 260;
    p.x = cx;
    p.y = cy;
    p.vx = Math.cos(angle) * force;
    p.vy = Math.sin(angle) * force - 80;
    p.burst = true;
    p.alpha = 0.8 + Math.random() * 0.2;
    return p;
  };

  function drawPetal(p, x) {
    const s = p.size;
    const tumble = Math.cos(p.flip);
    const face = 0.5 + 0.5 * Math.abs(tumble);
    ctx.save();
    ctx.translate(x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(face, 1);
    ctx.globalAlpha = p.alpha * (0.8 + 0.2 * Math.abs(tumble));

    const light = Math.round(255 * p.tint);
    const mid = Math.round(232 * p.tint);
    const shade = Math.round(198 * p.tint);

    // White rose petal: tapered base, broad rounded rim, slight cup.
    const petalPath = () => {
      ctx.beginPath();
      ctx.moveTo(0, s * 0.68);
      ctx.bezierCurveTo(-s * 0.16, s * 0.58, -s * 0.58, s * 0.28, -s * 0.62, -s * 0.08);
      ctx.bezierCurveTo(-s * 0.66, -s * 0.46, -s * 0.34, -s * 0.8, 0, -s * 0.84);
      ctx.bezierCurveTo(s * 0.34, -s * 0.8, s * 0.66, -s * 0.46, s * 0.62, -s * 0.08);
      ctx.bezierCurveTo(s * 0.58, s * 0.28, s * 0.16, s * 0.58, 0, s * 0.68);
      ctx.closePath();
    };

    petalPath();
    const body = ctx.createLinearGradient(-s * 0.45, -s * 0.8, s * 0.4, s * 0.6);
    body.addColorStop(0, `rgb(${light},${light},${Math.round(light * 0.995)})`);
    body.addColorStop(0.5, `rgb(${Math.round(244 * p.tint)},${Math.round(240 * p.tint)},${Math.round(232 * p.tint)})`);
    body.addColorStop(1, `rgb(${shade},${Math.round(shade * 0.98)},${Math.round(shade * 0.94)})`);
    ctx.fillStyle = body;
    ctx.fill();

    ctx.save();
    petalPath();
    ctx.clip();
    ctx.beginPath();
    ctx.moveTo(0, s * 0.68);
    ctx.bezierCurveTo(-s * 0.16, s * 0.58, -s * 0.58, s * 0.28, -s * 0.62, -s * 0.08);
    ctx.bezierCurveTo(-s * 0.66, -s * 0.46, -s * 0.34, -s * 0.8, 0, -s * 0.84);
    ctx.lineTo(0, s * 0.68);
    ctx.closePath();
    ctx.fillStyle = `rgba(255,255,255,${0.12 + 0.1 * Math.max(0, tumble)})`;
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.moveTo(0, s * 0.54);
    ctx.quadraticCurveTo(s * 0.03, 0, 0, -s * 0.68);
    ctx.strokeStyle = "rgba(188, 176, 162, 0.34)";
    ctx.lineWidth = Math.max(0.7, s * 0.038);
    ctx.stroke();
    ctx.restore();
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(48, Math.max(22, (w * h) / 28000)));
    const falling = petals.filter((p) => !p.burst);
    petals = falling.length
      ? falling.concat(Array.from({ length: Math.max(0, count - falling.length) }, () => petal(Math.random() * h)))
      : Array.from({ length: count }, () => petal(-Math.random() * h * 0.35));
  }
  window.addEventListener("resize", resize);
  resize();

  let last = performance.now();
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    ctx.clearRect(0, 0, w, h);
    for (const p of petals) {
      if (p.burst) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 220 * dt;
        p.vx *= 0.985;
        if (p.vy > p.speed) p.burst = false;
      } else {
        p.y += p.speed * dt;
      }
      p.phase += dt * 0.85;
      p.rot += p.spin * dt;
      p.flip += p.flipSpeed * dt;
      if (p.y - p.size * 1.2 > h) Object.assign(p, petal(-p.size * 1.2));
      drawPetal(p, p.burst ? p.x : p.x + Math.sin(p.phase) * p.sway);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  return {
    burst(cx, cy, n = 56) {
      petals.push(...Array.from({ length: n }, () => burstPetal(cx, cy)));
    },
  };
}

// ---------- start ----------
document.getElementById("startBtn").addEventListener("click", async () => {
  const start = document.getElementById("start");
  const btn = document.getElementById("startBtn");
  if (btn.disabled) return;
  btn.disabled = true;

  const rect = btn.getBoundingClientRect();
  const petals = startPetals();
  petals.burst(rect.left + rect.width / 2, rect.top + rect.height / 2);
  start.classList.add("fade");

  // Intro music plays while the first message types out.
  introMusic.play().catch(() => {});

  // Unlock audio playback now (browsers need a click); real playback starts later.
  music.play().then(() => { music.pause(); music.currentTime = 0; }).catch(() => {});

  await sleep(1100);
  start.remove();
  run();
});
