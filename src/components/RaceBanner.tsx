interface RaceBannerProps {
  src: string;
  alt?: string;
}

export function RaceBanner({ src, alt = '' }: RaceBannerProps) {
  return (
    <div className="race-banner">
      <img
        src={src}
        alt={alt}
        className="fantasy-png"
        loading="eager"
        decoding="async"
      />
    </div>
  );
}
