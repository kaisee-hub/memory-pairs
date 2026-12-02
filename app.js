"use strict";
let deck = [],
  open = [],
  matched = new Set(),
  turns = 0,
  locked = false,
  timer;
function render() {
  const board = document.querySelector("#board");
  board.replaceChildren();
  deck.forEach((value, i) => {
    const b = document.createElement("button");
    const visible = matched.has(i) || open.includes(i);
    b.textContent = visible ? value : "?";
    b.setAttribute("aria-label", visible ? value : "Hidden card " + (i + 1));
    b.disabled = locked || matched.has(i) || open.includes(i);
    b.addEventListener("click", () => flip(i));
    board.append(b);
  });
  document.querySelector("#status").textContent =
    matched.size === 16
      ? "All pairs found in " + turns + " turns."
      : "Turns: " + turns + " · Pairs: " + matched.size / 2 + "/8";
}
function flip(i) {
  if (locked || open.includes(i) || matched.has(i)) return;
  open.push(i);
  if (open.length === 2) {
    turns++;
    if (deck[open[0]] === deck[open[1]]) {
      open.forEach((n) => matched.add(n));
      open = [];
    } else {
      locked = true;
      timer = setTimeout(() => {
        open = [];
        locked = false;
        render();
      }, 850);
    }
  }
  render();
}
function start() {
  clearTimeout(timer);
  deck = [..."AABBCCDDEEFFGGHH"];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  open = [];
  matched.clear();
  turns = 0;
  locked = false;
  render();
}
document.querySelector("#restart").addEventListener("click", start);
start();
