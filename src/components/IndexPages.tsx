import Image from "next/image";
import Link from "next/link";
import { audiencePages, type AudienceKey } from "@/content/audiences";
import { divisions } from "@/content/divisions";
import { academicEngagements, academicIntro, chronology, futureNotes, journalIntro } from "@/content/journal";
import { projectPath, routePaths } from "@/content/navigation";
import { projects } from "@/content/projects";
import { presence } from "@/content/presence";
import { site } from "@/content/site";
import type { Locale } from "@/content/types";
import { AgoraFeature } from "./AgoraFeature";
import { MediaBlock } from "./MediaBlock";
import { SiteShell } from "./SiteShell";

export function WorkIndex({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale} active="work" alternateHref={routePaths[locale === "en" ? "tr" : "en"].work}>
      <PageHeader
        locale={locale}
        eyebrow={locale === "en" ? "Works" : "İşler"}
        title={locale === "en" ? "Works shaped through research, memory and cultural experience." : "Araştırma, hafıza ve kültürel deneyimle şekillenen işler."}
        body={locale === "en" ? "A selection of original worlds, archive systems, cultural experiences and visual works developed through the practice." : "Pratik içinde geliştirilen özgün dünyalar, arşiv sistemleri, kültürel deneyimler ve görsel işlerden bir seçki."}
      />
      <section className="page-wrap grid gap-8 pb-20">
        {projects.map((project) => {
          const externalUrl = project.externalUrl;
          const ctaClassName = "mt-6 inline-block text-sm text-[#e9e5dc] underline decoration-[#d7ff2f] underline-offset-8";
          return (
            <article key={project.slug} className="grid gap-6 border-t fine-rule pt-8 md:grid-cols-[0.65fr_1.35fr]">
              <MediaBlock media={project.heroMedia} locale={locale} className="min-h-64" />
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[#d7ff2f]">
                  {project.featured ? (locale === "en" ? "Original / Ongoing" : "Özgün / Devam Eden") : divisions[project.division].name}
                </p>
                <h2 className="mt-4 font-romie text-5xl text-[#f4f1ea]">{project.displayTitle?.[locale] ?? project.title}</h2>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-[#a7a39b]">{project.summary[locale]}</p>
                {externalUrl ? (
                  <a href={externalUrl} className={ctaClassName}>{externalProjectLabel(externalUrl)}</a>
                ) : (
                  <Link href={projectPath(locale, project.slug)} className={ctaClassName}>{locale === "en" ? "Open work" : "İşi incele"}</Link>
                )}
              </div>
            </article>
          );
        })}
      </section>
    </SiteShell>
  );
}

export function OriginalsPage({ locale }: { locale: Locale }) {
  const original = projects.find((project) => project.featured)!;
  return (
    <SiteShell locale={locale} active="originals" alternateHref={routePaths[locale === "en" ? "tr" : "en"].originals}>
      <PageHeader
        locale={locale}
        eyebrow="The Asterion Originals"
        title={locale === "en" ? "Original worlds with the capacity to move across forms." : "Farklı biçimlere açılabilen özgün dünyalar."}
        body={locale === "en" ? "Originals is where authored intellectual properties are developed through research, writing, visual world-building and long-term cultural strategy." : "Originals; özgün fikri mülkiyetlerin araştırma, yazım, görsel dünya kurma ve uzun vadeli kültürel stratejiyle geliştirildiği alandır."}
      />
      <section className="page-wrap grid gap-10 pb-20 lg:grid-cols-2">
        <MediaBlock media={original.heroMedia} locale={locale} className="min-h-[30rem]" />
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[#d7ff2f]">{locale === "en" ? "Original / Ongoing" : "Özgün / Devam Eden"}</p>
          <h2 className="mt-4 font-romie text-7xl text-[#f4f1ea]">{original.title}</h2>
          <p className="mt-6 text-sm leading-7 text-[#a7a39b]">{original.summary[locale]}</p>
          {original.externalUrl ? (
            <a href={original.externalUrl} className="lime-cta mt-8 inline-block px-5 py-3 text-sm" style={{ color: "#090a0c" }}>nud38.com</a>
          ) : (
            <Link href={projectPath(locale, original.slug)} className="lime-cta mt-8 inline-block px-5 py-3 text-sm" style={{ color: "#090a0c" }}>{locale === "en" ? "Explore NU.D38" : "NU.D38'i incele"}</Link>
          )}
        </div>
      </section>
      <AgoraFeature locale={locale} />
    </SiteShell>
  );
}

export function AudiencePage({ locale, audience }: { locale: Locale; audience: AudienceKey }) {
  const content = audiencePages[audience];
  const otherLocale = locale === "en" ? "tr" : "en";

  return (
    <SiteShell locale={locale} active={audience} alternateHref={routePaths[otherLocale][audience]}>
      <PageHeader
        locale={locale}
        eyebrow={content.eyebrow[locale]}
        title={content.title[locale]}
        body={content.body[locale]}
      />
      <section className="page-wrap grid gap-10 pb-20 lg:grid-cols-[0.85fr_1.15fr]">
        <aside className="border fine-rule p-7">
          <p className="text-xs uppercase tracking-[0.24em] text-[#d7ff2f]">
            {locale === "en" ? "Advisory" : "Danışmanlık"}
          </p>
          <h2 className="mt-4 font-romie text-4xl leading-none text-[#f4f1ea]">{content.advisoryTitle[locale]}</h2>
          <p className="mt-5 text-sm leading-7 text-[#a7a39b]">{content.advisoryBody[locale]}</p>
          <div className="my-7 border-t fine-rule" />
          <p className="text-xs uppercase tracking-[0.24em] text-[#d7ff2f]">
            {locale === "en" ? "Pilot logic" : "Pilot mantığı"}
          </p>
          <h2 className="mt-4 font-romie text-4xl leading-none text-[#f4f1ea]">{content.outcome[locale]}</h2>
          <p className="mt-5 text-sm leading-7 text-[#a7a39b]">
            {locale === "en"
              ? "A pilot can be shaped as a compact prototype, visitor journey, archive interface, workshop or installation study before a larger public program."
              : "Pilot; daha büyük bir kamusal programdan önce kompakt bir prototip, ziyaretçi yolculuğu, arşiv arayüzü, atölye veya kurulum çalışması olarak şekillenebilir."}
          </p>
          <Link href={routePaths[locale].contact} className="lime-cta mt-7 inline-block px-5 py-3 text-sm" style={{ color: "#090a0c" }}>
            {content.cta[locale]}
          </Link>
        </aside>
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[#d7ff2f]">{content.pointsTitle[locale]}</p>
          <div className="mt-6 grid gap-px border fine-rule">
            {content.points.map((point, index) => (
              <article key={point.en} className="grid grid-cols-[4rem_1fr] bg-[#111317]">
                <span className="border-r fine-rule p-5 text-[#d7ff2f]">{String(index + 1).padStart(2, "0")}</span>
                <h2 className="p-5 text-sm leading-7 text-[#e9e5dc]">{point[locale]}</h2>
              </article>
            ))}
          </div>
          <Link
            href={locale === "en" ? "/en/studio/selected-history" : "/tr/studyo/secili-gecmis"}
            className="mt-7 inline-block text-sm text-[#e9e5dc] underline decoration-[#d7ff2f] underline-offset-8"
          >
            {locale === "en" ? "View selected institutional history" : "Seçili kurumsal geçmişi incele"}
          </Link>
        </div>
      </section>
      {audience === "institutions" ? <AgoraFeature locale={locale} /> : null}
    </SiteShell>
  );
}

export function PresencePage({ locale }: { locale: Locale }) {
  const otherLocale = locale === "en" ? "tr" : "en";
  const deliveryScope = locale === "en"
    ? ["Creative and curatorial direction", "Character, performance and narrative production", "Architectural enclosure and hardware integration", "Testing, calibration and operational handover"]
    : ["Yaratıcı ve küratöryel yönetim", "Karakter, performans ve anlatı üretimi", "Mimari ünite ve donanım entegrasyonu", "Test, kalibrasyon ve operasyonel devir"];

  return (
    <SiteShell locale={locale} active="presence" alternateHref={routePaths[otherLocale].presence}>
      <section className="page-wrap grid gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[#d7ff2f]">
            {presence.name} / {presence.eyebrow[locale]}
          </p>
          <h1 className="mt-6 max-w-4xl text-balance font-romie text-[clamp(3.6rem,7.3vw,7rem)] leading-[0.91] text-[#f4f1ea]">
            {presence.headline[locale]}
          </h1>
          <p className="mt-8 max-w-2xl text-pretty text-lg leading-8 text-[#b9b5ad]">{presence.intro[locale]}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href={routePaths[locale].contact} className="lime-cta px-5 py-3 text-sm" style={{ color: "#090a0c" }}>
              {presence.contactCta[locale]}
            </Link>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("Asterion Presence")}`}
              className="border fine-rule px-5 py-3 text-sm text-[#e9e5dc] transition-colors hover:text-[#d7ff2f]"
            >
              {site.email}
            </a>
          </div>
        </div>
        <figure className="presence-product-media">
          <div className="presence-product-frame relative overflow-hidden">
            <Image
              src="/media/asterion-presence-v3.png"
              alt={presence.alt[locale]}
              fill
              priority
              className="object-contain"
              sizes="(min-width: 1024px) 42vw, calc(100vw - 3rem)"
            />
          </div>
          <figcaption className="media-caption"><span>{presence.caption[locale]}</span></figcaption>
        </figure>
      </section>

      <section className="border-y fine-rule bg-[#111317]">
        <div className="page-wrap grid gap-px lg:grid-cols-2">
          {[presence.encounter, presence.setting].map((section) => (
            <article key={section.title.en} className="py-12 lg:px-10 lg:first:border-r lg:first:border-[#e9e5dc]/[0.18]">
              <p className="text-xs uppercase tracking-[0.24em] text-[#d7ff2f]">{section.title[locale]}</p>
              <p className="mt-5 max-w-xl text-lg leading-8 text-[#e9e5dc]">{section.body[locale]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-wrap py-20">
        <p className="text-xs uppercase tracking-[0.24em] text-[#d7ff2f]">{locale === "en" ? "The craft" : "Yaratıcı üretim"}</p>
        <h2 className="mt-5 max-w-4xl font-romie text-[clamp(3rem,6vw,5.8rem)] leading-[0.94] text-[#f4f1ea]">
          {locale === "en" ? "Crafted with precision. Made to resonate." : "Hassasiyetle üretilir. İz bırakmak için tasarlanır."}
        </h2>
        <div className="mt-12 grid gap-px border fine-rule md:grid-cols-2">
          {presence.craft.map((item, index) => (
            <article key={item.title.en} className="bg-[#111317] p-7 sm:p-9">
              <p className="text-xs uppercase tracking-[0.2em] text-[#d7ff2f]">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 font-romie text-4xl leading-none text-[#f4f1ea]">{item.title[locale]}</h3>
              <p className="mt-5 max-w-xl text-sm leading-7 text-[#a7a39b]">{item.body[locale]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y fine-rule">
        <div className="page-wrap grid gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#d7ff2f]">{locale === "en" ? "Institutional integrity" : "Kurumsal doğruluk"}</p>
            <h2 className="mt-5 max-w-3xl font-romie text-5xl leading-none text-[#f4f1ea]">{presence.integrity.title[locale]}</h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-[#a7a39b]">{presence.integrity.body[locale]}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#d7ff2f]">{locale === "en" ? "Designed for" : "Kullanım alanları"}</p>
            <ul className="mt-6 border-t fine-rule">
              {presence.contexts[locale].map((context) => (
                <li key={context} className="border-b fine-rule py-4 text-sm text-[#e9e5dc]">{context}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="page-wrap grid gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[#d7ff2f]">{locale === "en" ? "Integrated delivery" : "Bütünleşik teslim"}</p>
          <h2 className="mt-5 font-romie text-5xl leading-none text-[#f4f1ea]">{presence.delivery.title[locale]}</h2>
          <p className="mt-6 text-sm leading-7 text-[#a7a39b]">{presence.delivery.body[locale]}</p>
        </div>
        <ol className="grid gap-px border fine-rule sm:grid-cols-2">
          {deliveryScope.map((item, index) => (
            <li key={item} className="bg-[#111317] p-6">
              <span className="text-xs text-[#d7ff2f]">{String(index + 1).padStart(2, "0")}</span>
              <p className="mt-4 text-sm leading-6 text-[#e9e5dc]">{item}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-[#4b00ff] py-16">
        <div className="page-wrap grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#d7ff2f]">{presence.name}</p>
            <h2 className="mt-5 max-w-4xl font-romie text-[clamp(3rem,6vw,5.7rem)] leading-[0.94] text-white">{presence.closing.title[locale]}</h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/80">{presence.closing.body[locale]}</p>
          </div>
          <Link href={routePaths[locale].contact} className="lime-cta justify-self-start px-5 py-3 text-sm lg:justify-self-end" style={{ color: "#090a0c" }}>
            {presence.contactCta[locale]}
          </Link>
        </div>
      </section>

      <section className="page-wrap py-8">
        <p className="max-w-5xl text-xs leading-6 text-[#77746e]">{presence.technicalNote[locale]}</p>
      </section>
    </SiteShell>
  );
}

export function ProductionPage({ locale }: { locale: Locale }) {
  const practices: Array<{
    title: Record<Locale, string>;
    body: Record<Locale, string>;
    href?: string;
  }> = [
    {
      title: { en: "Institutional Advisory", tr: "Kurumsal Danışmanlık" },
      body: {
        en: "Cultural positioning, research framing, archive strategy, visitor experience direction and pilot planning for institutions, destinations and learning programs.",
        tr: "Kurumlar, destinasyonlar ve öğrenme programları için kültürel konumlandırma, araştırma çerçevesi, arşiv stratejisi, ziyaretçi deneyimi yönlendirmesi ve pilot planlama.",
      },
    },
    {
      title: { en: "Research & Interpretation", tr: "Araştırma ve Yorum" },
      body: {
        en: "Research, writing, interpretation, treatments and archive work for long-term cultural projects.",
        tr: "Uzun soluklu kültürel işler için araştırma, yazım, yorumlama, tretman ve arşiv çalışması.",
      },
    },
    {
      title: { en: "Film & Documentary", tr: "Film ve Belgesel" },
      body: {
        en: "Documentary inquiry, film direction, artist films, interviews, visual essays and cinematic forms shaped by the subject.",
        tr: "Konu tarafından şekillenen belgesel araştırma, film yönetimi, sanatçı filmleri, röportajlar, görsel denemeler ve sinematik biçimler.",
      },
    },
    {
      title: { en: "Museum & Exhibition", tr: "Müze ve Sergi" },
      body: {
        en: "Museum concepts, exhibition interpretation, visitor journeys, archive reading and cultural heritage experiences.",
        tr: "Müze konseptleri, sergi yorumlama, ziyaretçi yolculukları, arşiv okuması ve kültürel miras deneyimleri.",
      },
    },
    {
      title: { en: "Archive Wall", tr: "Arşiv Duvarı" },
      body: {
        en: "Archive interpretation, curation and interactive LED wall systems for museums, institutions and cultural memory projects.",
        tr: "Müzeler, kurumlar ve kültürel hafıza projeleri için arşiv yorumlama, kürasyon ve interaktif LED wall sistemleri.",
      },
    },
    {
      title: { en: "Asterion Presence", tr: "Asterion Presence" },
      body: {
        en: "Life-scale digital figures for museums, exhibitions, brands and public spaces, shaped through research, character direction, performance, system integration and installation.",
        tr: "Müzeler, sergiler, markalar ve kamusal alanlar için araştırma, karakter yönetimi, performans, sistem entegrasyonu ve kurulumla şekillenen insan ölçeğinde dijital figürler.",
      },
      href: routePaths[locale].presence,
    },
    {
      title: { en: "Visual Systems", tr: "Görsel Sistemler" },
      body: {
        en: "Creative direction, art direction, moving image, motion design, 3D, animation and post-production when the work requires them.",
        tr: "İşin gerektirdiği yerde yaratıcı yönetim, sanat yönetimi, hareketli görüntü, motion design, 3D, animasyon ve post-prodüksiyon.",
      },
    },
    {
      title: { en: "Spatial & Interactive", tr: "Mekansal ve Etkileşimli" },
      body: {
        en: "Spatial media, interactive environments, real-time cinematics and immersive installations shaped around meaning and participation.",
        tr: "Anlam ve katılım etrafında şekillenen mekansal medya, etkileşimli ortamlar, gerçek zamanlı sinematikler ve immersif enstalasyonlar.",
      },
    },
  ];

  return (
    <SiteShell locale={locale} active="production" alternateHref={routePaths[locale === "en" ? "tr" : "en"].production}>
      <PageHeader
        locale={locale}
        eyebrow={locale === "en" ? "Capabilities" : "Yetkinlikler"}
        title={locale === "en" ? "Capabilities held inside a cultural practice." : "Kültürel bir pratiğin içindeki yetkinlikler."}
        body={locale === "en" ? "Research, archive interpretation, film, spatial experience, visual systems and public presentation are used according to the needs of each work." : "Araştırma, arşiv yorumlama, film, mekansal deneyim, görsel sistemler ve kamusal sunum her işin ihtiyacına göre kullanılır."}
      />
      <section className="page-wrap grid gap-px border fine-rule pb-20 md:grid-cols-2">
        {practices.map((practice) => (
          <article key={practice.title.en} className="bg-[#111317] p-7">
            <h2 className="font-romie text-4xl text-[#f4f1ea]">{practice.title[locale]}</h2>
            <p className="mt-5 text-sm leading-7 text-[#a7a39b]">{practice.body[locale]}</p>
            {practice.href ? (
              <Link href={practice.href} className="mt-6 inline-block text-sm text-[#e9e5dc] underline decoration-[#d7ff2f] underline-offset-8">
                {locale === "en" ? "Explore Asterion Presence" : "Asterion Presence'ı keşfedin"}
              </Link>
            ) : null}
          </article>
        ))}
      </section>
      <section className="page-wrap pb-20 text-sm leading-7 text-[#a7a39b]">
        {locale === "en"
          ? "Each method is chosen for the subject, the site and the audience, not as a fixed service package."
          : "Her yöntem sabit bir hizmet paketi olarak değil; konuya, mekana ve izleyiciye göre seçilir."}
      </section>
    </SiteShell>
  );
}

export function StudioPage({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale} active="studio" alternateHref={routePaths[locale === "en" ? "tr" : "en"].studio}>
      <PageHeader
        locale={locale}
        eyebrow={locale === "en" ? "Studio" : "Stüdyo"}
        title={locale === "en" ? "An independent cultural practice." : "Bağımsız bir kültürel pratik."}
        body={locale === "en" ? "The Asterion works through research, archives, cultural experience, original intellectual properties and visual systems." : "The Asterion; araştırma, arşivler, kültürel deneyim, özgün fikri mülkiyetler ve görsel sistemler üzerinden çalışır."}
      />
      <section className="page-wrap grid gap-10 pb-20 md:grid-cols-2">
        <div className="text-sm leading-7 text-[#a7a39b]">
          <p>
            {locale === "en"
              ? "The practice brings together research, writing, visual direction, archive interpretation, moving image and spatial experience."
              : "Pratik; araştırmayı, yazımı, görsel yönetimi, arşiv yorumlamayı, hareketli görüntüyü ve mekansal deneyimi bir araya getirir."}
          </p>
          <p className="mt-5">
            {locale === "en"
              ? "Projects are developed through purpose-built teams of filmmakers, designers, researchers, writers, developers, artists, architects and production specialists."
              : "Projeler; film yapımcıları, tasarımcılar, araştırmacılar, yazarlar, yazılımcılar, sanatçılar, mimarlar ve prodüksiyon uzmanlarından oluşan projeye özel ekiplerle geliştirilir."}
          </p>
        </div>
        <aside className="border fine-rule p-7">
          <p className="text-xs uppercase tracking-[0.24em] text-[#d7ff2f]">{locale === "en" ? "Direction" : "Yön"}</p>
          <h2 className="mt-4 font-romie text-4xl text-[#f4f1ea]">
            {locale === "en" ? "Research, memory and public form" : "Araştırma, hafıza ve kamusal biçim"}
          </h2>
          <p className="mt-5 text-sm leading-7 text-[#a7a39b]">
            {locale === "en"
              ? "The work is shaped by cultural memory, visual culture, philosophical and historical research, narrative development and multidisciplinary making."
              : "İşler; kültürel hafıza, görsel kültür, felsefi ve tarihsel araştırma, anlatı geliştirme ve disiplinlerarası üretimle şekillenir."}
          </p>
          <Link
            href={locale === "en" ? "/en/studio/selected-history" : "/tr/studyo/secili-gecmis"}
            className="mt-6 inline-block border-b border-[#d7ff2f] pb-1 text-sm text-[#e9e5dc]"
          >
            {locale === "en" ? "Selected history" : "Seçili geçmiş"}
          </Link>
        </aside>
      </section>
    </SiteShell>
  );
}

export function JournalPage({ locale, alternateHref }: { locale: Locale; alternateHref?: string }) {
  return (
    <SiteShell locale={locale} active="journal" alternateHref={alternateHref ?? routePaths[locale === "en" ? "tr" : "en"].journal}>
      <PageHeader locale={locale} eyebrow={locale === "en" ? "Selected history" : "Seçili geçmiş"} title={locale === "en" ? "Selected Exhibitions, Talks and Institutional Engagements" : "Seçili Sergiler, Konuşmalar ve Kurumsal İşbirlikleri"} body={journalIntro[locale]} />
      <section className="page-wrap grid gap-10 pb-20 lg:grid-cols-[0.78fr_1.22fr]"><aside className="journal-note border fine-rule p-7"><p className="text-xs uppercase tracking-[0.24em] text-[#d7ff2f]">{locale === "en" ? "Selective institutional record" : "Seçici kurumsal kayıt"}</p><h2 className="mt-4 font-romie text-5xl leading-none text-[#f4f1ea]">{locale === "en" ? "Not a complete chronology." : "Eksiksiz bir kronoloji değil."}</h2><p className="mt-5 text-sm leading-7 text-[#a7a39b]">{locale === "en" ? "This page keeps the public archive intentionally concise: exhibitions, talks, workshops and institutional collaborations with a meaningful creative, production or educational role." : "Bu sayfa kamusal arşivi bilinçli olarak seçici tutar: anlamlı bir yaratıcı, prodüksiyonel veya eğitsel rol içeren sergiler, konuşmalar, atölyeler ve kurumsal işbirlikleri."}</p></aside><ol className="grid gap-px border fine-rule">{chronology.map((entry) => (<li key={entry.year + entry.title.en} className="chronology-row grid gap-5 bg-[#111317] p-6 md:grid-cols-[8rem_1fr]"><div><p className="font-romie text-4xl leading-none text-[#d7ff2f]">{entry.year}</p><p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#a7a39b]">{entry.category[locale]}</p></div><div><div className="flex flex-wrap items-center gap-3"><h2 className="font-romie text-4xl leading-none text-[#f4f1ea]">{entry.title[locale]}</h2>{entry.status ? (<span className="bg-[#4b00ff] px-3 py-1 text-xs uppercase tracking-[0.16em] text-white">{entry.status[locale]}</span>) : null}</div><p className="mt-4 text-sm leading-7 text-[#a7a39b]">{entry.body[locale]}</p></div></li>))}</ol></section>
      <section className="page-wrap pb-20"><div className="border-t fine-rule pt-10"><p className="text-xs uppercase tracking-[0.24em] text-[#d7ff2f]">{locale === "en" ? "Academic and Educational Engagements" : "Akademik ve Eğitsel Katkılar"}</p><p className="mt-5 max-w-3xl text-sm leading-7 text-[#a7a39b]">{academicIntro[locale]}</p><ol className="mt-8 grid gap-px border fine-rule">{academicEngagements.map((entry) => (<li key={entry.year + entry.title.en} className="chronology-row grid gap-5 bg-[#111317] p-6 md:grid-cols-[8rem_1fr]"><div><p className="font-romie text-3xl leading-none text-[#d7ff2f]">{entry.year}</p><p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#a7a39b]">{entry.category[locale]}</p></div><div><h2 className="font-romie text-4xl leading-none text-[#f4f1ea]">{entry.title[locale]}</h2><p className="mt-4 text-sm leading-7 text-[#a7a39b]">{entry.body[locale]}</p></div></li>))}</ol></div></section>
      <section className="page-wrap pb-24"><div className="border-t fine-rule pt-10"><p className="text-xs uppercase tracking-[0.24em] text-[#d7ff2f]">{locale === "en" ? "Future publishing" : "Gelecek yayınlar"}</p><div className="mt-6 grid gap-6 md:grid-cols-2">{futureNotes.map((entry) => (<article key={entry.title.en} className="border fine-rule p-7"><p className="text-xs uppercase tracking-[0.2em] text-[#a7a39b]">{entry.category[locale]}</p><h2 className="mt-4 font-romie text-4xl text-[#f4f1ea]">{entry.title[locale]}</h2><p className="mt-4 text-sm leading-7 text-[#a7a39b]">{entry.body[locale]}</p></article>))}</div></div></section>
    </SiteShell>
  );
}

export function ContactPage({ locale }: { locale: Locale }) {
  const projectTypes = locale === "en" ? ["Institutional Advisory", "Original World", "Research Direction", "Archive or Memory Work", "Museum or Exhibition", "Cultural Experience", "Film or Documentary", "Asterion Presence", "Archive Wall", "Other"] : ["Kurumsal Danışmanlık", "Özgün Dünya", "Araştırma Yönü", "Arşiv veya Hafıza Çalışması", "Müze veya Sergi", "Kültürel Deneyim", "Film veya Belgesel", "Asterion Presence", "Archive Wall", "Diğer"];
  return (
    <SiteShell locale={locale} active="contact" alternateHref={routePaths[locale === "en" ? "tr" : "en"].contact}>
      <PageHeader locale={locale} eyebrow={locale === "en" ? "Contact" : "İletişim"} title={locale === "en" ? "Begin with what needs to take form." : "Bir fikirle başlayalım."} body={locale === "en" ? "For advisory, research directions, archives, cultural subjects, original worlds and public experiences, write with the first contours of the work." : "Üzerinde düşündüğünüz bir sergi, ziyaretçilere açmak istediğiniz bir arşiv ya da yeni bir proje için bize yazın. Konuyu ve aklınızdakileri birkaç cümleyle anlatmanız yeterli."} />
      <section className="page-wrap grid gap-10 pb-20 lg:grid-cols-[0.75fr_1.25fr]"><div className="text-sm leading-7 text-[#a7a39b]"><p><a href={"mailto:" + site.email} className="text-[#e9e5dc] transition-colors hover:text-[#d7ff2f]">{site.email}</a></p><p><a href="tel:+905323902000" className="transition-colors hover:text-[#e9e5dc]">{site.phone}</a></p><p>{site.location[locale]}</p></div><form className="grid gap-4" action={"mailto:" + site.email} method="post"><Input label={locale === "en" ? "Name" : "Adınız"} /><Input label={locale === "en" ? "Institution or Company" : "Kurumunuz"} /><Input label={locale === "en" ? "Email" : "E-posta"} type="email" /><label className="grid gap-2 text-sm text-[#a7a39b]">{locale === "en" ? "Work Type" : "Proje türü"}<select className="border fine-rule bg-[#111317] px-4 py-3 text-[#e9e5dc]">{projectTypes.map((type) => (<option key={type}>{type}</option>))}</select></label><Input label={locale === "en" ? "Stage" : "Aşama"} /><Input label={locale === "en" ? "Estimated Timeline" : "Öngörülen takvim"} /><Input label={locale === "en" ? "Estimated Budget Range" : "Öngörülen bütçe"} /><label className="grid gap-2 text-sm text-[#a7a39b]">{locale === "en" ? "Message" : "Mesaj"}<textarea className="min-h-40 border fine-rule bg-[#111317] px-4 py-3 text-[#e9e5dc]" /></label><Input label={locale === "en" ? "Reference Link" : "İlgili bağlantı"} /><button className="lime-cta justify-self-start px-5 py-3 text-sm" style={{ color: "#090a0c" }} type="submit">{locale === "en" ? "Begin a Conversation" : "E-posta taslağını aç"}</button></form></section>
    </SiteShell>
  );
}

export function PrivacyPage({ locale }: { locale: Locale }) {
  const items = locale === "en" ? [["Contact", "When you contact The Asterion, we use the information you provide only to respond to your enquiry and discuss the relevant work."], ["Project material", "Any project descriptions, references or attachments shared with us are treated as confidential unless a different agreement is made in writing."], ["Analytics", "The website may use standard hosting and analytics logs to understand basic site performance and usage. No public project claims are derived from this data."], ["Rights", "Project titles, artworks, images, trademarks and institutional names remain the property of their respective rights holders. Historical references and legacy production credits describe past project context only; they do not imply current endorsement, partnership or affiliation unless explicitly stated."]] : [["İletişim", "The Asterion ile iletişime geçtiğinizde paylaştığınız bilgiler yalnızca talebinize yanıt vermek ve ilgili işi görüşmek için kullanılır."], ["Proje materyalleri", "Bizimle paylaşılan proje açıklamaları, referanslar veya ekler, yazılı olarak farklı bir anlaşma yapılmadıkça gizli kabul edilir."], ["Analitik", "Web sitesi, temel performans ve kullanım bilgilerini anlamak için standart barındırma ve analitik kayıtlarından yararlanabilir. Bu verilerden kamusal proje iddiaları üretilmez."], ["Haklar", "Proje başlıkları, eserler, görseller, ticari markalar ve kurum adları ilgili hak sahiplerine aittir. Tarihsel referanslar ve geçmiş prodüksiyon kredileri yalnızca geçmiş proje bağlamını açıklar; açıkça belirtilmedikçe güncel onay, ortaklık veya bağlılık anlamına gelmez."]];
  return (
    <SiteShell locale={locale} active="privacy" alternateHref={routePaths[locale === "en" ? "tr" : "en"].privacy}>
      <PageHeader locale={locale} eyebrow={locale === "en" ? "Privacy" : "Gizlilik"} title={locale === "en" ? "A clear note on contact, project material and rights." : "İletişim, proje materyalleri ve haklar hakkında açık not."} body={locale === "en" ? "This page explains how The Asterion treats basic contact information and project material shared through the website." : "Bu sayfa, The Asterion'un web sitesi üzerinden paylaşılan temel iletişim bilgilerini ve proje materyallerini nasıl ele aldığını açıklar."} />
      <section className="page-wrap grid gap-px border fine-rule pb-20 md:grid-cols-2">{items.map(([title, body]) => (<article key={title} className="bg-[#111317] p-7"><h2 className="font-romie text-4xl text-[#f4f1ea]">{title}</h2><p className="mt-5 text-sm leading-7 text-[#a7a39b]">{body}</p></article>))}</section>
    </SiteShell>
  );
}

function PageHeader({ locale, eyebrow, title, body }: { locale: Locale; eyebrow: string; title: string; body: string }) {
  return (
    <section className="page-wrap py-16">
      <p className="text-xs uppercase tracking-[0.24em] text-[#d7ff2f]">{eyebrow}</p>
      <h1 className="mt-6 max-w-5xl text-balance font-romie text-[clamp(3.1rem,8vw,7.4rem)] leading-[0.92] text-[#f4f1ea]">{title}</h1>
      <p className="mt-8 max-w-3xl text-pretty text-lg leading-8 text-[#b9b5ad]">{body}</p>
      <p className="sr-only">{locale}</p>
    </section>
  );
}

function Input({ label, type = "text" }: { label: string; type?: string }) {
  return (
    <label className="grid gap-2 text-sm text-[#a7a39b]">
      {label}
      <input type={type} className="border fine-rule bg-[#111317] px-4 py-3 text-[#e9e5dc]" />
    </label>
  );
}

function externalProjectLabel(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}
