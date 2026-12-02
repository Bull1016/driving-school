import Image, { type ImageProps } from "next/image";
import { imageSizes, type ImageSrc } from "@/content/image-sizes";

type ThemeImageProps = Omit<ImageProps, "src" | "width" | "height"> & {
  src: ImageSrc;
};

/** next/image with the intrinsic size of a file in public/images. */
export function ThemeImage({ src, alt, ...props }: ThemeImageProps) {
  const { width, height } = imageSizes[src];
  return <Image src={src} width={width} height={height} alt={alt} {...props} />;
}
