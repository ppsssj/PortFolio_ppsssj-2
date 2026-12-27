import { useEffect, useRef, useState } from "react";

type CogicVideoProps = {
  src?: string;
  poster?: string;
  label?: string;
  controls?: boolean;
  width?: number;
  height?: number;
};

export function CogicVideo({ src = "/assets/Cogic/cogic-film.mp4", poster = "/assets/Cogic/graph-explorer-p25.png", label = "Cogic: source code becomes a graph", controls = false, width, height }: CogicVideoProps) {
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
  return <video ref={ref} className="cogic-video" src={visible ? src : undefined} poster={poster} width={width} height={height} muted loop playsInline controls={controls} preload="none" aria-label={label} />;
}
