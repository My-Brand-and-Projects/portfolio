import Image from "next/image";

type FigureProps = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  priority?: boolean;
  /** Turn off for images with a transparent background. */
  framed?: boolean;
};

export default function Figure({
  src,
  width,
  height,
  alt,
  caption,
  priority = false,
  framed = true,
}: FigureProps) {
  return (
    <figure>
      <Image
        src={src}
        width={width}
        height={height}
        alt={alt}
        priority={priority}
        className={`h-auto w-full ${framed ? "rounded-card border border-line" : ""}`}
      />
      <figcaption className="mt-3 text-xs text-muted">{caption}</figcaption>
    </figure>
  );
}
