import { useEffect, useState } from "react";

type PetalItem = {
  left: number;
  size: number;
  dur: number;
  delay: number;
  drift: number;
  sway: number;
  swayDur: number;
  spin: number;
  opacity: number;
  color: string;
  shape: number;
};

type SpeckItem = {
  left: number;
  top: number;
  size: number;
  dur: number;
  delay: number;
  dx: number;
  dy: number;
};

const PETAL_COLORS = [
  "oklch(0.55 0.2 25)",
  "oklch(0.64 0.18 28)",
  "oklch(0.95 0.04 85)",
  "oklch(0.86 0.11 78)",
];

const PETAL_PATHS = [
  "M10 1C15 5 17 11 10 19C3 11 5 5 10 1Z",
  "M10 2C16 4 18 12 11 18C6 16 2 10 10 2Z",
  "M10 1C14 6 19 10 10 19C5 13 2 7 10 1Z",
];

export function Petals() {
  const [petals, setPetals] = useState<PetalItem[]>([]);
  const [specks, setSpecks] = useState<SpeckItem[]>([]);

  useEffect(() => {
    setPetals(
      Array.from({ length: 34 }, (_, i) => {
        const layer = i % 3;
        const size = layer === 0 ? 8 + Math.random() * 6 : layer === 1 ? 13 + Math.random() * 7 : 18 + Math.random() * 8;
        const dur = layer === 0 ? 15 + Math.random() * 8 : layer === 1 ? 10 + Math.random() * 6 : 7.5 + Math.random() * 4.5;
        const swaySign = Math.random() < 0.5 ? -1 : 1;
        return {
          left: Math.random() * 100,
          size,
          dur,
          delay: -Math.random() * 22,
          drift: (Math.random() - 0.5) * 340,
          sway: swaySign * (16 + Math.random() * 38),
          swayDur: 3 + Math.random() * 3.8,
          spin: (Math.random() < 0.5 ? -1 : 1) * (240 + Math.random() * 600),
          opacity: layer === 0 ? 0.55 : layer === 1 ? 0.78 : 0.92,
          color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)] ?? PETAL_COLORS[0]!,
          shape: i % PETAL_PATHS.length,
        };
      }),
    );

    setSpecks(
      Array.from({ length: 36 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2.5 + Math.random() * 5,
        dur: 3.4 + Math.random() * 4.6,
        delay: -Math.random() * 7,
        dx: (Math.random() - 0.5) * 18,
        dy: -6 - Math.random() * 16,
      })),
    );
  }, []);

  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
        {specks.map((s, i) => (
          <span
            key={i}
            className="gold-speck"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              ["--twinkle-dur" as string]: `${s.dur}s`,
              ["--twinkle-delay" as string]: `${s.delay}s`,
              ["--speck-dx" as string]: `${s.dx}px`,
              ["--speck-dy" as string]: `${s.dy}px`,
            }}
          />
        ))}
      </div>

      <div aria-hidden className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
        {petals.map((p, i) => (
          <svg
            key={i}
            className="petal"
            viewBox="0 0 20 20"
            width={p.size}
            height={p.size}
            style={{
              left: `${p.left}%`,
              ["--dur" as string]: `${p.dur}s`,
              ["--delay" as string]: `${p.delay}s`,
              ["--drift" as string]: `${p.drift}px`,
              ["--sway" as string]: `${p.sway}px`,
              ["--sway-dur" as string]: `${p.swayDur}s`,
              ["--spin" as string]: `${p.spin}deg`,
              ["--petal-opacity" as string]: p.opacity,
            }}
          >
            <path d={PETAL_PATHS[p.shape] ?? PETAL_PATHS[0]} fill={p.color} />
          </svg>
        ))}
      </div>
    </>
  );
}