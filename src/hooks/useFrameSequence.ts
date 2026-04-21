import { useEffect, useRef, useState } from "react";

export function useFrameSequence(baseUrl: string, total: number, pattern: (i: number) => string) {
  const [loaded, setLoaded] = useState(0);
  const [done, setDone] = useState(false);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    let cancelled = false;
    const imgs: HTMLImageElement[] = [];
    let count = 0;

    const onOne = () => {
      if (cancelled) return;
      count += 1;
      setLoaded(count);
      if (count >= total) setDone(true);
    };

    for (let i = 0; i < total; i++) {
      const img = new Image();
      img.decoding = "async";
      img.src = baseUrl + pattern(i);
      img.onload = onOne;
      img.onerror = onOne;
      imgs.push(img);
    }
    imagesRef.current = imgs;

    return () => {
      cancelled = true;
    };
  }, [baseUrl, total, pattern]);

  return { loaded, total, done, progress: (loaded / total) * 100, images: imagesRef };
}
