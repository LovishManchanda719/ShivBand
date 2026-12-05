import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { PageShell } from "@/components/site/PageShell";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import SectionHeading from "@/components/site/SectionHeading";
import ServiceCard from "@/components/site/ServiceCard";
import ServiceIcon from "@/components/site/ServiceIcon";
import BookingForm from "@/components/site/BookingForm";
import Faq from "@/components/site/Faq";
import JsonLd from "@/components/site/JsonLd";
import { SERVICES, getService } from "@/lib/services";
import { GUIDES } from "@/lib/guides";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { SITE, telLink, whatsappLink } from "@/lib/site";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  const path = `/services/${s.slug}`;
  const image = s.images[0] && { url: s.images[0].src, alt: s.images[0].alt };
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    keywords: s.keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: SITE.shortName,
      title: `${s.metaTitle} | ${SITE.name}`,
      description: s.metaDescription,
      url: path,
      ...(image ? { images: [image] } : {}),
    },
    ...(image ? {
      twitter: {
        card: "summary_large_image",
        title: s.metaTitle,
        description: s.metaDescription,
        images: [image],
      },
    } : {}),
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const base = getService(slug);
  if (!base) notFound();
  const s = base;

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: s.name, path: `/services/${s.slug}` },
  ];
  const related = s.relatedServices
    ? SERVICES.filter((service) => s.relatedServices?.includes(service.slug))
    : SERVICES.filter((service) => service.slug !== s.slug).slice(0, 3);
  const relevantGuides = GUIDES.filter((g) => g.related.includes(s.slug));
  const [lead, ...more] = s.images;

  return (
    <PageShell>
      <JsonLd
        data={[
          serviceSchema(s),
          breadcrumbSchema(crumbs),
          faqSchema([...s.faqs, ...(s.hindiFaqs || [])]),
        ]}
      />

      {/* Header: text left, arch photo right */}
      <section className="container pb-16 pt-10 sm:pt-14">
        <Breadcrumbs items={crumbs} />
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5 flex items-center gap-3">
              <ServiceIcon name={s.icon} className="h-4 w-4 text-gold" />
              {SITE.name}
            </p>
            <h1 className="font-display text-[38px] leading-[1.06] tracking-[-0.015em] text-ink sm:text-[52px] lg:text-[60px]">
              {s.h1}
            </h1>
            <p lang="hi" className="mt-4 font-hindi text-[18px] text-maroon sm:text-[20px]">
              {s.hindi}
            </p>
            <p className="service-description mt-6 max-w-xl text-[17px] leading-relaxed text-stone">{s.tagline}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#book" className="btn-primary">
                Check availability
              </a>
              <a href={telLink()} className="btn-outline">
                <Phone className="h-4 w-4" strokeWidth={1.5} /> {SITE.phones[0].display}
              </a>
            </div>
            {s.watchPage && (
              <Link href={s.watchPage.href} className="link-underline mt-5 text-maroon">
                {s.watchPage.label} <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            )}
          </div>
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-t-[999px] rounded-b-3xl bg-sand ring-1 ring-gold/50 ring-offset-4 ring-offset-ivory">
              {lead ? (
                <Image src={lead.src} alt={lead.alt} fill priority sizes="(min-width: 1024px) 36vw, 90vw" style={lead.focus ? { objectPosition: lead.focus } : undefined} className="photo-grade object-cover" />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-maroon">
                  <ServiceIcon name={s.icon} className="h-24 w-24 text-gold-light" strokeWidth={0.9} />
                </div>
              )}
            </div>
            {lead && s.photoGallery?.heroCaption && (
              <p className="mt-3 text-center text-[12px] text-stone">{s.photoGallery.heroCaption}</p>
            )}
            {s.illustrativeImages && lead && (
              <p className="mt-3 text-center text-[12px] text-stone">Illustrative image</p>
            )}
          </div>
        </div>
      </section>

      {/* About + includes */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[30px] leading-tight text-ink sm:text-[38px]">About this service</h2>
            <div className="mt-6 space-y-5 text-[16px] leading-[1.8] text-stone">
              {s.intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            {s.occasions.length > 0 && (
              <>
                <h3 className="eyebrow mt-10">Perfect for</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.occasions.map((o) => (
                    <li key={o} className="rounded-full border border-line px-4 py-1.5 text-[14px] text-ink">
                      {o}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="rounded-3xl border border-line bg-ivory p-8">
              <h2 className="font-display text-2xl text-ink">What&apos;s included</h2>
              <ul className="mt-6 space-y-4">
                {s.includes.map((it) => (
                  <li key={it} className="flex gap-3 text-[15px] leading-relaxed text-ink/85">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-gold" strokeWidth={2} />
                    {it}
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-t border-line pt-6 text-[14px] text-stone">
                {s.quoteDescription ?? "Prices depend on troop size, setup and distance. Call or WhatsApp for an exact custom quote."}
              </p>
              <a
                href={whatsappLink(`Hello Shiv Band, I would like a quote for ${s.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline mt-5 w-full bg-white"
              >
                <WhatsAppIcon className="h-4 w-4" /> Get a quote on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {s.eventUses && (
        <section className="container pt-16 sm:pt-20" aria-labelledby="event-uses">
          <h2 id="event-uses" className="font-display text-[30px] leading-tight text-ink sm:text-[38px]">
            {s.eventUses.heading}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.eventUses.items.map(({ title, description }) => (
              <article key={title} className="rounded-2xl border border-line bg-white p-6">
                <h3 className="font-display text-xl text-ink">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-stone">{description}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {more.length > 0 && (
        <section className="container py-20" aria-label={`${s.name} photos`}>
          {s.photoGallery && (
            <div className="mb-8">
              <h2 className="font-display text-[30px] leading-tight text-ink sm:text-[38px]">{s.photoGallery.heading}</h2>
              <p className="mt-3 text-[15px] text-stone">{s.photoGallery.caption}</p>
            </div>
          )}
          <div className={`grid gap-4 ${more.length > 1 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
            {more.map((im) => (
              <div key={im.src} className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
                <Image src={im.src} alt={im.alt} fill sizes="(min-width: 640px) 33vw, 90vw" className="photo-grade object-cover" style={im.focus ? { objectPosition: im.focus } : undefined} />
              </div>
            ))}
          </div>
          {s.illustrativeImages && (
            <p className="mt-4 text-[12px] text-stone">Illustrative images. Ask us for photos and videos from recent events.</p>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link href="/gallery/photos" className="link-underline">
              More photos <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
            <Link href="/gallery/videos" className="link-underline text-maroon hover:text-ink">
              Watch baraat videos <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
        </section>
      )}

      {s.videos && s.videos.length > 0 && (
        <section className="container pb-20" aria-label={`${s.name} videos`}>
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              {!s.videoHeading && (
                <p className="eyebrow text-gold mb-2 flex items-center gap-2">
                  <span lang="hi" className="font-hindi text-maroon font-semibold">असली बारात वीडियो</span>
                  <span>·</span>
                  <span>Live Baraat Proof</span>
                </p>
              )}
              <h2 className="font-display text-[30px] leading-tight text-ink sm:text-[38px]">
                {s.videoHeading ?? `Watch ${s.name} live in action`}
              </h2>
            </div>
            <a
              href={SITE.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-[14px] text-maroon hover:text-ink"
            >
              Watch more on YouTube &rarr;
            </a>
          </div>
          <div className={`grid gap-6 ${s.videos.length > 2 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"}`}>
            {s.videos.map((v) => (
              <figure key={v.youtubeId || v.src} className="flex flex-col">
                <div className={`relative w-full overflow-hidden rounded-2xl bg-ink shadow-sm ${v.portrait ? "aspect-[4/5] max-h-[460px]" : "aspect-video"}`}>
                  {v.youtubeId ? (
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?rel=0`}
                      title={`${v.title} — Shiv Band Delhi`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                      className="h-full w-full border-0"
                    />
                  ) : (
                    <video
                      src={v.src}
                      poster={v.poster}
                      controls
                      muted
                      playsInline
                      loop
                      preload="none"
                      aria-label={v.title}
                      className={`h-full w-full ${v.portrait ? "object-contain" : "object-cover"}`}
                    />
                  )}
                </div>
                <figcaption className="mt-3">
                  <h3 className="font-display text-[17px] text-ink">{v.title}</h3>
                  {v.description && (
                    <p className="mt-1 text-[13px] leading-relaxed text-stone line-clamp-2">{v.description}</p>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {s.serviceAreas && (
        <section className="container pb-16" aria-labelledby="service-coverage">
          <div className="rounded-3xl border border-line bg-white p-6 sm:p-10">
            <h2 id="service-coverage" className="font-display text-[30px] leading-tight text-ink sm:text-[38px]">
              {s.name} hire across Delhi NCR
            </h2>
            <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-stone">
              Our team is based on Parwana Road in Krishna Nagar, East Delhi. Send your venue or map pin to confirm travel and availability for your date.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              {s.serviceAreas.map(({ name, href }) => (
                <li key={href}><Link href={href} className="link-underline text-maroon">{name}</Link></li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className={`container ${more.length > 0 ? "pb-16" : "py-16"}`}>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title={`${s.name}: common questions`} />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faq items={s.faqs} />
          </div>
        </div>
      </section>

      {/* Hindi & Hinglish Search FAQs */}
      {s.hindiFaqs && s.hindiFaqs.length > 0 && (
        <section className="container pb-20">
          <div className="rounded-3xl border border-gold/40 bg-sand/30 p-8 sm:p-12 shadow-sm">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="eyebrow text-gold mb-2 flex items-center gap-2">
                  <span className="font-hindi text-maroon font-semibold">अक्सर पूछे जाने वाले सवाल</span>
                  <span>·</span>
                  <span>Hinglish FAQs</span>
                </p>
                <h2 className="font-display text-[26px] leading-tight text-ink sm:text-[32px]">
                  {s.name} — ज़रूरी सवाल और जवाब
                </h2>
                <p lang="hi" className="mt-3 font-hindi text-[15px] leading-relaxed text-stone">
                  दिल्ली एनसीआर में शादी, बारात और बुकिंग से जुड़े सबसे आम सवाल। सीधा रेट और बुकिंग जानकारी के लिए कॉल या व्हाट्सएप करें।
                </p>
                <div className="mt-6">
                  <a
                    href={whatsappLink(`Namaste Shiv Band, mujhe ${s.name} ke rate aur booking ke baare me jankari chahiye.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[14px] font-medium text-maroon hover:text-ink transition-colors"
                  >
                    <WhatsAppIcon className="h-4 w-4" /> व्हाट्सएप पर तुरंत रेट पूछें &rarr;
                  </a>
                </div>
              </div>
              <div className="lg:col-span-7">
                <Faq items={s.hindiFaqs} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Helpful Planning Guides */}
      {relevantGuides.length > 0 && (
        <section className="container pb-16">
          <div className="rounded-3xl border border-line bg-sand/40 p-6 sm:p-8">
            <p className="eyebrow mb-2">Baraat Planning Advice</p>
            <h3 className="font-display text-2xl text-ink">Helpful Guides for {s.name}</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {relevantGuides.map((g) => (
                <Link
                  key={g.slug}
                  href={`/guides/${g.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-line bg-white p-5 transition-colors hover:border-gold"
                >
                  <div>
                    <p className="font-display text-lg text-ink group-hover:text-maroon">{g.title}</p>
                    <p className="mt-2 text-[14px] leading-relaxed text-stone">{g.description}</p>
                  </div>
                  <span className="link-underline mt-4 text-[13px] font-medium text-gold">Read guide &rarr;</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Booking */}
      <section id="book" className="scroll-mt-20 bg-sand/60 py-20 sm:py-24">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Book"
              title={`Book ${s.name} for your date`}
              intro="Send your date and venue. We will call you back to confirm — no account needed."
            />
          </div>
          <div className="rounded-3xl border border-line bg-white p-6 sm:p-10 lg:col-span-7">
            <BookingForm defaultService={s.name} />
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="container py-20 sm:py-24">
        <SectionHeading eyebrow={s.relatedHeading ? undefined : "Add to your baraat"} title={s.relatedHeading ?? "Other services"} className="mb-14" />
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-8 sm:gap-y-16 lg:grid-cols-3">
          {related.map((r) => (
            <ServiceCard key={r.slug} service={r} index={SERVICES.indexOf(r)} />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
