import { useEffect, useRef, useState } from "react";

export function useFrameSequence(
  baseUrl: string,
  total: number,
  pattern: (i: number) => string
) {
  const [loaded, setLoaded] = useState(0);
  const [done, setDone] = useState(false);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    let cancelled = false;
    const imgs: HTMLImageElement[] = new Array(total);
    let count = 0;

    const bump = () => {
      if (cancelled) return;
      count += 1;
      setLoaded(count);
      if (count >= total) setDone(true);
    };

    for (let i = 0; i < total; i++) {
      const img = new Image();
      img.decoding = "async";
      // @ts-expect-error fetchPriority is valid but not in TS lib yet
      img.fetchPriority = i < 12 ? "high" : "low";
      img.src = baseUrl + pattern(i);
      const finalize = () => {
        if (typeof img.decode === "function") {
          img.decode().then(bump).catch(bump);
        } else {
          bump();
        }
      };
      if (img.complete && img.naturalWidth > 0) {
        finalize();
      } else {
        img.onload = finalize;
        img.onerror = bump;
      }
      imgs[i] = img;
    }
    imagesRef.current = imgs;

    return () => {
      cancelled = true;
    };
  }, [baseUrl, total, pattern]);

  return {
    loaded,
    total,
    done,
    progress: (loaded / total) * 100,
    images: imagesRef,
  };
}
