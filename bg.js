// bg.js: slow candlestick background

const canvas = document.getElementById("bg");   // the canvas we add to index.html
const ctx = canvas.getContext("2d");            // the "pen" used to draw on it

const CANDLE_W = 12;                            // width of one candle body, in px
const GAP = 12;                                 // empty space between candles
const STEP = CANDLE_W + GAP;                    // distance from one candle to the next
const SPEED = 0.3;                              // px moved per frame, roughly 18px a second
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches; // true if the visitor asked for less motion

let candles = [];                               // the candles currently on screen
let lastClose = 0.5;                            // where the previous candle ended (0 to 1)
let offset = 0;                                 // how far the whole row has slid left
let width = 0;                                  // canvas size in css px
let height = 0;

// Make one new candle that starts where the last one ended
function makeCandle() {
  const open = lastClose;
  // random step, plus a gentle pull back toward the middle so the price never sticks to the edge
  let close = open + (Math.random() - 0.5) * 0.14 + (0.5 - open) * 0.04;
  if (close < 0.1) { close = 0.1; }             // keep it inside the drawing area
  if (close > 0.9) { close = 0.9; }
  const high = Math.max(open, close) + Math.random() * 0.05;  // wick above the body
  const low = Math.min(open, close) - Math.random() * 0.05;   // wick below the body
  lastClose = close;
  return { open: open, close: close, high: high, low: low };
}

// Turn a price (0 to 1) into a y position (high prices near the top)
function yOf(p) {
  return height * (0.95 - p * 0.75);
}

function draw() {
  ctx.clearRect(0, 0, width, height);           // wipe the previous frame
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "rgba(241, 234, 223, 0.16)";   // dark navy, faint
  ctx.fillStyle = "rgba(27, 33, 80, 0.16)";

  for (let i = 0; i < candles.length; i++) {
    const c = candles[i];
    const x = i * STEP - offset;                // left edge of this candle
    const mid = x + CANDLE_W / 2;               // middle, where the wick goes

    ctx.beginPath();                            // wick: a line from the high to the low
    ctx.moveTo(mid, yOf(c.high));
    ctx.lineTo(mid, yOf(c.low));
    ctx.stroke();

    const top = Math.min(yOf(c.open), yOf(c.close));        // top of the body
    let h = Math.abs(yOf(c.close) - yOf(c.open));           // height of the body
    if (h < 2) { h = 2; }                                   // never thinner than 2px
    if (c.close >= c.open) {
      ctx.fillRect(x, top, CANDLE_W, h);        // rising candle: solid
    } else {
      ctx.strokeRect(x, top, CANDLE_W, h);      // falling candle: outline only
    }
  }

  ctx.beginPath();                              // the amber line through every closing price
  for (let i = 0; i < candles.length; i++) {
    const x = i * STEP - offset + CANDLE_W / 2;
    const y = yOf(candles[i].close);
    if (i === 0) { ctx.moveTo(x, y); } else { ctx.lineTo(x, y); }
  }
  ctx.strokeStyle = "rgba(194, 138, 90, 0.5)";
  ctx.lineWidth = 2;
  ctx.stroke();
}

function resize() {
  const dpr = window.devicePixelRatio || 1;     // phones draw at 2x or 3x; this keeps lines sharp
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * dpr;                   // setting width also clears the canvas
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);       // scale drawing so we can keep using css px
  while (candles.length * STEP < width + STEP * 2) {  // make enough candles to fill the screen
    candles.push(makeCandle());
  }
  draw();
}

function loop() {
  offset += SPEED;                              // slide everything left a tiny bit
  if (offset >= STEP) {                         // the first candle is fully off-screen
    candles.shift();                            // remove it
    candles.push(makeCandle());                 // add a new one on the right
    offset -= STEP;
  }
  draw();
  requestAnimationFrame(loop);                  // ask the browser to call us again next frame
}

window.addEventListener("resize", resize);
resize();
if (!reduceMotion) {                            // visitors who asked for less motion get a still picture
  requestAnimationFrame(loop);
}