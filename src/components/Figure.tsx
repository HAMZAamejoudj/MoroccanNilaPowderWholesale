import Image from "next/image";
import { useTranslations } from "next-intl";
import { images, type ImageKey } from "@/data/products";

type Props = { k: ImageKey; sizes?: string; className?: string; imgClass?: string; priority?: boolean; caption?: boolean };

export function Figure({ k, sizes = "(min-width: 1024px) 50vw, 100vw", className = "", imgClass = "", priority, caption = true }: Props) {
  const t = useTranslations("img");
  const im = images[k];
  return (
    <figure className={className}>
      <Image src={im.src} width={im.w} height={im.h} alt={t(`${k}.alt`)} sizes={sizes} preload={priority} quality={82} className={`w-full bg-soft object-cover ${imgClass}`} />
      {caption && <figcaption className="mt-2.5 text-[.88rem] leading-snug text-ink/75">{t(`${k}.cap`)}</figcaption>}
    </figure>
  );
}
