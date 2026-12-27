import { useEffect, useRef, useState } from "react";

export function CogicVideo({ preview = false }: { preview?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (visible && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) void video.play().catch(() => {});
    else video.pause();
  }, [visible]);
  return <video ref={ref} className="cogic-video" src={visible ? `/assets/Cogic/cogic-film${preview ? "-preview" : ""}.mp4` : undefined} poster="/assets/Cogic/Cogic-NodeClick-poster.png" muted loop playsInline preload="none" aria-label="Cogic: source code becomes a graph" />;
}
