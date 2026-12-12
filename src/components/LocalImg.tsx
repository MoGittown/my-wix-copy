import { localImage } from "@/data/localImages";

type Props = {
  /** Original Wix media filename (key in localImages) */
  file: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
  decoding?: "async" | "auto" | "sync";
};

/** Local WebP with JPEG fallback, width/height from manifest. */
const LocalImg = ({
  file,
  alt,
  className,
  loading = "lazy",
  fetchPriority,
  decoding = "async",
}: Props) => {
  const img = localImage(file);
  return (
    <picture className={className ? "contents" : undefined}>
      <source srcSet={img.webp} type="image/webp" />
      <img
        src={img.jpg}
        alt={alt}
        width={img.width}
        height={img.height}
        className={className}
        loading={loading}
        decoding={decoding}
        {...(fetchPriority ? ({ fetchpriority: fetchPriority } as Record<string, string>) : {})}
      />
    </picture>
  );
};

export default LocalImg;
