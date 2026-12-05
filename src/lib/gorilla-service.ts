import { BARAAT_VIDEOS, GORILLA_PHOTOS } from "./baraat-media";
import type { Service } from "./services";
import { SITE } from "./site";
import { GORILLA_WEDDING_VIDEO } from "./gorilla-wedding-video";

export const GORILLA_SERVICE: Service = {
  slug: "gorilla-mascot",
  icon: "party",
  name: "Dancing Gorilla Mascot",
  hindi: "शादी, बारात और पार्टी के लिए गोरिल्ला डांस बुकिंग — दिल्ली एनसीआर",
  h1: "Dancing Gorilla for Wedding Baraats in Delhi NCR",
  tagline: "Hire a live gorilla mascot for your wedding baraat, groom entry, sangeet or reception. Shiv Band takes bookings across Delhi NCR for weddings, parties and other events.",
  metaTitle: "Gorilla for Wedding in Delhi NCR – Booking & Price",
  metaDescription: "Book a dancing gorilla for your wedding in Delhi NCR. Watch a real Shiv Band baraat, see what affects the price, and check availability for your venue and date.",
  keywords: [
    "gorilla for wedding",
    "gorilla for wedding Delhi",
    "gorilla dance booking Delhi",
    "dancing gorilla hire Delhi NCR",
    "gorilla baraat dance",
    "gorilla mascot for party",
    "gorilla booking for birthday party",
    "gorilla mascot for college fest",
    "shaadi mein gorilla dance",
    "बारात के लिए गोरिल्ला डांस",
  ],
  intro: [
    "Shiv Band & Light House hires out a live wedding gorilla performer from Krishna Nagar, East Delhi. The performer arrives in a full gorilla costume and can dance with the baraat, make a surprise entrance at the venue or join guests for photos.",
    "For a baraat, tell us where you want the gorilla to join and whether the dance should start with the dhol, brass band or DJ. For a party, campus fest or brand event, choose a moment in your run of show, such as the stage opening, dance-floor entry or guest welcome.",
  ],
  includes: [
    "Gorilla performer in a full mascot costume",
    "A planned dance, entrance or roaming appearance suited to the event",
    "Guest interaction and photo moments as agreed when booking",
    "Timing and music cues coordinated with your event team, dhol players or DJ",
  ],
  occasions: [],
  eventUses: {
    heading: "Ways to book a dancing gorilla",
    items: [
      { title: "Baraat dance & groom entry", description: "Pick where the gorilla joins your baraat, such as the first dhol stop or the venue gate. Send the route and agree on a band, dhol or DJ cue so the performer enters when the groom and guests are ready." },
      { title: "Sangeet & reception surprise", description: "Plan a short dance to a favourite song, open the dance floor after the couple’s entry or set aside time for guest photos. Share the timing with your DJ and venue coordinator." },
      { title: "Processions & community events", description: "Plan a roaming appearance for a parade, carnival, mela or community celebration. Share the route, meeting point and the area available to move with the crowd." },
      { title: "Birthdays & private parties", description: "Use a favourite song for the entrance, plan a birthday surprise or set aside time for group photos. For a children’s party, tell us how you want the mascot to interact with guests." },
      { title: "College fests & campus events", description: "Plan a stage opener or crowd interaction for a cultural fest, freshers’ party, farewell or annual day. Share the stage layout and put us in touch with the event or sound coordinator." },
      { title: "Corporate events & promotions", description: "Plan a guest welcome, photo opportunity or dance slot for a company party, brand activation, mall event or showroom opening." },
    ],
  },
  serviceAreas: [
    { name: "Krishna Nagar, East Delhi", href: "/locations/krishna-nagar" },
    { name: "South Delhi", href: "/locations/south-delhi" },
    { name: "North Delhi", href: "/locations/north-delhi-gt-karnal-road" },
    { name: "West Delhi", href: "/locations/west-delhi" },
    { name: "Central Delhi", href: "/locations/central-delhi" },
    { name: "Noida & Greater Noida", href: "/locations/noida" },
    { name: "Gurugram (Gurgaon)", href: "/locations/gurugram" },
    { name: "Ghaziabad", href: "/locations/ghaziabad" },
    { name: "Faridabad", href: "/locations/faridabad" },
  ],
  quoteDescription: "Your quote depends on the venue, performance duration and any add-ons you choose. Send your date, venue, event type and preferred timing for an exact quote.",
  relatedServices: ["dhol-wale", "dj-on-wheels", "wedding-band"],
  relatedHeading: "Pair the gorilla with live music",
  images: GORILLA_PHOTOS,
  photoGallery: {
    heading: "Gorilla mascot photos",
    caption: "AI-restored stills from Shiv Band’s wedding procession at Golden Moments.",
    heroCaption: "AI-restored still from Shiv Band’s baraat footage.",
  },
  videos: [
    BARAAT_VIDEOS.gorillaDanceWithWeddingDrum,
    BARAAT_VIDEOS.gorillaWeddingEntryGoldenMoments,
    BARAAT_VIDEOS.gorillaBaraatDanceWithBrassBand,
  ],
  videoHeading: "Watch the gorilla at a real baraat",
  watchPage: { href: GORILLA_WEDDING_VIDEO.path, label: "Watch a real wedding gorilla dance" },
  updated: "2026-12-05",
  faqs: [
    {
      q: "How do I book a gorilla for a wedding in Delhi NCR?",
      a: `Call or WhatsApp Shiv Band at ${SITE.phones[0].display} with your wedding date, venue or map pin, and preferred time. Tell us whether you want a baraat dance, groom entry or reception surprise. We’ll confirm availability and quote for that plan.`,
    },
    {
      q: "How much does a gorilla for a wedding cost in Delhi NCR?",
      a: `Shiv Band quotes for your venue, performance duration and any extras such as dhol or a DJ trolley. Send the event date, venue and preferred time on WhatsApp at ${SITE.phones[0].display} for your quote and to check availability.`,
    },
    {
      q: "Can the gorilla join a moving baraat or other procession?",
      a: "Yes. Share the route, start point, expected crowd and where you want the gorilla to enter. We can plan the appearance for part of the route or at a fixed point, such as the venue entrance, depending on the space and timings.",
    },
    {
      q: "Can I hire the gorilla mascot on its own or with dhol or a DJ?",
      a: "You can enquire for the gorilla performer on its own, book it with Shiv Band’s dhol players, brass band or DJ on wheels, or ask us to coordinate the cue with your existing DJ.",
    },
    {
      q: "Is the gorilla booking a costume rental or a live performance?",
      a: "This booking is for a live performer who arrives in the gorilla costume and can dance, make an entrance or interact with guests according to the plan you agree with Shiv Band.",
    },
    {
      q: "Can I book a gorilla performer for a college fest or private party?",
      a: "Yes. Share your event’s timing, venue, the audience and whether you want a stage entrance, a roaming performance, a dance or guest photos. The same booking process applies to birthdays, college festivals, private parties and company events.",
    },
    {
      q: "Do you cover Noida, Gurugram and other areas outside Delhi?",
      a: "Yes. We take bookings across Delhi NCR, including Noida, Greater Noida, Gurugram (Gurgaon), Ghaziabad and Faridabad. Send your venue name or map pin so we can confirm travel and availability.",
    },
    {
      q: "What should I send to check availability?",
      a: "Send the event date, venue or map pin, event type, approximate start time and how long you want the performer. If it is a baraat or procession, include the start and end points and whether dhol or a DJ is already booked.",
    },
  ],
  hindiFaqs: [
    {
      q: "शादी या बारात के लिए गोरिल्ला डांस कैसे बुक करें?",
      a: `शिव बैंड को ${SITE.phones[0].display} पर कॉल या व्हाट्सएप करें। शादी की तारीख, जगह, बारात शुरू होने का समय और गोरिल्ला की एंट्री कहाँ चाहिए, यह बताएं।`,
      lang: "hi",
    },
    {
      q: "Gorilla dance booking ka rate kya hai?",
      a: "Rate venue, performance ke time aur dhol ya DJ jaise add-ons par depend karta hai. Apni date aur location WhatsApp karein, hum availability aur quote confirm karenge.",
      lang: "hi-Latn",
    },
    {
      q: "क्या बर्थडे पार्टी, कॉलेज फेस्ट या कंपनी इवेंट के लिए भी बुकिंग कर सकते हैं?",
      a: "हाँ। बर्थडे, कॉलेज फेस्ट, फ्रेशर्स पार्टी, फेयरवेल और कंपनी इवेंट के लिए एंट्री, डांस या मेहमानों के साथ फोटो का समय तय कर सकते हैं।",
      lang: "hi",
    },
  ],
};
