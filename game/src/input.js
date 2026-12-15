// Mouse and keyboard input, mapped onto panels and buttons.
import { panelRects, buttonRects } from "./hud.js";

export function canvasPoint(canvas, event) {
  const bounds = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - bounds.left) * (canvas.width / bounds.width),
    y: (event.clientY - bounds.top) * (canvas.height / bounds.height),
  };
}
export function panelAt(point) {
  const rects = panelRects();
  for (let index = 0; index < rects.length; index++) {
    const rect = rects[index];
    if (point.x >= rect.x && point.x <= rect.x + rect.w &&
        point.y >= rect.y && point.y <= rect.y + rect.h) {
      return {
        panel: index,
        fractionX: (point.x - rect.x) / rect.w,
        fractionY: (point.y - rect.y) / rect.h,
      };
    }
  }
  return null;
}
export function buttonAt(point) {
  const buttons = buttonRects();
  for (const key of Object.keys(buttons)) {
    const button = buttons[key];
    if (point.x >= button.x && point.x <= button.x + button.w &&
        point.y >= button.y && point.y <= button.y + button.h) return key;
  }
  return null;
}
export function keyAction(key) {
  const lowered = key.toLowerCase();
  if (lowered === "b") return "bank";
  if (lowered === "h") return "hint";
  if (lowered === "a") return "atlas";
  if (lowered === "n" || key === "Enter") return "next";
  if (lowered === "m") return "mute";
  if (["1", "2", "3", "4"].includes(key)) return "mode" + (Number(key) - 1);
  if (key === "ArrowRight") return "next";
  if (key === "ArrowLeft") return "previous";
  return null;
}
