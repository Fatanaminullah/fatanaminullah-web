import Image from "next/image";

/** A stock photo from public/demos (sources and licences in docs/ASSETS.md).
 *  Fills its parent, which must be positioned. next/image serves AVIF or
 *  WebP at the right width and loads it lazily unless `priority` is set. */
export function Photo({
  name,
  alt = "",
  sizes = "(max-width: 720px) 50vw, 240px",
  className,
  priority,
  position,
}: {
  name: string;
  alt?: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
  position?: string;
}) {
  return (
    <Image
      src={`/demos/${name}.jpg`}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      style={{ objectFit: "cover", objectPosition: position }}
      draggable={false}
    />
  );
}

/** A photo in a box that takes the given class, for product tiles. */
export function ProductPhoto({ name, className, sizes, position }: { name: string; className?: string; sizes?: string; position?: string }) {
  return (
    <span className={className} style={{ position: "relative", display: "block", overflow: "clip" }} aria-hidden="true">
      <Photo name={name} sizes={sizes} position={position} />
    </span>
  );
}
