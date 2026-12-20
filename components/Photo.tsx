import { getImageProps } from "next/image";

type Props = Omit<React.ComponentProps<"img">, "src" | "srcSet" | "sizes" | "width" | "height"> & {
  src: string;
  alt: string;
  sizes: string;
};

const isLocal = (src: string) => src.startsWith("/") && !src.startsWith("//");

/**
 * <img> i thjeshtë me srcset nga optimizuesi i Next: origjinali mbetet në public/, shfletuesi merr madhësinë e duhur.
 * Pa width/height në markup, që layout-i të vijë nga klasat, njësoj si me <img>.
 */
export default function Photo({ src, alt, sizes, ...rest }: Props) {
  const srcSet = isLocal(src) ? getImageProps({ src, alt, sizes, width: 1920, height: 1080 }).props.srcSet : undefined;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img {...rest} alt={alt} sizes={srcSet ? sizes : undefined} srcSet={srcSet} src={src} />
  );
}

/** Një URL e vetme e optimizuar (max 1920px), për imazhe që shfaqen në madhësinë e tyre natyrale. */
export function fixedPhotoSrc(src: string): string {
  return isLocal(src) ? getImageProps({ src, alt: "", width: 960, height: 540 }).props.src : src;
}
