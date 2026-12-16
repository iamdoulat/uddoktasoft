"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/shared/ThemeProvider";
import { cn } from "@/lib/utils";

interface InteractiveGridBackgroundProps {
  variant?: "light" | "dark" | "auto";
  cellSize?: number;
  fixed?: boolean;
  className?: string;
}

interface LineRunner {
  axis: "x" | "y";
  trackIndex: number;
  pos: number;
  speed: number;
  length: number;
  dir: 1 | -1;
  color: "primary" | "coral";
}

export function InteractiveGridBackground({
  variant = "auto",
  cellSize = 56,
  fixed = false,
  className,
}: InteractiveGridBackgroundProps) {
  const { theme } = useTheme();
  const resolvedVariant: "light" | "dark" =
    variant === "auto" ? theme : variant;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = fixed ? document.documentElement : canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cols = 0;
    let rows = 0;
    let rafId = 0;

    const pointer = { x: -9999, y: -9999, active: false };
    const trailCells = new Map<string, number>();
    let hoveredKey = "";
    let hoverPop = 0;

    // Animated flowing lines gliding along grid tracks
    const runners: LineRunner[] = [];

    const initRunners = () => {
      runners.length = 0;
      const safeCols = Math.max(4, cols);
      const safeRows = Math.max(4, rows);

      const seeds: Array<{
        axis: "x" | "y";
        ratio: number;
        speed: number;
        length: number;
        dir: 1 | -1;
        color: "primary" | "coral";
      }> = [
        { axis: "x", ratio: 0.16, speed: 1.55, length: 140, dir: 1, color: "primary" },
        { axis: "x", ratio: 0.44, speed: 1.2, length: 170, dir: -1, color: "coral" },
        { axis: "x", ratio: 0.72, speed: 1.8, length: 130, dir: 1, color: "primary" },
        { axis: "y", ratio: 0.2, speed: 1.35, length: 150, dir: 1, color: "primary" },
        { axis: "y", ratio: 0.52, speed: 1.65, length: 135, dir: -1, color: "coral" },
        { axis: "y", ratio: 0.82, speed: 1.25, length: 160, dir: 1, color: "primary" },
      ];

      seeds.forEach((s, idx) => {
        const trackCount = s.axis === "x" ? safeRows : safeCols;
        const maxDist = s.axis === "x" ? width : height;
        runners.push({
          axis: s.axis,
          trackIndex: Math.max(1, Math.min(trackCount - 1, Math.floor(trackCount * s.ratio))),
          pos: (idx * 240) % Math.max(300, maxDist),
          speed: s.speed,
          length: s.length,
          dir: s.dir,
          color: s.color,
        });
      });
    };

    const resize = () => {
      if (fixed) {
        width = Math.max(1, window.innerWidth);
        height = Math.max(1, window.innerHeight);
      } else {
        const rect = (canvas.parentElement ?? parent).getBoundingClientRect();
        width = Math.max(1, Math.floor(rect.width));
        height = Math.max(1, Math.floor(rect.height));
      }

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      cols = Math.ceil(width / cellSize);
      rows = Math.ceil(height / cellSize);
      initRunners();
    };

    const updatePointer = (clientX: number, clientY: number) => {
      let x = clientX;
      let y = clientY;
      let inside = true;

      if (!fixed && canvas.parentElement) {
        const rect = canvas.parentElement.getBoundingClientRect();
        x = clientX - rect.left;
        y = clientY - rect.top;
        inside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height;
      }

      if (inside) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;

        const c = Math.floor(x / cellSize);
        const r = Math.floor(y / cellSize);
        const key = `${c},${r}`;

        if (key !== hoveredKey) {
          hoveredKey = key;
          hoverPop = 0.25;
        }

        // Trail intensity on hovered cell and immediate 3x3 neighbors
        for (let dc = -1; dc <= 1; dc++) {
          for (let dr = -1; dr <= 1; dr++) {
            const nc = c + dc;
            const nr = r + dr;
            if (nc < 0 || nr < 0 || nc >= cols || nr >= rows) continue;
            const nKey = `${nc},${nr}`;
            const target = dc === 0 && dr === 0 ? 1 : 0.45;
            const prev = trailCells.get(nKey) ?? 0;
            if (target > prev) trailCells.set(nKey, target);
          }
        }
      } else {
        pointer.active = false;
        hoveredKey = "";
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onMouseMove = (e: MouseEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onPointerLeave = () => {
      pointer.active = false;
      hoveredKey = "";
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // 1. Base Grid Lines
      ctx.strokeStyle =
        resolvedVariant === "light"
          ? "rgba(27, 76, 64, 0.075)"
          : "rgba(179, 231, 25, 0.075)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let c = 0; c <= cols; c++) {
        const x = c * cellSize + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let r = 0; r <= rows; r++) {
        const y = r * cellSize + 0.5;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // 2. Animated Flowing Background Lines along Grid Tracks
      for (const runner of runners) {
        const maxSpan = runner.axis === "x" ? width : height;
        runner.pos += runner.speed * runner.dir;

        if (runner.dir === 1 && runner.pos - runner.length > maxSpan) {
          runner.pos = -40;
          runner.trackIndex =
            ((runner.trackIndex + 3) % Math.max(2, (runner.axis === "x" ? rows : cols) - 1)) + 1;
        } else if (runner.dir === -1 && runner.pos + runner.length < 0) {
          runner.pos = maxSpan + 40;
          runner.trackIndex =
            ((runner.trackIndex + 2) % Math.max(2, (runner.axis === "x" ? rows : cols) - 1)) + 1;
        }

        const fixedCoord = runner.trackIndex * cellSize + 0.5;
        const head = runner.pos;
        const tail = runner.pos - runner.length * runner.dir;

        const grad =
          runner.axis === "x"
            ? ctx.createLinearGradient(tail, fixedCoord, head, fixedCoord)
            : ctx.createLinearGradient(fixedCoord, tail, fixedCoord, head);

        if (resolvedVariant === "light") {
          const rgb = runner.color === "primary" ? "27, 76, 64" : "234, 167, 156";
          const headAlpha = runner.color === "primary" ? 0.55 : 0.75;
          grad.addColorStop(0, `rgba(${rgb}, 0)`);
          grad.addColorStop(0.7, `rgba(${rgb}, ${(headAlpha * 0.45).toFixed(2)})`);
          grad.addColorStop(1, `rgba(${rgb}, ${headAlpha})`);
        } else {
          const rgb = runner.color === "primary" ? "179, 231, 25" : "234, 167, 156";
          grad.addColorStop(0, `rgba(${rgb}, 0)`);
          grad.addColorStop(0.7, `rgba(${rgb}, 0.35)`);
          grad.addColorStop(1, `rgba(${rgb}, 0.85)`);
        }

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.75;
        ctx.beginPath();
        if (runner.axis === "x") {
          ctx.moveTo(tail, fixedCoord);
          ctx.lineTo(head, fixedCoord);
        } else {
          ctx.moveTo(fixedCoord, tail);
          ctx.lineTo(fixedCoord, head);
        }
        ctx.stroke();

        // Crisp glowing node at the runner head
        ctx.fillStyle =
          resolvedVariant === "light"
            ? runner.color === "primary"
              ? "#B3E719"
              : "#EAA79C"
            : runner.color === "primary"
              ? "#B3E719"
              : "#EAA79C";
        ctx.beginPath();
        if (runner.axis === "x") {
          ctx.arc(head, fixedCoord, 2.2, 0, Math.PI * 2);
        } else {
          ctx.arc(fixedCoord, head, 2.2, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      // 3. Background Block Pop & Trail Highlight
      if (pointer.active && hoveredKey) {
        hoverPop = Math.min(1, hoverPop + 0.16);
      } else {
        hoverPop = Math.max(0, hoverPop - 0.1);
      }

      for (const [key, intensity] of trailCells.entries()) {
        const [cStr, rStr] = key.split(",");
        const c = Number(cStr);
        const r = Number(rStr);
        const x = c * cellSize;
        const y = r * cellSize;
        const isCurrentHover = pointer.active && key === hoveredKey;

        // Pop expansion (2px outward pop on hovered cell)
        const popOffset = isCurrentHover ? hoverPop * 2.5 : intensity * 0.8;
        const bx = x - popOffset;
        const by = y - popOffset;
        const bw = cellSize + popOffset * 2;
        const bh = cellSize + popOffset * 2;

        if (resolvedVariant === "light") {
          if (isCurrentHover) {
            // Tactile white/lime pop card on hovered block (50% reduced highlight intensity)
            ctx.save();
            ctx.shadowColor = "rgba(9, 22, 39, 0.06)";
            ctx.shadowBlur = 12;
            ctx.shadowOffsetY = 3;
            ctx.fillStyle = `rgba(255, 255, 255, ${(0.44 * hoverPop).toFixed(3)})`;
            ctx.fillRect(bx + 1, by + 1, bw - 2, bh - 2);
            ctx.restore();

            ctx.fillStyle = `rgba(179, 231, 25, ${(0.11 * hoverPop).toFixed(3)})`;
            ctx.fillRect(bx + 1, by + 1, bw - 2, bh - 2);

            ctx.strokeStyle = `rgba(27, 76, 64, ${(0.275 * hoverPop).toFixed(3)})`;
            ctx.lineWidth = 1.25;
            ctx.strokeRect(bx + 0.5, by + 0.5, bw - 1, bh - 1);
          } else {
            ctx.fillStyle = `rgba(179, 231, 25, ${(intensity * 0.08).toFixed(3)})`;
            ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2);
          }
        } else {
          if (isCurrentHover) {
            ctx.save();
            ctx.shadowColor = "rgba(179, 231, 25, 0.125)";
            ctx.shadowBlur = 14;
            ctx.fillStyle = `rgba(27, 76, 64, ${(0.325 * hoverPop).toFixed(3)})`;
            ctx.fillRect(bx + 1, by + 1, bw - 2, bh - 2);
            ctx.restore();

            ctx.strokeStyle = `rgba(179, 231, 25, ${(0.425 * hoverPop).toFixed(3)})`;
            ctx.lineWidth = 1.25;
            ctx.strokeRect(bx + 0.5, by + 0.5, bw - 1, bh - 1);
          } else {
            ctx.fillStyle = `rgba(179, 231, 25, ${(intensity * 0.06).toFixed(3)})`;
            ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2);
          }
        }

        if (!isCurrentHover) {
          const next = intensity - 0.035;
          if (next <= 0.01) {
            trailCells.delete(key);
          } else {
            trailCells.set(key, next);
          }
        }
      }

      // 4. Radial Border-Line Glow Centered at Cursor (matches Quland win-btn)
      if (pointer.active) {
        const radius = cellSize * 2.1;
        const minC = Math.max(0, Math.floor((pointer.x - radius) / cellSize));
        const maxC = Math.min(cols, Math.ceil((pointer.x + radius) / cellSize));
        const minR = Math.max(0, Math.floor((pointer.y - radius) / cellSize));
        const maxR = Math.min(rows, Math.ceil((pointer.y + radius) / cellSize));

        const borderGrad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          radius
        );

        if (resolvedVariant === "light") {
          borderGrad.addColorStop(0, "rgba(27, 76, 64, 0.85)");
          borderGrad.addColorStop(0.45, "rgba(179, 231, 25, 0.7)");
          borderGrad.addColorStop(1, "rgba(27, 76, 64, 0)");
        } else {
          borderGrad.addColorStop(0, "rgba(179, 231, 25, 0.95)");
          borderGrad.addColorStop(0.5, "rgba(234, 167, 156, 0.5)");
          borderGrad.addColorStop(1, "rgba(179, 231, 25, 0)");
        }

        ctx.strokeStyle = borderGrad;
        ctx.lineWidth = 1.75;
        ctx.beginPath();
        for (let c = minC; c <= maxC; c++) {
          const lx = c * cellSize + 0.5;
          ctx.moveTo(lx, Math.max(0, pointer.y - radius));
          ctx.lineTo(lx, Math.min(height, pointer.y + radius));
        }
        for (let r = minR; r <= maxR; r++) {
          const ly = r * cellSize + 0.5;
          ctx.moveTo(Math.max(0, pointer.x - radius), ly);
          ctx.lineTo(Math.min(width, pointer.x + radius), ly);
        }
        ctx.stroke();
      }

      rafId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [resolvedVariant, cellSize, fixed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none",
        fixed ? "fixed inset-0 z-0 h-screen w-screen" : "absolute inset-0 h-full w-full",
        className
      )}
    />
  );
}
