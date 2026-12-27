import { ProjectVideo } from "./ProjectVideo";
import type { HighlightCard } from "../data/portfolio";

type ProjectPreviewImageProps = {
  card: HighlightCard;
  image?: string;
  fetchPriority?: "high" | "low";
  loading?: "eager" | "lazy";
};

export function ProjectPreviewImage({
  card,
  image = card.image,
  fetchPriority,
  loading,
}: ProjectPreviewImageProps) {
  // Card thumbnails that were heavy GIFs use a muted looping MP4 that only loads and plays while on screen.
  if (card.cardVideo && image === card.image) {
    return <ProjectVideo className="figure-rollover__file" src={card.cardVideo.src} poster={card.cardVideo.poster} label={card.title} />;
  }

  return (
    <img
      className="figure-rollover__file"
      src={image}
      alt={card.title}
      decoding="async"
      fetchPriority={fetchPriority}
      loading={loading}
    />
  );
}
