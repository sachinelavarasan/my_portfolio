"use client";

import { useEffect, useRef } from "react";

import { prefersReducedMotion } from "../../lib/motion";
import { PACKET_EVENT, PacketPosition } from "../../lib/packet";
import { THEME_EVENT } from "../../lib/theme";
import { FieldCanvas } from "./elements";

const SPACING = 30;
const LENGTH = 11;
const PACKET_REACH = 230;
const POINTER_REACH = 150;

// Resting direction of a needle: a slow, smooth current across the page.
const currentAt = (x: number, y: number) =>
  1.1 * Math.sin(x * 0.0024 + y * 0.0016) + 1.3 * Math.cos(y * 0.0031 - x * 0.0011);

// How strongly something pulls on a needle: 1 at its centre, fading to 0.
const pull = (dx: number, dy: number, reach: number) =>
  Math.exp(-(dx * dx + dy * dy) / (reach * reach));

// Background of the page: compass needles that point at the packet on the wire and swirl around
// the mouse. It only draws when something moves, and stands still with reduced motion.
export const NeedleField = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let rest = "";
    let lit = "";
    let frame = 0;
    let packet: PacketPosition | null = null;
    const mouse = { x: 0, y: 0, toX: 0, toY: 0, strength: 0, toStrength: 0 };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const still = prefersReducedMotion();
      const drift = still ? 0 : window.scrollY * 0.3;
      const near: [number, number, number, number][] = [];

      ctx.lineCap = "round";
      ctx.lineWidth = 1.25;
      ctx.strokeStyle = rest;
      ctx.beginPath();
      for (let y = SPACING / 2; y < height; y += SPACING) {
        for (let x = SPACING / 2; x < width; x += SPACING) {
          let angle = currentAt(x, y + drift);
          let glow = 0;
          if (!still) {
            // A needle looks the same turned by 180°, so directions are mixed as doubled angles.
            let cos = Math.cos(2 * angle);
            let sin = Math.sin(2 * angle);
            const bend = (to: number, weight: number) => {
              cos += (Math.cos(2 * to) - cos) * weight;
              sin += (Math.sin(2 * to) - sin) * weight;
              glow = Math.max(glow, weight);
            };
            if (packet) {
              const dx = packet.x - x;
              const dy = packet.y - y;
              bend(Math.atan2(dy, dx), pull(dx, dy, PACKET_REACH));
            }
            if (mouse.strength > 0.01) {
              const dx = mouse.x - x;
              const dy = mouse.y - y;
              bend(Math.atan2(dy, dx) + Math.PI / 2, pull(dx, dy, POINTER_REACH) * mouse.strength);
            }
            angle = Math.atan2(sin, cos) / 2;
          }
          if (glow > 0.05) {
            near.push([x, y, angle, glow]);
          }
          const hx = (Math.cos(angle) * LENGTH) / 2;
          const hy = (Math.sin(angle) * LENGTH) / 2;
          ctx.moveTo(x - hx, y - hy);
          ctx.lineTo(x + hx, y + hy);
        }
      }
      ctx.stroke();

      ctx.strokeStyle = lit;
      for (const [x, y, angle, glow] of near) {
        const half = (LENGTH * (1 + glow * 0.6)) / 2;
        const hx = Math.cos(angle) * half;
        const hy = Math.sin(angle) * half;
        ctx.globalAlpha = glow * 0.85;
        ctx.beginPath();
        ctx.moveTo(x - hx, y - hy);
        ctx.lineTo(x + hx, y + hy);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      frame = 0;
      mouse.x += (mouse.toX - mouse.x) * 0.18;
      mouse.y += (mouse.toY - mouse.y) * 0.18;
      mouse.strength += (mouse.toStrength - mouse.strength) * 0.1;
      draw();
      const moving =
        Math.abs(mouse.toX - mouse.x) + Math.abs(mouse.toY - mouse.y) > 0.5 ||
        Math.abs(mouse.toStrength - mouse.strength) > 0.01;
      if (moving) schedule();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onPacket = (e: Event) => {
      if (prefersReducedMotion()) return;
      packet = (e as CustomEvent<PacketPosition>).detail;
      schedule();
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
      // Coming back into the page: start here instead of sliding over from the old place
      if (mouse.toStrength === 0 && mouse.strength < 0.05) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      }
      mouse.toX = e.clientX;
      mouse.toY = e.clientY;
      mouse.toStrength = 1;
      schedule();
    };
    const onLeave = () => {
      mouse.toStrength = 0;
      schedule();
    };
    // Redraws at once, so the theme transition captures the new colours.
    const onTheme = () => {
      const style = getComputedStyle(canvas);
      rest = style.getPropertyValue("--needle");
      lit = style.getPropertyValue("--accent-text");
      draw();
    };
    const onResize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      onTheme();
    };

    const observer = new ResizeObserver(onResize);
    observer.observe(canvas);
    window.addEventListener(PACKET_EVENT, onPacket);
    window.addEventListener(THEME_EVENT, onTheme);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener(PACKET_EVENT, onPacket);
      window.removeEventListener(THEME_EVENT, onTheme);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <FieldCanvas ref={ref} aria-hidden="true" />;
};
