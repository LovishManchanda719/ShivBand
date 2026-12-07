// Service catalogue. Every page under /services/[slug] is generated from this file,
// including its metadata, FAQ and structured data. Copy is based on what the business offers.

import { BARAAT_PHOTOS, BARAAT_VIDEOS } from "./baraat-media";
import { GORILLA_SERVICE } from "./gorilla-service";
import { CHHAT_WALI_BAGGI } from "./chhat-wali-baggi-service";

export type ServiceIcon = "music" | "crown" | "flower" | "drum" | "lamp" | "package" | "bagpipe" | "shehnai" | "car" | "party";

export interface ServiceFaq {
  q: string;
  a: string;
  lang?: string;
}

export interface ServiceVideo {
  src?: string;
  poster: string;
  title: string;
  youtubeId?: string;
  description?: string;
  uploadDate?: string;
  portrait?: boolean;
}

export interface Service {
  slug: string;
  icon: ServiceIcon;
  name: string; // short name used on cards and nav
  hindi: string; // Hindi heading shown under the H1 (helps Hindi and Hinglish searches)
  h1: string; // page heading (keyword-focused, human-readable)
  tagline: string; // one line on cards
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  intro: string[]; // paragraphs
  includes: string[];
  occasions: string[];
  eventUses?: { heading: string; items: { title: string; description: string }[] };
  serviceAreas?: { name: string; href: string }[];
  quoteDescription?: string;
  relatedServices?: string[];
  relatedHeading?: string;
  updated?: string;
  images: { src: string; alt: string; focus?: string }[]; // focus = CSS object-position; may be empty until real photos are added
  photoGallery?: { heading: string; caption: string; heroCaption?: string };
  videos?: ServiceVideo[]; // short muted clips or YouTube reels from real events
  videoHeading?: string;
  watchPage?: { href: string; label: string };
  illustrativeImages?: boolean; // true when photos are illustrations, not from a real event
  faqs: ServiceFaq[];
  hindiFaqs?: ServiceFaq[];
}

export const SERVICES: Service[] = [
  {
    slug: "wedding-band",
    updated: "2026-12-07",
    icon: "music",
    name: "Wedding Band",
    relatedServices: ["dhol-wale", "dj-on-wheels", "gorilla-mascot"],
    hindi: "शादी के लिए बैंड बाजा — बारात बैंड, दिल्ली",
    h1: "Wedding Band & Baraat Band in Delhi",
    tagline: "Uniformed brass band for the baraat, from Krishna Nagar to all of Delhi NCR.",
    metaTitle: "Wedding Band & Baraat Band in Delhi",
    metaDescription:
      "Book Shiv Band & Light House — a live uniformed brass band for your baraat. Trumpet, clarinet and drums playing Bollywood and Punjabi hits. Krishna Nagar, East Delhi. Call 98186 26259.",
    keywords: [
      "best wedding band near me",
      "best baraat band near me",
      "wedding band in Delhi",
      "baraat band Delhi",
      "band baaja for wedding",
      "brass band for baraat",
      "Shiv Band",
      "band baja near me",
      "band baaja baraat",
      "band wala near me",
      "brass band Delhi",
      "baraat band East Delhi",
      "wedding band Krishna Nagar",
      "shaadi ke liye band",
      "shaadi ke liye band baja",
      "baraat band booking delhi",
      "delhi me wedding band ka rate",
      "band wale ka number",
      "11 piece band price in delhi",
      "21 piece wedding band",
      "31 piece brass band",
      "shadi band",
      "shadi band price",
      "band booking for marriage price",
      "baraat band rates",
      "pagdi wala",
      "शादी के लिए बैंड बाजा",
      "बारात बैंड दिल्ली",
    ],
    intro: [
      "A baraat is only as good as its band baja. Shiv Band & Light House has been leading baraats out of Krishna Nagar since 1996 with a live, uniformed brass band — trumpets, clarinets, side drums and the big bass — playing the songs your family actually wants to dance to.",
      "Bands are available in different sizes, from a compact group for a short procession to a full 21 to 51-piece royal band for a grand baraat. Every musician arrives in matching ceremonial uniform with safa, and the band leader coordinates with your family on timing, route and song list.",
    ],
    includes: [
      "Live brass band in matching ceremonial uniform and safa",
      "Trumpet, clarinet, side drums and bass drum",
      "Live brass band playing Bollywood baraat songs, Punjabi favourites and traditional wedding tunes",
      "Band sizes from small groups up to a 21 to 51-piece royal band",
      "Band leader who coordinates timing with your family",
      "Can be combined with ghodi, baggi, dhol and lights",
    ],
    occasions: [
      "Baraat procession",
      "Groom entry",
      "Jaimala",
      "Engagement and roka",
      "Nagar Kirtan, Shobha Yatra & Kalash Yatra",
      "Ganpati Visarjan, Durga Puja & Ram Barat",
      "Corporate events, school functions & showroom inaugurations",
    ],
    images: [
      { src: "/images/shiv-band-luxury-royal-brass-band.jpg", alt: "Shiv Band luxury royal brass band ensemble in ceremonial red and gold uniform" },
      { src: "/images/shiv-band-brass-band-procession.jpg", alt: "Shiv Band brass band playing in a night baraat procession in Delhi" },
      { src: "/images/shiv-band-ceremonial-trumpet-player.jpg", alt: "Shiv Band trumpet player in red ceremonial uniform" },
      { src: "/images/brass-band-chhatri-lights.jpg", alt: "Wedding band musicians walking with chhatri lights at night" },
      BARAAT_PHOTOS.brassBandAndChhatriLightsWeddingProcession,
    ],
    videos: [
      BARAAT_VIDEOS.shivBandBaraatWithDholLightsAndBaggi,
      {
        youtubeId: "BmgF2MWPkDw",
        poster: "https://i.ytimg.com/vi/BmgF2MWPkDw/hqdefault.jpg",
        title: "Live Brass Band Performance at Baraat",
        description: "Shiv Band performing live Bollywood and traditional baraati tunes on trumpets, clarinets, and side drums in red ceremonial uniform.",
        uploadDate: "2024-10-15T10:00:00+05:30",
      },
      {
        youtubeId: "tWBjD2F0jsY",
        poster: "https://i.ytimg.com/vi/tWBjD2F0jsY/hqdefault.jpg",
        title: "Uniformed Brass Band Artists in Ceremonial Dress",
        description: "Watch our synchronized brass band musicians playing energetic wedding tunes in matching traditional uniforms and ceremonial safa.",
        uploadDate: "2024-10-15T11:00:00+05:30",
      },
      {
        youtubeId: "0uyTTUHOa-8",
        poster: "https://i.ytimg.com/vi/0uyTTUHOa-8/hqdefault.jpg",
        title: "Classic Ceremonial Uniform & Procession",
        description: "Shiv Band musicians leading a joyful evening wedding baraat with festive fanfare across Delhi NCR.",
        uploadDate: "2024-10-15T12:00:00+05:30",
      },
    ],
    faqs: [
      {
        q: "How do I book the best wedding band near me in East Delhi?",
        a: "Call or WhatsApp Manish Kumar on 98186 26259, or send your date through the booking form on this site. Our shop is on Parwana Road, New Govindpura, Krishna Nagar, and we cover all of Delhi NCR.",
      },
      {
        q: "What size of baraat band can I book?",
        a: "We arrange bands of different sizes, from a small group for a short procession up to a full 21 to 51-piece royal band. Tell us the length of your route and the feel you want, and we will suggest a size.",
      },
      {
        q: "Can we choose the songs the band plays?",
        a: "Yes. Share your favourite Bollywood, Punjabi or family songs in advance and the band leader will plan the set around them.",
      },
      {
        q: "Till what time can the band play in Delhi?",
        a: "Under the Noise Pollution Rules, loudspeakers and sound systems are not allowed in public between 10 PM and 6 AM. Plan the baraat so it reaches the venue before 10 PM and we will time the band accordingly.",
      },
      {
        q: "How early should we book a wedding band?",
        a: "Popular wedding dates in the season fill quickly, so it is best to book as soon as your date is fixed. You can still call for last-minute dates and we will tell you honestly what is available.",
      },
    ],
    hindiFaqs: [
      {
        q: "Shaadi ke liye band kaise book karein aur advance kitna dena hota hai? (शादी के लिए बारात बैंड कैसे बुक करें?)",
        a: "Shiv Band book karna behad aasan hai. Aap seedhe Manish Kumar ji ko 98186 26259 par call ya WhatsApp karke apni shaadi ki date, venue aur area bata sakte hain. Sawa (wedding season) dates par bookings jaldi full hoti hain, isliye dates finalize hote hi chhota sa token advance dekar booking confirm kar sakte hain. Baaki payment event ke din hoti hai.",
      },
      {
        q: "Delhi me baraat band ka rate / kharcha kitna aata hai? (दिल्ली में शादी के बैंड का क्या रेट है?)",
        a: "Wedding band ka rate musicians ki sankhya (11, 21 ya 31 troop), uniform style aur procession ke distance par nirbhar karta hai. Shiv Band me basic brass band package ₹15,000 se shuru hota hai aur grand royal baraat packages (band, ghodi, baggi, lights aur dhol ke saath) ₹40,000 se ₹85,000+ tak uplabdh hain. Zero-surge guarantee ke sath exact package ke liye WhatsApp par direct quote le sakte hain.",
      },
      {
        q: "Kya band wale latest Bollywood aur Punjabi gaane bajate hain? (क्या बैंड वाले नए गाने बजाते हैं?)",
        a: "Haan, humare sabhi musicians well-trained aur ceremonial uniform me hote hain. 'Sauda Khara Khara', 'Mundian To Bach Ke', 'Kala Chashma', traditional baraati dhunein aur aapke parivaar ki pasandeeda playlist live trumpets aur clarinets par bajaye jaate hain. Aap advance me bhi apni pasandeeda song list share kar sakte hain.",
      },
    ],
  },
  {
    slug: "ghodi-for-wedding",
    icon: "crown",
    name: "Ghodi",
    hindi: "शादी के लिए घोड़ी — दूल्हे की सजी हुई सफ़ेद घोड़ी",
    h1: "Ghodi for Wedding — Decorated White Ghodi for the Groom",
    tagline: "Calm, well-trained white ghodi with full shringar for the groom's entry.",
    metaTitle: "Ghodi for Wedding & Ghudchadi in Delhi",
    metaDescription:
      "Book a decorated white ghodi for the groom from Shiv Band & Light House, Krishna Nagar, Delhi. Calm, healthy, well-trained mares with traditional shringar. Call 98186 26259.",
    keywords: [
      "ghodi for wedding",
      "ghodi wala near me",
      "best ghodi near me",
      "ghori for wedding Delhi",
      "white horse for groom",
      "wedding ghodi booking",
      "ghodi wala",
      "ghori wala near me",
      "ghudchadi ghodi",
      "ghodi booking Delhi",
      "white ghodi for groom",
      "dulhe ki ghodi kitne ki aati hai",
      "dulhe ki ghodi price in delhi",
      "ghudchadi ke liye ghodi booking",
      "ghodi wale ka number",
      "ghodi for wedding price",
      "safed ghodi",
      "ghodiwala",
      "ghodi baggi near me",
      "दूल्हे की सफेद घोड़ी",
      "शादी के लिए घोड़ी",
    ],
    intro: [
      "The groom's ride on the ghodi is the moment everyone lines up to watch. Our white ghodis are healthy, calm and used to music, lights and crowds, so the groom can enjoy the ride and the photographs come out right.",
      "Each ghodi is dressed in traditional shringar — embroidered saddle cloth, silver and gold work, plume and jewellery — and is led by an experienced handler who stays with the ghodi for the whole procession.",
    ],
    includes: [
      "Healthy, well-trained white ghodi",
      "Traditional shringar with embroidered saddle and jewellery",
      "Experienced handler throughout the procession",
      "Calm around band music, dhol and lights",
      "Available on its own or with band, baggi and lights",
    ],
    occasions: ["Groom's ghudchadi", "Baraat procession", "Sehrabandi", "Pre-wedding photo shoots"],
    images: [
      { src: "/images/royal-wedding-ghodi-shringar.jpg", alt: "Decorated white wedding ghodi with royal peacock shringar by Shiv Band" },
      { src: "/images/groom-ghodi-chhatri-lights.jpg", alt: "Groom riding a decorated ghodi under chhatri lights in a Delhi baraat" },
    ],
    faqs: [
      {
        q: "Can I book only a ghodi without the band?",
        a: "Yes. The ghodi can be booked on its own, or combined with the band, dhol, baggi and lights for a full baraat.",
      },
      {
        q: "Is the ghodi comfortable around loud music and crowds?",
        a: "Our ghodis are used to band music, dhol, lights and crowds, and an experienced handler leads the ghodi for the whole procession.",
      },
      {
        q: "Where do you provide wedding ghodi?",
        a: "We are based in Krishna Nagar, East Delhi, and bring the ghodi to venues across Delhi NCR, including Noida, Ghaziabad, Gurugram and Faridabad.",
      },
    ],
    hindiFaqs: [
      {
        q: "Dulhe ki ghodi kitne ki aati hai (Delhi me ghodi ka price kitna hai)? (दूल्हे की घोड़ी का किराया कितना होता है?)",
        a: "Delhi NCR me groom entry aur ghudchadi rasam ke liye decorated white ghodi ka rate aamtaur par ₹5,000 se ₹12,000 ke beech hota hai. Isme sundar traditional shringar (zari work jhool, kalgi, moti mala), safed chhatri aur anubhavi handler (saees) shamil hote hain. Venue distance aur timing ke hisaab se exact rate ke liye 98186 26259 par WhatsApp karein.",
      },
      {
        q: "Kya ghodi band baaja aur dhol ke shor se darti toh nahi? (क्या घोड़ी तेज आवाज और ढोल से डरती है?)",
        a: "Bilkul nahi. Shiv Band ki sabhi ghodiyan shaadi ke maahol, tez dhol beats, brass instruments aur bheed ke beech chalne ke liye vishesh roop se trained hoti hain. Saath hi, humara anubhavi saees hamesha lagam pakad kar ghodi ke sath rehta hai taaki dulha poori tarah safe aur comfortable rahe.",
      },
      {
        q: "Ghudchadi ke liye ghodi kitne samay pehle pahunchti hai? (घुड़चढ़ी के लिए घोड़ी कितने समय पहले पहुंचेगी?)",
        a: "Ghodi aapke bataye gaye address par rasam ke tay samay se 30 se 45 minute pehle poore shringar ke sath ready ho jaati hai, taaki rasam, pooja aur photo sessions me koi jaldbazi na ho.",
      },
    ],
  },
  {
    slug: "flower-baggi-rath",
    updated: "2026-12-07",
    icon: "flower",
    name: "Baggi & Rath",
    relatedServices: ["wedding-band", "wedding-lights", "chhat-wali-baggi"],
    hindi: "शादी के लिए फूलों वाली बग्गी और रथ",
    h1: "Flower Baggi & Rath for Wedding in Delhi",
    tagline: "Flower-decorated baggi and royal rath for the groom or bride's entry.",
    metaTitle: "Wedding Baggi, Flower Baggi & Rath in Delhi",
    metaDescription:
      "Book a flower-decorated wedding baggi or royal rath from Shiv Band & Light House, Krishna Nagar, Delhi. Horse-drawn carriages for the groom or bride's entry. Call 98186 26259.",
    keywords: [
      "baggi for wedding",
      "best baggi near me",
      "flower baggi near me",
      "wedding rath Delhi",
      "baggi for marriage",
      "horse carriage for wedding",
          "baggi on rent",
      "buggy for wedding",
      "wedding buggy Delhi",
      "baggi wala near me",
      "rath for wedding",
      "phool wali baggi",
      "phoolon wali baggi",
      "flower baggi price",
      "bahubali rath",
      "ghodi baggi near me",
    ],
    intro: [
      "For families who want something grander than the ghodi, the baggi (wedding buggy) is the showpiece of the baraat. We decorate our horse-drawn baggis with fresh flowers and lights, and also provide larger rath-style chariots for a royal entry.",
      "Our themed wedding chariots include flower baggis and raths decorated to match your wedding colours. Share your theme when booking a baraat, bridal entry or vidaai so we can plan the floral decoration.",
    ],
    includes: [
      "Horse-drawn baggi decorated with flowers and lights",
      "Royal rath-style chariots for a grand entry",
      "Trained horses and experienced driver",
      "Decoration planned around your colour theme",
      "Works for groom's baraat, bride's entry or vidaai",
    ],
    occasions: [
      "Groom's baraat",
      "Bride's entry",
      "Vidaai",
      "Shobha Yatra, Nagar Kirtan & religious jhankis",
      "Dussehra, Ram Barat & temple processions",
    ],
    images: [
      { src: "/images/royal-flower-baggi-chariot.jpg", alt: "Royal flower-decorated wedding baggi chariot by Shiv Band & Light House, Delhi" },
      BARAAT_PHOTOS.illuminatedFlowerBaggiAtNight,
      BARAAT_PHOTOS.decoratedBaggiHorsesAndCanopy,
    ],
    videos: [BARAAT_VIDEOS.illuminatedFlowerBaggiCarriageNightBaraat, BARAAT_VIDEOS.twoHorseFlowerBaggiSideView],
    faqs: [
      {
        q: "What is the difference between a baggi and a rath?",
        a: "A baggi is a classic horse-drawn carriage, decorated with flowers and lights. A rath is a larger chariot-style carriage for a more dramatic, royal entry. We can show you both before you decide.",
      },
      {
        q: "Can the baggi decoration match our wedding colours?",
        a: "Yes. Share your colour theme when you book and we will plan the flowers around it.",
      },
      {
        q: "Can the bride use the baggi for her entry?",
        a: "Absolutely. Many families book the baggi for the bride's entry or for the couple's vidaai.",
      },
    ],
  },
  {
    slug: "dhol-wale",
    icon: "drum",
    name: "Dhol Wale",
    hindi: "शादी के लिए ढोल वाले — पंजाबी ढोल, दिल्ली",
    h1: "Dhol Wale for Wedding — Punjabi Dhol in Delhi",
    tagline: "Punjabi dhol players for the baraat, mehndi, sangeet and every entry.",
    metaTitle: "Punjabi Dhol Wale for Wedding in Delhi",
    metaDescription:
      "Book Punjabi dhol wale for your baraat, mehndi or sangeet from Shiv Band & Light House, Krishna Nagar, Delhi. Dhol players in traditional dress. Call 98186 26259.",
    keywords: [
      "best dhol wale near me",
      "dhol wale near me",
      "dhol for wedding Delhi",
      "punjabi dhol players",
      "dhol for baraat",
      "dhol tasha Delhi",
      "dhol wala near me",
      "dhol for mehndi",
      "dhol for sangeet",
      "punjabi dhol Delhi",
      "dhol wale ka number",
      "sangeet ke liye dhol wale",
      "shaadi me dhol wale price",
      "dhol wale contact number delhi",
      "punjabi dhol toli",
      "nashik dhol",
      "ढोल वाले का नंबर",
      "शादी के लिए ढोल",
    ],
    intro: [
      "Nothing gets the baraat dancing faster than the dhol. Our dhol players perform in traditional dress and know exactly when to lift the energy — at the groom's departure, at the venue gate and during the bhangra in between.",
      "Book dhol on its own for a mehndi, sangeet, roka or Jago night, or add dhol to the brass band for a louder, longer baraat.",
    ],
    includes: [
      "Punjabi dhol players in traditional dress",
      "Dhol for baraat, mehndi, sangeet, roka and Jago nights",
      "Nashik-style dhol tasha on request",
      "Can play alongside the brass band",
    ],
    occasions: ["Baraat", "Mehndi", "Sangeet", "Roka", "Jago night", "Bride and groom entry"],
    images: [{ src: "/images/dhol-wale-baraat.jpg", alt: "Shiv Band dhol players ready for a wedding baraat at night" }],
    videos: [
      {
        youtubeId: "33dtcWrf_WM",
        poster: "https://i.ytimg.com/vi/33dtcWrf_WM/hqdefault.jpg",
        title: "Thunderous Punjabi Dhol Beats at Baraat",
        description: "High-energy Punjabi dhol players lifting the celebration with non-stop bhangra beats alongside baggi and lights.",
        uploadDate: "2024-10-15T13:00:00+05:30",
      },
      {
        youtubeId: "JaMaJ02Icdg",
        poster: "https://i.ytimg.com/vi/JaMaJ02Icdg/hqdefault.jpg",
        title: "Live Dhol & Procession Performance in East Delhi",
        description: "Traditional dhol players in ceremonial Punjabi attire performing live in a vibrant celebration procession.",
        uploadDate: "2024-10-15T14:00:00+05:30",
      },
      {
        youtubeId: "BmgF2MWPkDw",
        poster: "https://i.ytimg.com/vi/BmgF2MWPkDw/hqdefault.jpg",
        title: "Baraat Music & Dhol Beats Celebration",
        description: "Energetic wedding rhythm and brass fanfare keeping guests dancing throughout the baraat procession.",
        uploadDate: "2024-10-15T15:00:00+05:30",
      },
    ],
    faqs: [
      {
        q: "Can I book dhol wale without the full band?",
        a: "Yes. Dhol can be booked on its own for any function, or added to the brass band for the baraat.",
      },
      {
        q: "Do you provide dhol for mehndi and sangeet?",
        a: "Yes, we provide dhol for mehndi, sangeet, roka, Jago nights and bride or groom entries across Delhi NCR.",
      },
      {
        q: "How do I check if dhol wale are free on my date?",
        a: "Call or WhatsApp 98186 26259, or send your date through the booking form and we will confirm availability.",
      },
    ],
    hindiFaqs: [
      {
        q: "Delhi me shaadi, sangeet ya mehndi ke liye dhol wale ka rate kya hai? (दिल्ली में ढोल वाले का क्या रेट है?)",
        a: "Ladies sangeet ya mehndi function ke liye 2 Punjabi dhol vadakon ka rate aamtaur par ₹3,500 se ₹7,000 ke beech hota hai (duration aur timings ke according). Baraat ke liye jahan loud aur continuous bhangra beats chahiye hote hain, wahan 2 se 4 dhol players book kiye jaate hain. Band ke sath add-on karne par package discount milta hai.",
      },
      {
        q: "Kya sirf dhol wale book kar sakte hain bina poore band ke? (क्या बिना बैंड के सिर्फ ढोल वाले बुक कर सकते हैं?)",
        a: "Haan, bilkul! Aap kisi bhi event ke liye sirf Punjabi dhol players book kar sakte hain — chahe ghar ki ghudchadi ho, ladies sangeet, mehendi, Jago night ya reception par bride-groom entry. Humare vadak traditional Punjabi attire (kurta-chadra aur pagri) me aate hain.",
      },
      {
        q: "Dhol wale ka number kya hai direct booking ke liye? (ढोल वाले का कांटेक्ट नंबर क्या है?)",
        a: "Aap seedha Shiv Band ke head Manish Kumar ji ko 98186 26259 par call ya WhatsApp kar sakte hain. Krishna Nagar, Preet Vihar, Laxmi Nagar, Noida, Ghaziabad ya pure Delhi NCR me humare dhol wale tay samay par pahuchete hain.",
      },
    ],
  },
  {
    slug: "wedding-lights",
    icon: "lamp",
    name: "Lights",
    hindi: "बारात के लिए छत्री लाइट, झूमर और रोड लाइट",
    h1: "Chhatri Lights, Jhumar & Baraat Lighting in Delhi",
    tagline: "Crystal chhatri lights, jhumar and road lights that light up the evening baraat.",
    metaTitle: "Chhatri Lights & Baraat Lighting in Delhi",
    metaDescription:
      "Crystal chhatri (chattar) lights, jhumar lights, road lights and silent generators for your baraat from Shiv Band & Light House, Krishna Nagar, Delhi. Call 98186 26259.",
    keywords: [
      "chhatri light for wedding",
      "baraat lights Delhi",
      "wedding light house near me",
      "fancy lights for baraat",
      "crystal chhatri lights",
      "Shiv Band & Light House",
          "jhumar light for wedding",
      "jhumar lights for baraat",
      "crystal chattar light",
      "road light for baraat",
      "light wala near me",
      "baraat lighting East Delhi",
      "chhatar light",
      "ujala light",
      "dj on wheels",
      "cold pyro baraat entry",
      "smoke gun groom entry",
    ],
    intro: [
      "The \"Light House\" in our name is there for a reason. An evening baraat lit by rows of crystal chhatri lights is one of the most beautiful sights of a Delhi wedding — and it is what makes your night photos glow.",
      "We provide crystal chhatri (chattar) lights, jhumar-style chandelier lights, road lights along the route, maharaja-style lanterns and LED light pillars, powered by silent trolley generators so the music is never drowned out.",
    ],
    includes: [
      "Crystal chhatri (chattar) lights carried along the procession",
      "Jhumar-style chandelier lights and road lights",
      "Maharaja-style lanterns and LED light pillars",
            "Silent trolley generators",
      "Lighting crew who walk with the baraat",
    ],
    occasions: [
      "Evening baraat",
      "Groom entry",
      "Venue entrance",
      "Nagar Kirtan, Shobha Yatra & Jagran processions",
      "Festive & corporate lighting events",
    ],
    images: [
      { src: "/images/brass-band-chhatri-lights.jpg", alt: "Crystal chhatri lights lighting up a night baraat in Delhi" },
      { src: "/images/groom-ghodi-chhatri-lights.jpg", alt: "Baraat with chhatri lights and light strings around the groom's ghodi" },
    ],
    faqs: [
      {
        q: "What lighting do you provide for the baraat?",
        a: "Crystal chhatri (chattar) lights, jhumar-style chandelier lights, road lights, maharaja-style lanterns and LED light pillars, powered by silent trolley generators.",
      },
      {
        q: "Will the generator be noisy?",
        a: "We use silent trolley generators so the band and dhol are not drowned out.",
      },
      {
        q: "Can lights be booked without the band?",
        a: "Yes. Lighting can be booked on its own or as part of a full baraat package.",
      },
    ],
  },
  {
    slug: "bagpiper-band",
    icon: "bagpipe",
    name: "Bagpiper Band",
    hindi: "शादी के लिए बैगपाइपर बैंड",
    h1: "Bagpiper Band for Wedding in Delhi",
    tagline: "A uniformed bagpiper band for a royal, regal baraat entry.",
    metaTitle: "Bagpiper Band for Wedding in Delhi",
    metaDescription:
      "Book a uniformed bagpiper band for your baraat or wedding entry from Shiv Band & Light House, Krishna Nagar, Delhi. Call 98186 26259.",
    keywords: [
      "bagpiper band for wedding",
      "bagpipe band Delhi",
      "bagpiper band near me",
      "pipe band for baraat",
      "bagpiper for wedding entry",
      "military band for wedding",
    ],
    intro: [
      "Few sounds announce a grand entry like a bagpiper band. The deep drone of the pipes and the steady beat of the drums give the baraat a royal, ceremonial feel that stands out from every other procession on the road.",
      "Our bagpiper band performs in matching ceremonial uniform and works well for the groom's arrival, the bride's entry, the jaimala or a formal reception welcome. It can lead the baraat on its own or play alongside the brass band and dhol.",
    ],
    includes: [
      "Bagpiper band in matching ceremonial uniform",
      "Bagpipes with accompanying drums",
      "For baraat, bride or groom entry, jaimala and receptions",
      "Can be combined with brass band, dhol, ghodi and lights",
    ],
    occasions: ["Baraat procession", "Groom entry", "Bride entry", "Jaimala", "Reception welcome"],
    images: [
      { src: "/images/bagpiper/bagpiper-band-wedding.jpg", alt: "Illustration of a bagpiper band in red tartan uniforms at a night wedding" },
      { src: "/images/bagpiper/bagpiper-band-entry.jpg", alt: "Illustration of bagpipers leading a wedding entry under chhatri lights" },
    ],
    illustrativeImages: true,
    faqs: [
      {
        q: "Can the bagpiper band play with the brass band?",
        a: "Yes. Many families have the bagpiper band lead a part of the baraat or the venue entry, with the brass band and dhol for the dancing stretches.",
      },
      {
        q: "Is a bagpiper band good for the bride's entry?",
        a: "Yes. The bagpiper band gives a graceful, regal feel to the bride's entry and the jaimala.",
      },
      {
        q: "How do I book a bagpiper band in Delhi?",
        a: "Call or WhatsApp 98186 26259, or send your date and venue through the booking form on this page.",
      },
    ],
  },
  {
    slug: "shehnai-wedding",
    updated: "2026-12-07",
    icon: "shehnai",
    name: "Shehnai",
    hindi: "शादी के लिए शहनाई वादन",
    h1: "Shehnai for Wedding in Delhi — Live Shehnai Players",
    tagline: "Live shehnai for the pheras, milni and the moments that need tradition.",
    metaTitle: "Shehnai Players for Wedding in Delhi",
    metaDescription:
      "Book live shehnai and nagada for weddings, pheras, milni and ceremonial entries with Shiv Band & Light House in Delhi NCR. Call 98186 26259.",
    keywords: [
      "shehnai for wedding",
      "shehnai wala near me",
      "shehnai players Delhi",
      "live shehnai for pheras",
      "shehnai vadan",
      "shehnai vadak",
    ],
    intro: [
      "The shehnai is the sound of an Indian wedding. Its sweet, auspicious notes set the mood for the most sacred moments — the milni, the pheras, the vidaai — in a way recorded music never can.",
      "We provide live shehnai players for weddings and family functions. You can ask for nagada (नगाड़ा), a traditional drum, to accompany the shehnai. We can also coordinate the musicians with the brass band and dhol during the baraat.",
    ],
    includes: [
      "Live shehnai players",
      "Nagada accompaniment available on request",
      "Traditional and devotional tunes for the rituals",
      "For milni, pheras, vidaai, griha pravesh and religious functions",
      "Can be combined with the band and dhol",
    ],
    occasions: [
      "Milni",
      "Pheras",
      "Vidaai",
      "Griha pravesh & Mundan",
      "Jagran, Mata ki Chowki & religious functions",
    ],
    images: [
      { src: "/images/shehnai/shehnai-band-baraat.jpg", alt: "Illustration of shehnai players in red and gold Shiv Band uniforms at a night wedding" },
      { src: "/images/shehnai/shehnai-players-wedding.jpg", alt: "Illustration of shehnai players leading a wedding entry under chhatri lights" },
      { src: "/images/shehnai/shehnai-player-closeup.jpg", alt: "Illustration of a shehnai player in ceremonial turban at a wedding" },
    ],
    illustrativeImages: true,
    faqs: [
      {
        q: "When is shehnai usually played at a wedding?",
        a: "Most families have shehnai during the milni, the pheras and the vidaai, and some also during the baraat's arrival at the venue.",
      },
      {
        q: "Can I book only shehnai without the band?",
        a: "Yes. Shehnai can be booked on its own for any function, or added to the band and dhol.",
      },
      {
        q: "How do I book shehnai players?",
        a: "Call or WhatsApp 98186 26259, or send your date and venue through the booking form on this page.",
      },
    ],
  },
  {
    slug: "vintage-car-wedding",
    icon: "car",
    name: "Vintage Car",
    hindi: "शादी के लिए विंटेज कार — दूल्हे की एंट्री और विदाई",
    h1: "Vintage Car for Wedding in Delhi — Groom Entry & Vidaai",
    tagline: "A decorated vintage car for the groom's entry or the couple's vidaai.",
    metaTitle: "Vintage Wedding Car on Rent in Delhi",
    metaDescription:
      "Book a decorated vintage car for the groom's entry or the couple's vidaai from Shiv Band & Light House, Krishna Nagar, Delhi. Call 98186 26259.",
    keywords: [
      "vintage car for wedding",
      "vintage car on rent Delhi",
      "vintage car for baraat",
      "vintage car for groom entry",
      "vintage car for vidaai",
      "vintage car for wedding price",
    ],
    intro: [
      "For couples who want something different from the ghodi or baggi, a decorated vintage car makes a stylish, timeless entry — and photographs beautifully.",
      "The vintage car works well for the groom's arrival, for shorter routes, and especially for the couple's vidaai. It can be booked on its own or as part of a complete baraat with the band, dhol and lights.",
    ],
    includes: [
      "Decorated vintage car with driver",
      "For groom entry, couple entry or vidaai",
      "Decoration planned around your wedding theme",
      "Can be combined with band, dhol and lights",
    ],
    occasions: ["Groom entry", "Couple entry", "Vidaai", "Pre-wedding shoots"],
    images: [
      { src: "/images/vintage-car/red-vintage-car-groom.jpg", alt: "Groom in a decorated red vintage car leading a night baraat with chhatri lights in Delhi" },
      { src: "/images/vintage-car/white-vintage-car-baraat.jpg", alt: "Family dancing on a white vintage car during a Delhi baraat with chhatri lights" },
    ],
    videos: [
      {
        src: "/images/vintage-car/vintage-car-baraat.mp4",
        poster: "/images/vintage-car/red-vintage-car-groom.jpg",
        title: "Red vintage car leading the baraat",
        description: "Decorated vintage wedding car leading a baraat procession with chhatri lights in Delhi.",
        uploadDate: "2024-10-15T16:00:00+05:30",
      },
      {
        src: "/images/vintage-car/vintage-car-bride.mp4",
        poster: "/images/vintage-car/white-vintage-car-baraat.jpg",
        title: "White vintage car with the family",
        description: "Royal white vintage car celebration with family during a wedding procession in Delhi NCR.",
        uploadDate: "2024-10-15T17:00:00+05:30",
      },
    ],
    faqs: [
      {
        q: "Can we use the vintage car for the vidaai?",
        a: "Yes. The vintage car is a popular choice for the couple's vidaai and for photographs after the wedding.",
      },
      {
        q: "Can the vintage car be decorated with flowers?",
        a: "Yes. Tell us your colour theme when you book and we will plan the decoration.",
      },
      {
        q: "How do I book a vintage car for my wedding?",
        a: "Call or WhatsApp 98186 26259, or send your date and venue through the booking form on this page.",
      },
    ],
  },
  {
    slug: "dj-on-wheels",
    updated: "2026-12-05",
    icon: "music",
    name: "DJ on Wheels",
    relatedServices: ["wedding-band", "dhol-wale", "gorilla-mascot"],
    hindi: "शादी के लिए डीजे ऑन व्हील्स — बारात ट्रॉली, दिल्ली",
    h1: "DJ on Wheels & Baraat Trolley in Delhi NCR",
    tagline: "Mobile DJ trolley with high-bass sound, LED truss and silent generator for baraat dancing.",
    metaTitle: "DJ on Wheels & Baraat Trolley in Delhi",
    metaDescription:
      "Book DJ on Wheels (baraat DJ trolley) with high-clarity sound, LED lighting & silent generator in Delhi NCR from Shiv Band & Light House. Call 98186 26259.",
    keywords: [
      "dj on wheels",
      "dj on wheels delhi",
      "dj on wheels for baraat",
      "baraat dj trolley delhi",
      "mobile dj for wedding baraat",
      "dj trolley price in delhi",
      "dj wala for baraat near me",
    ],
    intro: [
      "For baraats that want club-grade bass alongside or instead of a traditional procession, our DJ on Wheels brings a complete mobile sound and lighting rig directly onto the street. Equipped with balanced line-array speakers, LED truss lighting, and a silent mobile generator, the baraat trolley keeps energy high from the first step to the banquet gate.",
      "Many Delhi NCR families combine DJ on Wheels with Punjabi dhol players or our brass band — using the live brass band for traditional welcome stretches and the DJ trolley for nonstop Bollywood and Punjabi dance numbers.",
    ],
    includes: [
      "Mobile DJ trolley with high-clarity bass sound system",
      "Live DJ mixing Bollywood, Punjabi & custom family playlists",
      "LED light truss and moving-head effects",
      "Silent trolley generator included",
      "Can be paired with brass band, dhol, ghodi, cold pyro & smoke guns",
    ],
    occasions: ["Wedding baraat", "Groom grand entry", "Road processions", "Pre-wedding & Jago nights"],
    images: [
      { src: "/images/dj-on-wheels-baraat-speakers.jpg", alt: "Shiv Band floral-decorated DJ on Wheels mobile baraat speaker trolley with LED lights in Delhi NCR" },
    ],
    videos: [
      {
        src: "/videos/dj-on-wheels-baraat-1.mp4",
        poster: "/images/brass-band-chhatri-lights.jpg",
        title: "DJ on Wheels Baraat Trolley in Action — Delhi NCR",
        description: "Mobile DJ on Wheels baraat trolley with LED lighting and high-clarity sound by Shiv Band & Light House.",
        uploadDate: "2026-11-26T15:05:00+05:30",
      },
      {
        src: "/videos/dj-on-wheels-baraat-2.mp4",
        poster: "/images/shiv-band-brass-band-procession.jpg",
        title: "DJ on Wheels & Baraat Lighting Night Procession",
        description: "High-energy wedding baraat procession with Shiv Band DJ on Wheels in Delhi NCR.",
        uploadDate: "2026-11-26T15:05:00+05:30",
      },
      {
        src: "/videos/shiv-band-dj-on-wheels-baraat-trolley-led-truss-delhi.mp4",
        poster: "/images/shiv-band-dj-on-wheels-baraat-trolley-led-truss-delhi.jpg",
        title: "Shiv Band DJ on Wheels Baraat Trolley with LED Truss in Delhi NCR",
        description: "Illuminated Shiv Band & Light House DJ on Wheels baraat trolley in Delhi NCR featuring LED signage, golden lattice truss, high-bass speakers, and live DJ console.",
        uploadDate: "2026-11-27T19:05:00+05:30",
      },
      {
        src: "/videos/dj-on-wheels-night-lighting-speaker-rig-east-delhi.mp4",
        poster: "/images/dj-on-wheels-night-lighting-speaker-rig-east-delhi.jpg",
        title: "DJ on Wheels Mobile Baraat Speaker Rig & Stage Lighting in East Delhi",
        description: "Close-up view of Shiv Band & Light House mobile DJ trolley with purple-blue LED stage lighting and line-array speakers for wedding baraats in East Delhi.",
        uploadDate: "2026-11-27T19:05:00+05:30",
      },
      {
        src: "/videos/shiv-band-ki-baraat-dj-trolley-walkthrough-delhi-ncr.mp4",
        poster: "/images/shiv-band-ki-baraat-dj-trolley-walkthrough-delhi-ncr.jpg",
        title: "Shiv Band Ki Baraat — Full DJ on Wheels Wedding Trolley Tour Delhi NCR",
        description: "Full walkthrough of the Shiv Band & Light House DJ on Wheels baraat trolley featuring red-carpet deck, LED lighting, silent generator, and club-grade sound.",
        uploadDate: "2026-11-27T19:05:00+05:30",
      },
      {
        src: "/videos/barati-aa-gaye-oye-dj-on-wheels-krishna-nagar-delhi.mp4",
        poster: "/images/barati-aa-gaye-oye-dj-on-wheels-krishna-nagar-delhi.jpg",
        title: "Barati Aa Gaye Oye — DJ on Wheels Baraat Trolley Krishna Nagar Delhi",
        description: "Shiv Band & Light House DJ on Wheels baraat trolley in Krishna Nagar, East Delhi with Barati Aa Gaye Oye LED display and live Bollywood & Punjabi DJ.",
        uploadDate: "2026-11-27T19:05:00+05:30",
      },
      {
        src: "/videos/mobile-dj-trolley-wedding-baraat-booking-delhi-ncr.mp4",
        poster: "/images/mobile-dj-trolley-wedding-baraat-booking-delhi-ncr.jpg",
        title: "Mobile DJ Trolley for Wedding Baraat Booking in Delhi NCR — Shiv Band",
        description: "Book Shiv Band & Light House DJ on Wheels baraat trolley in Krishna Nagar, East Delhi & Delhi NCR. Call +91 98186 26259 for wedding baraat bookings.",
        uploadDate: "2026-11-27T19:05:00+05:30",
      },
    ],
    faqs: [
      {
        q: "Can we book DJ on Wheels together with the brass band and dhol?",
        a: "Yes. We coordinate timing between our brass band, Punjabi dhol players, and DJ on Wheels so they alternate cleanly without clashing.",
      },
      {
        q: "Does DJ on Wheels follow the Delhi 10 PM outdoor music rule?",
        a: "Yes. Under Delhi Noise Pollution Rules 2000, outdoor amplified DJ music concludes by 10:00 PM. We plan your start time so the baraat reaches the venue gate comfortably before cutoff.",
      },
      {
        q: "How much does DJ on Wheels cost in Delhi?",
        a: "Pricing depends on sound rig size, lighting truss options, and venue distance in Delhi NCR — always with our Zero-Surge Pricing Guarantee. Call or WhatsApp 98186 26259 for an exact quote.",
      },
    ],
  },
  {
    slug: "nashik-dhol",
    icon: "drum",
    name: "Nashik Dhol",
    hindi: "शादी के लिए नासिक ढोल — ढोल ताशा टीम, दिल्ली",
    h1: "Nashik Dhol & Dhol Tasha for Wedding in Delhi",
    tagline: "Synchronized Nashik dhol and tasha troupe in traditional attire for grand entries.",
    metaTitle: "Nashik Dhol & Dhol Tasha in Delhi",
    metaDescription:
      "Book energetic Nashik dhol and dhol tasha players in Delhi NCR for baraat, groom/bride entry & Ganesh/visarjan processions from Shiv Band. Call 98186 26259.",
    keywords: [
      "nashik dhol",
      "nashik dhol in delhi",
      "nashik dhol booking delhi",
      "dhol tasha for wedding delhi",
      "nashik dhol price in delhi",
      "nashik dhol near me",
    ],
    intro: [
      "Unlike solo Punjabi dhol players, a Nashik dhol troupe performs as a synchronized rhythm section — combining deep-toned Maharashtrian dhols with sharp, high-tempo tasha beats and matching ceremonial uniforms. The result is an unmistakable, thunderous sound that turns heads at any Delhi NCR banquet or farmhouse.",
      "Our Nashik dhol and tasha teams are ideal for high-impact groom entries, bride entries, sangeet welcomes, and festive processions, and can be paired seamlessly with cold pyro and colour smoke guns.",
    ],
    includes: [
      "Synchronized Nashik dhol & tasha musicians (4 to 12+ players)",
      "Traditional matching ceremonial attire and safas",
      "Choreographed beat drops for groom & bride entries",
      "Available standalone or bundled with brass band, baggi & cold pyro",
    ],
    occasions: [
      "Groom baraat entry",
      "Bride entry",
      "Sangeet & cocktail welcome",
      "Ganpati Visarjan, Durga Puja & Shobha Yatra",
      "Corporate launches & cultural processions",
    ],
    images: [
      { src: "/images/nashik-dhol-tasha-baraat.jpg", alt: "Shiv Band synchronized Nashik dhol and tasha troupe performing at a Delhi wedding baraat" },
    ],
    videos: [
      {
        src: "/videos/nashik-dhol-baraat-1.mp4",
        poster: "/images/dhol-wale-baraat.jpg",
        title: "Nashik Dhol & Tasha Baraat Performance — Delhi NCR",
        description: "Synchronized Nashik dhol and tasha troupe performing at a grand Delhi wedding procession by Shiv Band.",
        uploadDate: "2026-11-26T15:05:00+05:30",
      },
      {
        src: "/videos/nashik-dhol-baraat-2.mp4",
        poster: "/images/shiv-band-luxury-royal-brass-band.jpg",
        title: "Nashik Dhol Grand Wedding Entry — Shiv Band Delhi",
        description: "Energetic Nashik dhol beat drop for a wedding baraat entry in Delhi NCR.",
        uploadDate: "2026-11-26T15:05:00+05:30",
      },
    ],
    faqs: [
      {
        q: "What is the difference between Punjabi dhol and Nashik dhol?",
        a: "Punjabi dhol focuses on bhangra rhythms (often 2–4 players), while Nashik dhol combines larger bass dhols with sharp tasha drums played in synchronized formation by a larger troupe.",
      },
      {
        q: "How many Nashik dhol players should we book?",
        a: "A 6 to 8-player troupe works great for banquet halls, while 10 to 12+ players create a grand farmhouse or hotel entrance.",
      },
      {
        q: "Can we combine Nashik dhol with cold pyro or smoke guns?",
        a: "Yes. Many families pair Nashik dhol beat drops with cold pyro fountains and colour smoke guns for the venue gate entry.",
      },
    ],
  },
  {
    slug: "cold-pyro-smoke-gun",
    icon: "lamp",
    name: "Cold Pyro & Smoke",
    hindi: "शादी की एंट्री के लिए कोल्ड पायरो और स्मोक गन",
    h1: "Cold Pyro & Smoke Gun Entry for Wedding in Delhi",
    tagline: "Smokeless cold-spark fountains and vibrant colour smoke guns for royal baraat & jaimala entries.",
    metaTitle: "Cold Pyro & Smoke Gun Entry in Delhi",
    metaDescription:
      "Book smokeless cold pyro fountains and colour smoke guns for groom baraat, bride entry & jaimala in Delhi NCR from Shiv Band & Light House. Call 98186 26259.",
    keywords: [
      "cold pyro baraat entry",
      "cold pyro for wedding delhi",
      "smoke gun groom entry",
      "color smoke gun for wedding",
      "cold sparklers for jaimala",
      "wedding entry pyro delhi",
    ],
    intro: [
      "Make the groom's arrival, bride's walk, or jaimala stage unforgettable with synchronized cold pyro spark fountains and vibrant colour smoke guns. Unlike traditional fireworks, cold pyros produce bright golden sparks with minimal heat and zero heavy smoke — making them safe for both outdoor baraat gates and indoor banquet entrances.",
      "Our crew coordinates cold pyro firing cues and colour smoke blasts directly with the dhol beat, brass band fanfare, or baggi arrival so your photographer and videographer capture the exact peak moment.",
    ],
    includes: [
      "Smokeless, low-heat cold pyro spark machines / fountains",
      "Vibrant daytime & evening colour smoke guns",
      "Trained operator synchronized with band, dhol & photographer cues",
      "Safe for outdoor farmhouse gates, hotel driveways & jaimala stages",
    ],
    occasions: ["Groom baraat gate entry", "Bride entry", "Jaimala & varmala", "Vintage car / baggi arrival"],
    images: [
      { src: "/images/cold-pyro-smoke-gun-baraat.jpg", alt: "Shiv Band luxury groom entry with cold pyro spark fountains and colour smoke guns in Delhi NCR" },
    ],
    videos: [
      {
        src: "/videos/cold-pyro-baggi-entry.mp4",
        poster: "/images/royal-flower-baggi-chariot.jpg",
        title: "Cold Pyro Groom Entry on Flower Baggi with Shiv Band Chhatri Lights",
        description: "Live Delhi baraat featuring golden cold pyro spark fountains on a flower-decorated baggi surrounded by Shiv Band & Light House chhatri lights.",
        uploadDate: "2026-11-26T14:55:00+05:30",
      },
      {
        src: "/videos/smoke-gun-baraat-1.mp4",
        poster: "/images/vintage-car/red-vintage-car-luxury-fireworks.jpg",
        title: "Colour Smoke Gun Baraat Entry — Delhi NCR",
        description: "Vibrant colour smoke gun celebration during a wedding baraat procession by Shiv Band & Light House.",
        uploadDate: "2026-11-26T14:55:00+05:30",
      },
      {
        src: "/videos/smoke-gun-baraat-2.mp4",
        poster: "/images/vintage-car/red-vintage-car-groom.jpg",
        title: "Groom Smoke Gun Entry & Baraat Celebration",
        description: "High-energy colour smoke gun effects synchronized with live baraat music in Delhi NCR.",
        uploadDate: "2026-11-26T14:55:00+05:30",
      },
      {
        src: "/videos/smoke-gun-baraat-3.mp4",
        poster: "/images/dhol-wale-baraat.jpg",
        title: "Wedding Smoke Gun & Band Procession Highlight",
        description: "Colour smoke gun showcase during a grand Delhi wedding procession by Shiv Band.",
        uploadDate: "2026-11-26T14:55:00+05:30",
      },
      {
        src: "/videos/smoke-gun-baraat-4.mp4",
        poster: "/images/shiv-band-luxury-royal-brass-band.jpg",
        title: "Colour Smoke Gun Groom Entry — Delhi NCR",
        description: "Vibrant colour smoke gun celebration during a wedding baraat by Shiv Band & Light House.",
        uploadDate: "2026-11-26T15:05:00+05:30",
      },
    ],
    faqs: [
      {
        q: "Are cold pyros safe near guests, flowers, and indoor venues?",
        a: "Yes. Cold pyro fountains operate at much lower temperatures than traditional fireworks and produce minimal smoke, making them suitable for banquet entrances and jaimala stages (subject to venue clearance).",
      },
      {
        q: "When do smoke guns work best?",
        a: "Colour smoke guns look most dramatic during daytime or twilight baraats, haldi/mehndi entries, and outdoor farmhouse arrivals.",
      },
      {
        q: "Can cold pyro and smoke guns be added to any Shiv Band package?",
        a: "Yes. You can add them to any brass band, ghodi, baggi, DJ on Wheels, or Nashik dhol booking for single-team coordination.",
      },
    ],
  },
  {
    slug: "baraat-package",
    icon: "package",
    name: "Full Baraat",
    hindi: "पूरी बारात का पैकेज — बैंड, घोड़ी, बग्गी, ढोल और लाइट",
    h1: "Complete Baraat Package — Band, Ghodi, Baggi, Dhol, Lights & More",
    tagline: "Everything for the baraat from one family-run house, booked directly with the owner.",
    metaTitle: "Complete Wedding Baraat Package in Delhi",
    metaDescription:
      "Book a complete baraat — brass band, ghodi, flower baggi, dhol and chhatri lights — directly with the owner of Shiv Band & Light House, Krishna Nagar, Delhi. Call 98186 26259.",
    keywords: [
      "baraat package Delhi",
      "wedding band ghodi baggi package",
      "complete baraat booking",
      "band baaja ghodi package",
      "Shiv Band and Light House",
          "band baja ghodi baggi package",
      "baraat booking Delhi",
      "wedding band and ghodi package",
    ],
    intro: [
      "Most families do not want to coordinate five different vendors on the wedding night. With Shiv Band & Light House, the band, ghodi, baggi, dhol and lights all come from one family-run house and arrive as one team.",
      "You deal directly with the owner, Manish Kumar — no middlemen. Tell us your date, venue and the size of the baraat, and we will put together a package that fits.",
    ],
    includes: [
      "Brass band, ghodi, baggi, dhol and lights from one team",
      "Booked directly with the owner, no middlemen",
      "One point of contact for timing on the day",
      "Package built around your date, route and budget",
    ],
    occasions: ["Full wedding baraat", "Destination baraats within Delhi NCR"],
    images: [
      { src: "/images/groom-ghodi-chhatri-lights.jpg", alt: "Complete baraat with ghodi, band and chhatri lights by Shiv Band", focus: "32% 50%" },
      { src: "/images/shiv-band-brass-band-procession.jpg", alt: "Shiv Band brass band leading a full baraat procession" },
    ],
    faqs: [
      {
        q: "What does a complete baraat package include?",
        a: "Any combination of brass band, bagpiper band, shehnai, ghodi, flower baggi or rath, vintage car, dhol and chhatri or jhumar lights. We build it around your date, route and budget.",
      },
      {
        q: "Who do we deal with for the booking?",
        a: "You book directly with the owner, Manish Kumar, on 98186 26259 or 98186 22259.",
      },
      {
        q: "What are your prices?",
        a: "Prices depend on the date, the size of the band and which services you combine. Call or WhatsApp with your details for an exact quote.",
      },
    ],
  },
  {
    slug: "nagar-kirtan-shobha-yatra",
    icon: "crown",
    name: "Nagar Kirtan & Yatra",
    hindi: "नगर कीर्तन, शोभा यात्रा, गणपति और धार्मिक जुलूस बैंड — दिल्ली",
    h1: "Band, Rath, Dhol & Lights for Nagar Kirtan & Shobha Yatra in Delhi",
    tagline: "Uniformed brass band, rath chariot, Nashik dhol and chhatri lights for religious processions.",
    metaTitle: "Nagar Kirtan & Shobha Yatra Band, Rath & Dhol in Delhi",
    metaDescription:
      "Book uniformed brass band, decorated rath, Nashik dhol, Punjabi dhol and chhatri lights for Nagar Kirtan, Shobha Yatra, Kalash Yatra, Ganpati Visarjan & Ram Barat in Delhi NCR. Call 98186 26259.",
    keywords: [
      "Nagar Kirtan band Delhi",
      "Shobha Yatra band Delhi",
      "Kalash Yatra band booking",
      "Ganpati Visarjan Nashik dhol Delhi",
      "Durga Puja dhol booking Delhi",
      "Ram Barat band and rath Delhi",
      "religious procession band Krishna Nagar",
      "Shiv Band Nagar Kirtan",
    ],
    intro: [
      "Beyond weddings, Shiv Band & Light House has served gurudwaras, mandir committees, RWA organizers, and community trusts across Delhi NCR since 1996 for Nagar Kirtan, Shobha Yatra, Kalash Yatra, Ram Barat, Ganpati Visarjan, and Durga Puja processions.",
      "Our uniformed brass band performs devotional and traditional ceremonial tunes with disciplined march formation, paired with decorated raths, jhanki carriages, synchronized Nashik dhol and tasha crews, and crystal chhatri road lighting.",
    ],
    includes: [
      "Uniformed brass band playing devotional & ceremonial tunes (11 to 31+ pieces)",
      "Decorated flower rath, baggi, and jhanki chariot options",
      "Synchronized Nashik dhol, Punjabi dhol & tasha troupes",
      "Crystal chhatri lights and silent mobile generator backup",
      "Direct coordination with committee organizers and route timings",
    ],
    occasions: [
      "Nagar Kirtan & Gurpurab processions",
      "Shobha Yatra & Kalash Yatra",
      "Ganpati Visarjan & Durga Puja",
      "Ram Barat, Dussehra & temple mahotsavs",
    ],
    images: [
      { src: "/images/shiv-band-krishna-nagar-uniforms.jpg", alt: "Shiv Band uniformed musicians for Nagar Kirtan and Shobha Yatra processions in Delhi" },
      { src: "/images/royal-flower-baggi-chariot.jpg", alt: "Decorated rath and flower baggi for Shobha Yatra and religious processions in Delhi" },
    ],
    faqs: [
      {
        q: "Can we book only Nashik dhol or only the brass band for Ganpati Visarjan or Shobha Yatra?",
        a: "Yes. Mandir committees and housing societies can book only Nashik dhol, only the uniformed brass band, only a decorated rath, or a combined procession package.",
      },
      {
        q: "Do you serve Nagar Kirtan and Shobha Yatra routes across East Delhi and NCR?",
        a: "Yes. Based in Krishna Nagar, we regularly serve East Delhi, Shahdara, Preet Vihar, Laxmi Nagar, Rohini, Noida, Ghaziabad, Gurugram, and Faridabad.",
      },
      {
        q: "Do you offer fair committee rates for religious and community processions?",
        a: "Yes. We provide transparent Zero-Surge family and committee rates based strictly on troop size, hours, and route distance.",
      },
    ],
  },
  {
    slug: "corporate-inauguration-events",
    updated: "2026-12-05",
    icon: "music",
    name: "Corporate & Openings",
    relatedServices: ["wedding-band", "dhol-wale", "gorilla-mascot"],
    hindi: "शोरूम ओपनिंग, कॉर्पोरेट इवेंट, मुंडन और जागरण के लिए बैंड व ढोल",
    h1: "Band, Dhol & Shehnai for Corporate Events, Openings & Family Functions in Delhi",
    tagline: "Showroom inaugurations, corporate launches, school annual days, Mundan & Jagran setups.",
    metaTitle: "Band & Dhol for Showroom Openings, Corporate & Mundan in Delhi",
    metaDescription:
      "Book uniformed brass band, bagpiper band, Punjabi dhol wale and live shehnai for showroom inaugurations, corporate events, school functions, Mundan, Griha Pravesh & Jagran in Delhi NCR. Call 98186 26259.",
    keywords: [
      "band for showroom opening Delhi",
      "dhol wale for shop inauguration",
      "corporate event brass band Delhi",
      "bagpiper band for corporate event",
      "dhol wale for Mundan ceremony",
      "shehnai for Griha Pravesh Delhi",
      "Jagran and Mata ki Chowki band",
      "school annual day brass band Delhi",
    ],
    intro: [
      "Whether you are launching a new showroom, hosting a corporate milestone, welcoming guests at a school annual day, or celebrating a family Mundan, Griha Pravesh, or Mata ki Chowki, live ceremonial music creates immediate energy and footfall.",
      "Shiv Band & Light House provides compact and full-scale uniformed brass bands, Scottish-style bagpiper bands, high-energy Punjabi dhol players, and auspicious live shehnai artists year-round — including off-season summer and monsoon dates.",
    ],
    includes: [
      "Uniformed brass band or ceremonial bagpiper band for grand welcomes",
      "High-energy Punjabi dhol players for showroom openings & store launches",
      "Live auspicious shehnai for Griha Pravesh, pooja & Jagran entrances",
      "Cold pyro, colour smoke guns & crystal lighting for evening launches",
      "Flexible 1-hour to full-day bookings across Delhi NCR",
    ],
    occasions: [
      "Showroom & shop inaugurations",
      "Corporate events & brand launches",
      "School & college annual functions",
      "Mundan, Griha Pravesh, Jagran & Mata ki Chowki",
    ],
    images: [
      { src: "/images/shiv-band-gold-sherwani-uniform.jpg", alt: "Shiv Band ceremonial uniform for corporate welcomes, inaugurations and family functions in Delhi" },
      { src: "/images/bagpiper/bagpiper-band-wedding.jpg", alt: "Shiv Band bagpiper ensemble for corporate events and grand welcomes in Delhi NCR" },
    ],
    faqs: [
      {
        q: "Can we book 2 Punjabi dhol players or a small band for a 1–2 hour shop opening?",
        a: "Yes. We offer compact, flexible bookings (such as 2 Punjabi dholis, a 5–7 piece welcome band, or a bagpiper unit) tailored for showroom inaugurations and corporate welcomes.",
      },
      {
        q: "Are you available during off-season months (June to October)?",
        a: "Yes. Shiv Band & Light House operates 365 days a year (10 AM – 9 PM booking desk) for off-season inaugurations, corporate events, Mundan, Griha Pravesh, and festive functions.",
      },
      {
        q: "How do we get a quick quote for an event in Delhi NCR?",
        a: "Call or WhatsApp owner Manish Kumar directly on 98186 26259 with your date, venue location, and duration for an immediate custom quote.",
      },
    ],
  },
  CHHAT_WALI_BAGGI,
  GORILLA_SERVICE,
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

export const SERVICE_NAMES = SERVICES.map((s) => s.name);
