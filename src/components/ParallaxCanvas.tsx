import { useEffect, useRef } from "react";

interface ParallaxCanvasProps {
  images: React.MutableRefObject<HTMLImageElement[]>;
  frame: number; // can be fractional for blending
  total: number;
}

/**
 * Renders the parallax frame sequence on a single <canvas>.
 * - Uses a fractional frame index to blend between two adjacent frames via globalAlpha.
 * - Draws inside requestAnimationFrame for GPU-friendly compositing.
 * - Handles devicePixelRatio + cover-fit math so it stays crisp on retina.
 */
export function ParallaxCanvas({ images, frame, total }: ParallaxCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(frame);
  const rafRef = useRef(0);
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });

  // keep the latest target frame without re-running the rAF effect
  frameRef.current = frame;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      sizeRef.current = { w, h, dpr };
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const drawCover = (img: HTMLImageElement, alpha: number) => {
      if (!img || !img.naturalWidth) return;
      const { w, h, dpr } = sizeRef.current;
      const cw = w * dpr;
      const ch = h * dpr;
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = cw / ch;
      let dw = cw;
      let dh = ch;
      let dx = 0;
      let dy = 0;
      if (ir > cr) {
        // image wider -> match height, crop sides
        dh = ch;
        dw = ch * ir;
        dx = (cw - dw) / 2;
      } else {
        dw = cw;
        dh = cw / ir;
        dy = (ch - dh) / 2;
      }
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const tick = () => {
      const f = frameRef.current;
      const i0 = Math.floor(f);
      const i1 = Math.min(total - 1, i0 + 1);
      const t = f - i0;
      const imgs = images.current;
      const a = imgs[i0];
      const b = imgs[i1];

      ctx.globalAlpha = 1;
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (a) drawCover(a, 1);
      if (b && t > 0.001 && i1 !== i0) drawCover(b, t);

      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, [images, total]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full block"
      aria-hidden="true"
    />
  );
}
