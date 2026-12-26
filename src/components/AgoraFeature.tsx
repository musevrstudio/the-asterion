import Image from "next/image";
import Link from "next/link";
import { agora } from "@/content/agora";
import { routePaths } from "@/content/navigation";
import type { Locale } from "@/content/types";

export function AgoraFeature({ locale }: { locale: Locale }) {
  return (
    <section className="page-wrap grid gap-8 border-t fine-rule py-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-center md:gap-12 lg:py-16">
      <div>
        <p className="text-sm text-[#d7ff2f]">{agora.category[locale]}</p>
        <h2 className="mt-3 font-romie text-5xl leading-none text-[#f4f1ea] sm:text-6xl">{agora.name}</h2>
        <p className="mt-4 font-romie text-3xl leading-tight text-[#f4f1ea]">{agora.headline[locale]}</p>
        <p className="mt-3 max-w-xl text-sm leading-7 text-[#b9b5ad]">{agora.summary[locale]}</p>
        <Link href={routePaths[locale].agora} className="mt-5 inline-block text-sm text-[#e9e5dc] underline decoration-[#d7ff2f] underline-offset-8">
          {agora.explore[locale]}
        </Link>
      </div>
      <figure>
        <Image
          src={agora.image.discovery}
          alt={agora.image.alt[locale]}
          width={1000}
          height={563}
          sizes="(min-width: 1252px) 680px, (min-width: 768px) 55vw, calc(100vw - 3rem)"
          className="aspect-video w-full object-cover"
        />
        <figcaption className="mt-3 text-xs leading-5 text-[#b9b5ad]">{agora.image.caption[locale]}</figcaption>
      </figure>
    </section>
  );
}
