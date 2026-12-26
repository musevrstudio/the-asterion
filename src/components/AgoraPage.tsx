import Image from "next/image";
import { agora, agoraInquiry } from "@/content/agora";
import { alternateLocale, routePaths } from "@/content/navigation";
import { site } from "@/content/site";
import type { Locale } from "@/content/types";
import { JsonLd } from "./JsonLd";
import { SiteShell } from "./SiteShell";

const ctaClass = "lime-cta inline-block px-5 py-3 text-center text-sm";

export function AgoraPage({ locale }: { locale: Locale }) {
  const url = `${site.url}${routePaths[locale].agora}`;

  return (
    <SiteShell locale={locale} active="agora" alternateHref={routePaths[alternateLocale(locale)].agora}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          "@id": `${url}#experience`,
          name: agora.name,
          url,
          description: agora.metaDescription[locale],
          image: `${site.url}${agora.image.hero}`,
          genre: agora.category[locale],
          creativeWorkStatus: agora.status[locale],
          creator: { "@id": `${site.url}/#organization` },
        }}
      />
      <section aria-labelledby="agora-title" className="border-b fine-rule bg-[#111317]">
        <div className="page-wrap pb-8 pt-12 sm:pb-10 sm:pt-16">
          <p className="text-sm text-[#d7ff2f]">{agora.category[locale]}</p>
          <h1 id="agora-title" className="mt-4 font-romie text-[4.25rem] leading-none text-[#f4f1ea] sm:text-[6rem] lg:text-[8rem]">
            {agora.name}
          </h1>
          <p className="mt-4 max-w-2xl text-balance font-romie text-3xl leading-tight text-[#f4f1ea] sm:text-5xl">
            {agora.headline[locale]}
          </p>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#b9b5ad] sm:text-lg sm:leading-8">{agora.summary[locale]}</p>
          <a className={`mt-8 ${ctaClass}`} href={agoraInquiry}>{agora.partnerships.cta[locale]}</a>
          <p className="mt-5 text-sm leading-6 text-[#b9b5ad]">{agora.status[locale]} {agora.credit[locale]}</p>
        </div>
        <figure className="page-wrap pb-6 sm:pb-8">
          <Image
            src={agora.image.hero}
            alt={agora.image.alt[locale]}
            width={1672}
            height={941}
            sizes="(min-width: 1252px) 1180px, calc(100vw - 3rem)"
            loading="eager"
            fetchPriority="high"
            className="aspect-[4/3] w-full object-cover object-[49%_50%] sm:aspect-video"
          />
          <figcaption className="mt-3 text-xs leading-5 text-[#b9b5ad]">{agora.image.caption[locale]}</figcaption>
        </figure>
      </section>

      <section className="page-wrap grid gap-6 py-14 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12 lg:py-20">
        <h2 className="text-balance font-romie text-4xl leading-tight text-[#f4f1ea] sm:text-5xl">
          {agora.experience.title[locale]}
        </h2>
        <div className="max-w-2xl space-y-4 text-base leading-8 text-[#b9b5ad]">
          {agora.experience.body[locale].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>

      <section className="border-t fine-rule bg-[#111317]">
        <div className="page-wrap grid gap-6 py-14 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12 lg:py-20">
          <h2 className="text-balance font-romie text-4xl leading-tight text-[#f4f1ea] sm:text-5xl">
            {agora.partnerships.title[locale]}
          </h2>
          <div>
            <div className="max-w-2xl space-y-4 text-base leading-8 text-[#b9b5ad]">
              {agora.partnerships.body[locale].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a className={ctaClass} href={agoraInquiry}>{agora.partnerships.cta[locale]}</a>
              <a className="text-sm text-[#e9e5dc] underline decoration-[#d7ff2f] underline-offset-4" href={agoraInquiry}>
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
