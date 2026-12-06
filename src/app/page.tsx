import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import Hero from "@/components/site/Hero";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/site/SectionHeading";
import ServiceCard from "@/components/site/ServiceCard";
import ServiceIcon from "@/components/site/ServiceIcon";
import ReviewsList from "@/components/site/ReviewsList";
import BookingForm from "@/components/site/BookingForm";
import Faq from "@/components/site/Faq";
import JsonLd from "@/components/site/JsonLd";
import { SERVICES } from "@/lib/services";
import { GORILLA_SERVICE } from "@/lib/gorilla-service";
import { GORILLA_PHOTOS } from "@/lib/baraat-media";
import { GORILLA_WEDDING_VIDEO } from "@/lib/gorilla-wedding-video";
import { AREAS_SERVED, SITE, telLink, whatsappLink, yearsServing } from "@/lib/site";
import { HOME_FAQS, faqSchema } from "@/lib/schema";


const STEPS = [
  { title: "Call or WhatsApp", text: "Tell us your date, venue and which services you are thinking of." },
  { title: "We plan it with you", text: "Route, band size, ghodi or baggi, lights — confirmed directly with the owner." },
  { title: "We arrive on time", text: "One team, in uniform, ready before the baraat leaves." },
];

// Shown at their natural shape (no cropping). Width/height are the real file sizes.
const GALLERY = [
  { src: "/images/vintage-car/red-vintage-car-groom.jpg", w: 1200, h: 896, alt: "Groom celebrating in a luxury red vintage car with celebratory fireworks at a Delhi baraat" },
  { src: "/images/royal-wedding-ghodi-shringar.jpg", w: 896, h: 1200, alt: "Shiv Band decorated white royal wedding ghodi in peacock gold shringar at palace archway" },
  { src: "/images/shehnai/shehnai-band-baraat.jpg", w: 1536, h: 1024, alt: "Shiv Band royal shehnai players in red and gold embroidered sherwanis with ceremonial safas" },
  { src: "/images/royal-flower-baggi-chariot.jpg", w: 896, h: 1200, alt: "Royal flower-decorated wedding baggi chariot by Shiv Band at illuminated palace" },
  { src: "/images/groom-ghodi-chhatri-lights.jpg", w: 1254, h: 1254, alt: "Groom on a decorated ghodi with illuminated crystal chhatri lanterns in a Delhi baraat" },
  { src: "/images/shiv-band-ceremonial-trumpet-player.jpg", w: 768, h: 1376, alt: "Shiv Band trumpet musician in royal red ceremonial uniform at wedding palace" },
];

// Three highlighted services on the home page; the rest are listed as links.
const FEATURED = ["wedding-band", "ghodi-for-wedding", "baraat-package"];

export default async function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(HOME_FAQS)} />
      <Hero />

      <main>
        {/* Intro */}
        <section id="about" className="container scroll-mt-24 py-20 sm:py-28">
          <div className="grid gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-6">
              <SectionHeading
                eyebrow="Heritage Wedding Band in Delhi"
                title={
                  <>
                    Baraat ki <em className="italic text-maroon">shaan</em>, Shiv Band from Krishna Nagar since {SITE.foundingYear}.
                  </>
                }
              />
            </div>
            <div className="md:col-span-5 md:col-start-8 md:pt-10">
              <p className="text-[17px] leading-relaxed text-stone">
                Shiv Band &amp; Light House is a family-run wedding band from New Govindpura, Krishna Nagar. For{" "}
                {yearsServing()} years we have led baraats across East Delhi and Delhi NCR with a live brass band,
                decorated ghodi, flower baggi, dhol wale and crystal chhatri lights — all from one house, booked
                directly with the owner.
              </p>
              <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-line pt-8 sm:grid-cols-4">
                <div>
                  <dt className="eyebrow">Since</dt>
                  <dd className="mt-2 font-display text-2xl text-ink sm:text-3xl">{SITE.foundingYear}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Owner</dt>
                  <dd className="mt-2 font-display text-lg leading-tight text-ink sm:text-xl">{SITE.owner}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Pricing Policy</dt>
                  <dd className="mt-2 font-display text-lg leading-tight text-maroon sm:text-xl">Zero-Surge</dd>
                </div>
                <div>
                  <dt className="eyebrow">Open Hours</dt>
                  <dd className="mt-2 font-display text-lg leading-tight text-ink sm:text-xl">Daily 10am–9pm</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="bg-white py-20 sm:py-28" aria-labelledby="services-title">
          <div className="container">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="What we bring"
                title={<span id="services-title">Wedding Baraat Services by Shiv Band</span>}
                intro="Book a single service or the complete baraat. Every service is our own — no outsourcing, no middlemen."
              />
              <Link href="/services" className="link-underline shrink-0">
                All services <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>
            <div className="-mx-5 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-8 sm:overflow-visible sm:px-0 sm:pb-0">
              {SERVICES.filter((s) => FEATURED.includes(s.slug)).map((s, i) => (
                <div key={s.slug} className="w-[72vw] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none">
                  <ServiceCard service={s} index={i} />
                </div>
              ))}
            </div>
            <section aria-labelledby="home-gorilla-title" className="mt-12 grid overflow-hidden rounded-3xl border border-line bg-ivory sm:grid-cols-[minmax(0,250px)_1fr]">
              <div className="relative aspect-video bg-sand sm:aspect-auto">
                <Image
                  src={GORILLA_PHOTOS[0].src}
                  alt={GORILLA_PHOTOS[0].alt}
                  fill
                  sizes="(min-width: 640px) 250px, 90vw"
                  className="object-cover object-[center_65%]"
                />
                <span className="absolute bottom-2 left-2 rounded bg-ink/85 px-2 py-1 text-[11px] text-ivory">AI-restored still</span>
              </div>
              <div className="p-6 sm:px-8 sm:py-7">
                <h3 id="home-gorilla-title" className="font-display text-[27px] leading-tight text-ink sm:text-[32px]">
                  Shiv Band’s dancing gorilla
                </h3>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-stone">
                  Book our live gorilla mascot for a baraat, groom entry or reception in Delhi NCR. See the performer dance beside the drum at our Golden Moments baraat.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link href={`/services/${GORILLA_SERVICE.slug}`} className="link-underline text-maroon">
                    Book a gorilla for your wedding <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                  <Link href={GORILLA_WEDDING_VIDEO.path} className="link-underline text-maroon">
                    Watch the baraat clip <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            </section>
            <div className="mt-14 border-t border-line pt-8">
              <p className="eyebrow mb-4">Also available</p>
              <ul className="flex flex-wrap gap-2">
                {SERVICES.filter((s) => s.slug !== GORILLA_SERVICE.slug && !FEATURED.includes(s.slug)).map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[14px] text-ink transition-colors hover:border-gold hover:bg-ivory"
                    >
                      <ServiceIcon name={s.icon} className="h-4 w-4 text-gold" />
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* How booking works */}
        <section className="relative overflow-hidden bg-maroon py-20 text-ivory sm:py-28">
          <div className="container">
            <SectionHeading
              tone="light"
              eyebrow="How booking works"
              title={
                <>
                  Three steps to book <em className="italic text-gold-light">Shiv Band</em>
                </>
              }
            />
            <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
              {STEPS.map((s, i) => (
                <li key={s.title} className="border-t border-ivory/20 pt-6">
                  <span className="font-display text-[56px] italic leading-none text-gold-light">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-2xl">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ivory/70">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-14 flex flex-col gap-3 sm:flex-row">
              <a href={telLink()} className="btn-light">
                <Phone className="h-4 w-4" strokeWidth={1.5} /> Call {SITE.phones[0].display}
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
              </a>
            </div>
          </div>
        </section>

        {/* Gallery preview */}
        <section className="container py-20 sm:py-28" aria-labelledby="gallery-title">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Live Baraat Gallery" title={<span id="gallery-title">Shiv Band at Real Delhi Baraats</span>} />
            <div className="flex flex-wrap items-center gap-5 sm:gap-6">
              <Link href="/gallery/photos" className="link-underline shrink-0">
                Photos <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link href="/gallery/videos" className="link-underline shrink-0 text-maroon hover:text-ink">
                Videos <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
          <div className="mt-12 columns-2 gap-3 md:columns-3 md:gap-4">
            {GALLERY.map((g, i) => (
              <div key={g.src} className={`mb-3 break-inside-avoid overflow-hidden rounded-2xl bg-sand md:mb-4 ${i >= 4 ? "hidden md:block" : ""}`}>
                <Image
                  src={g.src}
                  alt={g.alt}
                  width={g.w}
                  height={g.h}
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="photo-grade h-auto w-full"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Reviews */}
        <section className="bg-sand/60 py-20 sm:py-28" aria-labelledby="reviews-title">
          <div className="container">
            <SectionHeading
              eyebrow="Customer Reviews"
              title={<span id="reviews-title">Words from Families Who Chose Shiv Band</span>}
              className="mb-12"
            />
            <ReviewsList limit={3} />
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={SITE.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <ExternalLink className="h-4 w-4" strokeWidth={1.75} /> Review us on Google
              </a>
              <a href={SITE.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
                Read Google reviews
              </a>
            </div>
          </div>
        </section>

        {/* FAQ + areas */}
        <section className="container py-20 sm:py-28">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading eyebrow="Good to know" title="Frequently Asked Questions About Shiv Band" />
              <details className="group mt-12 lg:hidden">
                <summary className="eyebrow flex cursor-pointer list-none items-center justify-between border-y border-line py-4 [&::-webkit-details-marker]:hidden">
                  Areas we serve
                  <ChevronDown className="h-4 w-4 text-gold transition-transform group-open:rotate-180" strokeWidth={1.5} />
                </summary>
                <p className="pt-4 text-[15px] leading-loose text-stone">{AREAS_SERVED.join(" · ")}</p>
              </details>
              <div className="hidden lg:block">
                <h3 className="eyebrow mt-12">Areas we serve</h3>
                <p className="mt-4 text-[15px] leading-loose text-stone">
                  {AREAS_SERVED.map((a, i) => (
                    <span key={a}>
                      {a}
                      {i < AREAS_SERVED.length - 1 && <span className="mx-2 text-gold">·</span>}
                    </span>
                  ))}
                </p>
              </div>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <Faq items={HOME_FAQS} />
            </div>
          </div>
        </section>

        {/* Brand Verification & Entity Disambiguation */}
        <section className="container pb-16">
          <div className="rounded-3xl border border-gold/40 bg-sand/30 p-8 sm:p-12 shadow-sm">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="eyebrow text-maroon mb-2 flex items-center gap-2">
                  <span>Official Brand Verification</span>
                  <span>·</span>
                  <span className="font-hindi font-semibold">असली शिव बैंड पहचान</span>
                </p>
                <h2 className="font-display text-[26px] leading-tight text-ink sm:text-[32px]">
                  Shiv Band &amp; Light House — Delhi NCR Heritage Since 1996
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-stone">
                  Shiv Band &amp; Light House (Parwana Road, Krishna Nagar, East Delhi) is an independent, family-run brass band owned and managed directly by <strong>Manish Kumar</strong> since 1996. We are completely independent of Shiv Mohan Band (Karol Bagh) and third-party commission agents. When booking on <strong>shivband.in</strong> or calling <strong>98186 26259</strong>, you receive genuine Zero-Surge pricing, uniformed musicians, trained white ghodis, and direct owner supervision on your baraat.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
                <a href={telLink(0)} className="btn-primary w-full text-center sm:w-auto">
                  <Phone className="h-4 w-4" /> Call Manish Kumar
                </a>
                <a
                  href={whatsappLink("Namaste Shiv Band, I would like to verify booking availability for my wedding date.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline w-full text-center sm:w-auto"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Verify on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Booking */}
        <section id="book" className="scroll-mt-20 bg-white py-20 sm:py-28" aria-labelledby="book-title">
          <div className="container grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Book"
                title={<span id="book-title">Check your date</span>}
                intro="Send your date and we will confirm availability. Prefer talking? Call or WhatsApp the owner directly."
              />
              <ul className="mt-10 space-y-5 text-[15px]">
                <li className="flex gap-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                  <span>
                    <a href={telLink(0)} className="text-ink hover:text-maroon">
                      {SITE.phones[0].display}
                    </a>
                    <span className="mx-2 text-line">/</span>
                    <a href={telLink(1)} className="text-ink hover:text-maroon">
                      {SITE.phones[1].display}
                    </a>
                  </span>
                </li>
                <li className="flex gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                  <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-stone hover:text-ink">
                    {SITE.shortAddress}
                  </a>
                </li>
                <li className="flex gap-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                  <span className="text-stone">{SITE.hours.label}</span>
                </li>
              </ul>
            </div>
            <div className="rounded-3xl border border-line bg-ivory p-6 sm:p-10 lg:col-span-7">
              <BookingForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
