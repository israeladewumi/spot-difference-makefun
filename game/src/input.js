// Turning raw mouse and keyboard events into game intentions.
//
// The canvas is scaled by CSS, so a click first has to be translated
// back into canvas pixels; after that it is either inside one of the
// twin panels, on a button, or nowhere that matters.
import { panelRects, buttonRects } from "./hud.js";

export function canvasPoint(canvas, event) {
  const bounds = canvas.getBoundingClientRect();
  const scaleX = canvas.width / bounds.width;
  const scaleY = canvas.height / bounds.height;
  return {
    x: (event.clientX - bounds.left) * scaleX,
    y: (event.clientY - bounds.top) * scaleY,
  };
}

function inside(point, rect) {
  const withinX = point.x >= rect.x && point.x <= rect.x + rect.w;
  const withinY = point.y >= rect.y && point.y <= rect.y + rect.h;
  return withinX && withinY;
}

// Which panel was clicked, and where inside it as 0..1 fractions.
export function panelAt(point) {
  const panels = panelRects();
  for (let index = 0; index < panels.length; index++) {
    const rect = panels[index];
    if (!inside(point, rect)) continue;
    return {
      panel: index,
      fractionX: (point.x - rect.x) / rect.w,
      fractionY: (point.y - rect.y) / rect.h,
    };
  }
  return null;
}

// The name of the button under the point, or null between buttons.
export function buttonAt(point) {
  const buttons = buttonRects();
  for (const name of Object.keys(buttons)) {
    if (inside(point, buttons[name])) return name;
  }
  return null;
}

// Letter shortcuts are case-insensitive; named keys keep their case.
const LETTER_ACTIONS = {
  b: "bank",
  h: "hint",
  a: "atlas",
  n: "next",
  m: "mute",
};

const NAMED_ACTIONS = {
  Enter: "next",
  ArrowRight: "next",
  ArrowLeft: "previous",
};

export function keyAction(key) {
  if (Object.hasOwn(NAMED_ACTIONS, key)) return NAMED_ACTIONS[key];
  if (["1", "2", "3", "4"].includes(key)) return "mode" + (Number(key) - 1);
  const letter = key.toLowerCase();
  if (Object.hasOwn(LETTER_ACTIONS, letter)) return LETTER_ACTIONS[letter];
  return null;
}
