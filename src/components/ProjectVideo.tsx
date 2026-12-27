import { useEffect, useRef, useState } from "react";

type ProjectVideoProps = {
  src: string;
  poster: string;
  label: string;
  controls?: boolean;
  className?: string;
  width?: number;
  height?: number;
};

export function ProjectVideo({ src, poster, label, controls = false, width, height, className = "case-video" }: ProjectVideoProps) {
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
  return <video ref={ref} className={className} src={visible ? src : undefined} poster={poster} width={width} height={height} muted loop playsInline controls={controls} preload="none" aria-label={label} />;
}
