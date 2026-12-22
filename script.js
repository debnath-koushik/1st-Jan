"use strict";

// ---------- config ----------
const IMAGE_SRC = "rai.jpg";
const ASCII_CHARS = "@%#*+=-:. ";

// ---------- text ----------
const MSG = `Hii, what's up!!

I hope you're doing well and enjoying your everyday life ❤️

I don't know if you'll ever see this, but there's something I wanted to share with you...

I know we don't talk anymore, and maybe things aren't the same as they used to be. But back when we were talking, I made something special for your birthday. I put my heart into making this, with you in my thoughts

I don't know whether you'll like it or how you'll feel when you see it, but I genuinely hope it brings a little smile to your face

Maybe this would have meant even more if things had turned out differently, if we were still close, if we were together

And there's something else I wanted to say...

Sorry I didn't hear the whole story from you that day. Maybe you got upset after seeing my messages, so I thought I'd ask you about it later. But, it was already too late. You had blocked me, and even though I wanted to talk to you, you weren't willing to talk to me.

I won't lie; I wish things had turned out differently. But it's okay. Things don't always turn out the way we imagine



Alright, enough of my nonsense...

I just hope you like it. Take care of yourself. ❤️`;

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
Hope you enjoy it(－ｏ⌒)`;

const FINAL_WISH = `Have a great day dear...ᵔᴥᵔ
Many many happy returns of the day
I wish you happiness, peace, and all the good things life has to offer.`;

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
  ['<span class="r">(")___(")</span>',
   '<span class="r">(")___(")</span>'],
  ['<span class="r">(<span class="w">O</span>)___(<span class="w">O</span>)</span>',
   '<span class="r">(<span class="w">O</span>)___(<span class="w">O</span>)</span>'],
];

// ---------- helpers ----------
const screen = document.getElementById("screen");
const music = document.getElementById("music");
let fast = false;

const sleep = (ms) => new Promise((r) => setTimeout(r, fast ? ms / 10 : ms));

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

function artBlock(cls = "art") {
  const wrap = make("div", "art-wrap");
  return make("pre", cls, wrap);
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
    cols = window.innerWidth < 700 ? 90 : 155;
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

  // Size the font so `cols` characters exactly fill the screen width.
  const cw = screen.clientWidth / cols;
  const box = make("pre", "ascii-img");
  box.style.fontSize = `${cw / 0.6}px`;
  box.style.lineHeight = `${cw / 0.45}px`;
  box.style.width = `${cw * cols}px`;

  for (let y = 0; y < rows; y++) {
    let line = "";
    for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
      const ch = ASCII_CHARS[Math.floor((brightness / 256) * ASCII_CHARS.length)];
      line += ch === " " ? " " : `<span style="color:rgb(${r},${g},${b})">${ch}</span>`;
    }
    box.insertAdjacentHTML("beforeend", line + "\n");
    follow();
    await sleep(60);
  }
}

// ---------- fallback ascii art (EYE comes from eye.js) ----------
async function showEye() {
  const lines = EYE.split("\n")
    .map((l) => l.replace(/^ {4}/, "").trimEnd())
    .filter((l) => l.length);
  const cols = Math.max(...lines.map((l) => l.length));

  // Size the font so the widest line exactly fills the screen width.
  const cw = screen.clientWidth / cols;
  const box = make("pre", "ascii-img");
  box.style.fontSize = `${cw / 0.6}px`;
  box.style.lineHeight = `${cw / 0.45}px`;
  box.style.width = `${cw * cols}px`;

  await revealLines(box, lines, 60);
}

// ---------- scenes ----------
async function teddy() {
  const row = make("div", "teddies");
  const left = make("pre", "", row);
  const right = make("pre", "", row);
  for (const [l, r] of TEDDY) {
    left.insertAdjacentHTML("beforeend", l + "\n");
    right.insertAdjacentHTML("beforeend", r + "\n");
    follow();
    await sleep(300);
  }
}

async function cake() {
  const pre = artBlock();
  const lines = CAKE.map(([indent, html]) => " ".repeat(indent) + html);
  await revealLines(pre, lines, 300);
}

async function run() {
  await typeBlock(MSG, { cls: "y" });
  gap(2);

  await typeBlock("Loading...");
  await sleep(3000);
  gap(2);

  // Music starts when the picture appears, like the original.
  music.play().catch(() => {});
  await showAsciiImage(IMAGE_SRC);
  gap(3);

  await typeBlock(WISH, { center: true });
  await sleep(2000);
  gap(2);

  await typeBlock("Loading...");
  await sleep(1000);
  gap(2);

  for (const block of HBD) {
    const pre = artBlock("art y");
    await revealLines(pre, block.split("\n"), 120);
    gap(1);
  }
  await sleep(1000);
  gap(2);

  await typeBlock(WISH2, { center: true });
  gap(2);

  await typeBlock(CAKE_TEXT, { center: true, delay: 200 });
  await sleep(2000);
  gap(2);

  await teddy();
  gap(2);
  await cake();
  gap(2);
  await teddy();
  gap(2);

  await sleep(300);
  await typeBlock(FINAL_WISH, { center: true, delay: 20 });

  const btn = make("button", "replay");
  btn.textContent = "Replay";
  btn.addEventListener("click", () => location.reload());
  follow();
}

// ---------- start ----------
document.getElementById("startBtn").addEventListener("click", () => {
  document.getElementById("start").remove();
  document.getElementById("hint").hidden = false;

  // Unlock audio playback now (browsers need a click); real playback starts later.
  music.play().then(() => { music.pause(); music.currentTime = 0; }).catch(() => {});

  screen.addEventListener("pointerdown", () => { fast = true; });
  run();
});
