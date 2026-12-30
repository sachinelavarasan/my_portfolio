"use client";

import { useEffect, useRef, useState } from "react";

import { prefersReducedMotion } from "../../lib/motion";
import { announcePacket } from "../../lib/packet";
import { MapSvg, WireSvg } from "./elements";
import { Box, wirePath } from "./path";

interface Diagram {
  width: number;
  height: number;
  path: string;
  boxes: Box[];
}

const MAP_WIDTH = 64;
// The packet rides this far down the screen
const PACKET_LINE = 0.62;

// Draws one wire through every [data-node] on the canvas (data-port = where it passes, 0 to 1
// across the node) and moves a packet along it with the scroll position. Everything the packet
// has passed gets data-reached. Decorative: the page reads and works the same without it.
export const Wire = () => {
  const [diagram, setDiagram] = useState<Diagram | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const liveRef = useRef<SVGPathElement>(null);
  const packetRef = useRef<SVGGElement>(null);
  const viewRef = useRef<SVGRectElement>(null);

  // Measure the nodes, again whenever the canvas changes size (fonts, "Read more", resizing).
  useEffect(() => {
    const canvas = svgRef.current?.parentElement;
    if (!canvas) return;
    const measure = () => {
      const origin = canvas.getBoundingClientRect();
      const boxes = [...canvas.querySelectorAll<HTMLElement>("[data-node]")].map((el) => {
        const r = el.getBoundingClientRect();
        return {
          x: r.left - origin.left,
          y: r.top - origin.top,
          width: r.width,
          height: r.height,
          port: Number(el.dataset.port ?? 0.5),
        };
      });
      setDiagram({ width: origin.width, height: origin.height, path: wirePath(boxes), boxes });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = svgRef.current?.parentElement;
    const live = liveRef.current;
    const packet = packetRef.current;
    if (!diagram || !canvas || !live || !packet) return;

    const total = live.getTotalLength();
    if (!total) return;
    const stops = [...canvas.querySelectorAll<HTMLElement>("[data-node], [data-stop]")].map((el) => ({
      el,
      y: el.getBoundingClientRect().top - canvas.getBoundingClientRect().top,
    }));
    live.style.strokeDasharray = `${total}`;

    // The wire never goes up, so the length at a given height can be found by halving.
    const lengthAt = (y: number) => {
      let low = 0;
      let high = total;
      for (let i = 0; i < 16; i++) {
        const mid = (low + high) / 2;
        if (live.getPointAtLength(mid).y < y) low = mid;
        else high = mid;
      }
      return high;
    };

    let frame = 0;
    let current = Number(live.dataset.length ?? 0);
    const draw = () => {
      frame = 0;
      const { top, left } = canvas.getBoundingClientRect();
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const target = atBottom ? total : lengthAt(window.innerHeight * PACKET_LINE - top);
      const gap = target - current;
      const settled = Math.abs(gap) < 0.5 || prefersReducedMotion();
      current = settled ? target : current + gap * 0.13;

      const point = live.getPointAtLength(current);
      live.dataset.length = `${current}`;
      live.style.strokeDashoffset = `${total - current}`;
      packet.style.transform = `translate(${point.x}px, ${point.y}px)`;
      announcePacket({ x: point.x + left, y: point.y + top });
      for (const { el, y } of stops) el.toggleAttribute("data-reached", y <= point.y + 1);
      viewRef.current?.setAttribute("y", `${-top}`);
      viewRef.current?.setAttribute("height", `${window.innerHeight}`);
      if (!settled) frame = requestAnimationFrame(draw);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [diagram]);

  const { width = 0, height = 0, path = "", boxes = [] } = diagram ?? {};

  // Minimap: jump to the clicked height
  const jump = (e: React.MouseEvent<SVGSVGElement>) => {
    const canvas = svgRef.current?.parentElement;
    if (!canvas) return;
    const map = e.currentTarget.getBoundingClientRect();
    const y = ((e.clientY - map.top) / map.height) * height;
    window.scrollTo({
      top: window.scrollY + canvas.getBoundingClientRect().top + y - window.innerHeight / 2,
    });
  };

  return (
    <>
      <WireSvg ref={svgRef} width={width} height={height} aria-hidden="true">
        <path d={path} className="base" />
        <path d={path} className="live" ref={liveRef} />
        <g className="packet" ref={packetRef}>
          <circle r="13" />
          <circle r="6" />
        </g>
      </WireSvg>
      {height > 0 && (
        <MapSvg
          viewBox={`0 0 ${width} ${height}`}
          width={MAP_WIDTH}
          height={(MAP_WIDTH * height) / width}
          onClick={jump}
          aria-hidden="true"
        >
          <path d={path} />
          {boxes.map((b, i) => (
            <rect key={i} className="node" x={b.x} y={b.y} width={b.width} height={b.height} rx={36} />
          ))}
          <rect ref={viewRef} className="view" x={2} width={width - 4} rx={36} />
        </MapSvg>
      )}
    </>
  );
};
