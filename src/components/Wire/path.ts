export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
  port: number;
}

const RADIUS = 20;

// One path down through all boxes. Between two boxes it drops, runs sideways halfway down the gap,
// and drops again, with rounded corners.
export const wirePath = (boxes: Box[]) => {
  if (!boxes.length) return "";
  const portX = (b: Box) => Math.round(b.x + b.width * b.port);
  let d = `M ${portX(boxes[0])} ${boxes[0].y}`;

  for (let i = 1; i < boxes.length; i++) {
    const from = boxes[i - 1];
    const to = boxes[i];
    const x1 = portX(from);
    const x2 = portX(to);
    const bottom = from.y + from.height;
    const gap = Math.max(to.y - bottom, 0);
    const r = Math.min(RADIUS, Math.abs(x2 - x1) / 2, gap / 2);
    const middle = bottom + gap / 2;
    const side = Math.sign(x2 - x1);
    d +=
      r < 1
        ? ` L ${x1} ${middle} L ${x2} ${middle}`
        : ` L ${x1} ${middle - r} Q ${x1} ${middle} ${x1 + side * r} ${middle}` +
          ` L ${x2 - side * r} ${middle} Q ${x2} ${middle} ${x2} ${middle + r}`;
    d += ` L ${x2} ${to.y}`;
  }
  const last = boxes[boxes.length - 1];
  return `${d} L ${portX(last)} ${last.y + 24}`;
};
