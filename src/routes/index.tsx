import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  Facebook,
  Instagram,
  Linkedin,
  Menu,
  Pause,
  Play,
  Waves,
  X,
  Youtube,
} from "lucide-react";
import { useState, type ReactNode } from "react";

const origin = "https://boatshowdubai.com";
const themeImages = `${origin}/wp-content/themes/dibs2025/assets/images`;
const uploadImages = `${origin}/wp-content/uploads`;
const visitorButtonCopy = "This visual-only recreation does not take ticket orders or send enquiries.";

const headlines = [
  "More than 100 boats and crafts are set to take over the waterfront!",
  "Over 1,000 global brands are heading to Dubai Harbour!",
  "Gulf Craft takes centre stage at Dubai’s biggest yachting show!",
  "Dubai International Boat Show opens daily from 3 PM!",
  "Superyacht Avenue welcomes Gulf Craft, Benetti, Ferretti Group, Lürssen and Sanlorenzo",
  "A spectacular 54-metre superyacht built in Dubai takes the spotlight",
  "Live jet ski, kitesurfing and flyboarding demonstrations on the water",
  "Sunset at Nikki Beach? Dubai’s Boat Show is more than boats!",
];

const sponsors = [
  { role: "Port of Call & Media Lounge Sponsor", name: "Italian Trade Agency", image: `${uploadImages}/2026/11/dibs-sponsor-ita-2026.webp` },
  { role: "Supporting Partner", name: "Romeo Marine", image: `${uploadImages}/2026/11/dibs-sponsor-romeo-marine-2026.webp` },
  { role: "VIP Mobility Partner", name: "ZEEKR | AWR Automotive", image: `${uploadImages}/2026/11/dibs-sponsor-zeekr-awr-2026.webp` },
  { role: "Sponsor & Partner", name: "The Captain's Club", image: `${uploadImages}/2026/11/dibs-sponsor-captains-club-2026.webp` },
  { role: "Sustainability Partner", name: "Waterbin", image: `${uploadImages}/2026/11/dibs-sponsor-waterbin-2026.webp` },
  { role: "Captains Night Sponsor", name: "Orbius", image: `${uploadImages}/2026/11/dibs-sponsor-orbius-2026.webp` },
  { role: "Hospitality Partner", name: "Nikki Beach", image: `${uploadImages}/2026/11/dibs-sponsor-nikki-beach-2026.webp` },
  { role: "Hydration Partner", name: "Alea Stream", image: `${uploadImages}/2026/11/dibs-sponsor-alea-stream-2026.webp` },
  { role: "Premium Coffee Partner", name: "Lavazza", image: `${uploadImages}/2026/11/dibs-sponsor-lavazza-2026.webp` },
  { role: "Premium Sound Partner", name: "Chalhoub Group | Devialet", image: `${uploadImages}/2026/11/dibs-sponsor-duo-chalhoub-devialet.webp` },
  { role: "Host Venue & VIP Registration Sponsor", name: "Dubai Harbour", image: `${uploadImages}/2026/09/DH.svg` },
  { role: "Organised By", name: "inD — Informa / DWTC", image: `${uploadImages}/2026/11/dibs-sponsor-ind-2026.webp` },
  { role: "Official Media Partner", name: "The World of Yachts", image: `${uploadImages}/2026/11/dibs-sponsor-world-of-yachts-2026.webp` },
  { role: "Media Partner", name: "YatMarina", image: `${uploadImages}/2026/11/dibs-mp-yatmarina-2026.webp` },
];

const shipyards = [
  { name: "Azimut Yachts", image: `${themeImages}/home-2026/logo-azimut.webp` },
  { name: "Benetti", image: `${themeImages}/home-2026/logo-benetti.webp` },
  { name: "Ferretti Group", image: `${themeImages}/home-2026/logo-ferretti.svg` },
  { name: "Gulf Craft", image: `${themeImages}/home-2026/logo-gulf-craft.webp?v=5` },
  { name: "Sunreef Yachts", image: `${themeImages}/home-2026/logo-sunreef.webp` },
  { name: "Sunseeker", image: `${themeImages}/home-2026/logo-sunseeker.webp` },
];

const boats = [
  {
    type: "Sport performance",
    name: "Pershing 8X",
    maker: "Pershing · Ferretti Group",
    detail: "Up to 48 knots · Twin engines",
    image: `${themeImages}/home-2026/pershing.webp`,
    alt: "Pershing 8X on the water",
    copy: "The masterpiece of Pershing’s X Generation: lightweight, hyper-performing and spacious, with propulsion, manoeuvring and navigation working as one.",
  },
  {
    type: "Flybridge",
    name: "Riva 82’ Diva",
    maker: "Riva · Ferretti Group",
    detail: "25.29m length · 6.08m beam · Flybridge",
    image: `${themeImages}/home-2026/riva-diva.webp`,
    alt: "Riva 82 Diva yacht",
    copy: "The flybridge that makes yachting divine: Riva’s low, sporty silhouette, restyled interiors and more outdoor living, by Officina Italiana Design.",
  },
  {
    type: "Outboard tender",
    name: "Wallytender48X",
    maker: "Wally · Ferretti Group",
    detail: "Up to 4 × Mercury V8 450R · Fold-out wings",
    image: `${themeImages}/home-2026/wally.webp`,
    alt: "Wallytender 48X tender",
    copy: "High speed, low draft and agile handling. In true Wally style, the aft wings fold open to dramatically extend the deck.",
  },
  {
    type: "Sport runabout",
    name: "Riva Rivamare",
    maker: "Riva · Ferretti Group",
    detail: "11.88m · 31 knots cruise · 40 knots max",
    image: `${themeImages}/home-2026/rivamare.webp`,
    alt: "Riva Rivamare runabout",
    copy: "Riva’s modern icon: a sporty silhouette, gleaming mahogany detail and a cabin for two, penned by Officina Italiana Design.",
  },
];

const experiences = [
  { number: "01", name: "Superyacht Avenue", copy: "Extraordinary yachts, with berths for vessels up to 160m", image: `${themeImages}/show-listing/superyacht-avenue.jpg` },
  { number: "02", name: "Iconic Nikki Beach Pop-Up", copy: "The waterfront’s social heart, from afternoon into evening", image: `${uploadImages}/2026/11/nikki-beach-pop-up-02.webp` },
  { number: "03", name: "Dive Pool", copy: "Your next discovery is below the surface", image: `${themeImages}/show-listing/dive-pool.jpg` },
  { number: "04", name: "Family Activities", copy: "Family fun at the show, with arts and crafts for little creators", image: `${uploadImages}/2026/11/family-activities-01.webp` },
  { number: "05", name: "Live Watersports", copy: "Your next adrenaline rush comes without wheels", image: `${themeImages}/show-listing/watersports.jpg` },
  { number: "06", name: "Sailing Experience", copy: "Set sail across the harbour with a qualified skipper", image: `${themeImages}/show-listing/sailing-experience.jpg` },
  { number: "07", name: "Beats & Bites", copy: "Standout dining experiences by the water", image: `${uploadImages}/2023/09/fb-1024x683.webp` },
  { number: "08", name: "Supercar Avenue", copy: "Automotive excellence meets waterfront glamour", image: `${themeImages}/home-2026/supercar-avenue.webp` },
];

const testimonials = [
  { name: "Jan Willem Paul", title: "Managing Director", company: "Exalto Emirates", image: `${themeImages}/testimonial-img-1.webp` },
  { name: "David Good", title: "CEO", company: "AMIEX", image: `${themeImages}/testimonial-img-2.webp` },
  { name: "Jimmy Grewal", title: "Executive Director", company: "Elcome", image: `${themeImages}/testimonial-img-3.webp` },
  { name: "Bogdan Borascu", title: "Marketing Director", company: "Ocean 360", image: `${themeImages}/testimonial-img-5.webp` },
];

const news = [
  { date: "29 Nov, 2026", title: "Middle East accounts for 23% of Italy’s Benetti yacht builds", image: `${uploadImages}/2026/12/iei099p71ka14qupn-660x330-1.jpeg`, href: "https://www.uaebarq.ae/en/2026/11/29/middle-east-accounts-for-23-of-italys-benetti-yacht-builds/" },
  { date: "29 Nov, 2026", title: "Gulf Craft Maldives secures 14-vessel order for Maxx Royal Maldives", image: `${uploadImages}/2026/12/0c21c41074b050c818685d2b472e2e7f.webp`, href: "https://www.indexbox.io/blog/gulf-craft-maldives-secures-14-vessel-order-for-maxx-royal-maldives/" },
  { date: "29 Nov, 2026", title: "Millionaires moving to UAE boost demand for superyachts", image: `${uploadImages}/2026/12/Dubai-boatshow.jpg.avif`, href: "https://www.khaleejtimes.com/business/millionaires-moving-to-uae-boost-demand-for-superyachts" },
  { date: "27 Nov, 2026", title: "Sheikh Mohammed visits Dubai International Boat Show 2026", image: `${uploadImages}/2026/11/His-Highness-Sheikh-Mohammed-Bin-Rashid-Al-Maktoum.webp`, href: "https://gulftoday.ae/news/2026/11/27/sheikh-mohammed-visits-dubai-international-boat-show-2026" },
];

const blogs = [
  { date: "21 Sep, 2026", title: "World Luxury Day: What Defines Luxury at Sea Today?", image: `${uploadImages}/2026/09/WLD_Logo_29_09-01-1-1024x955.png`, href: "https://boatshowdubai.com/blog/world-luxury-day-what-defines-luxury-at-sea-today/" },
  { date: "02 Mar, 2026", title: "Watersports & Leisure at DIBS: A Lifestyle Experience for Families and Enthusiasts", image: `${uploadImages}/2025/02/bg-Watersports-1024x477.webp`, href: "https://boatshowdubai.com/blog/watersports-leisure-dibs-family-lifestyle/" },
  { date: "16 Jan, 2026", title: "Five of the biggest trends in yachting to expect at the Dubai International Boat Show", image: `${uploadImages}/2025/12/dibs-event-1024x683.jpg`, href: "https://boatshowdubai.com/blog/five-of-the-biggest-trends-in-yachting-to-expect-at-the-dubai-international-boat-show/" },
  { date: "09 Dec, 2025", title: "Why Dubai is the perfect location for a global luxury yacht and lifestyle show", image: `${uploadImages}/2023/09/R6013837-1024x683.jpg`, href: "https://boatshowdubai.com/blog/why-dubai-for-luxury-yacht-show/" },
];

const faqItems = [
  {
    question: "What is the Dubai International Boat Show?",
    answer: "The Dubai International Boat Show is the largest marine and luxury lifestyle show in the Middle East. Now in its 32nd edition, it brings superyachts, global boat launches, marine technology and waterfront lifestyle together at Dubai Harbour. The most recent show welcomed more than 32,000 visitors and 1,000 brands, with over 200 boats and watercraft on display.",
  },
  {
    question: "When and where is the Dubai International Boat Show?",
    answer: "The 2027 show returns to Dubai Harbour from 3–7 November 2027, in the waterfront district between Palm Jumeirah and Bluewaters in Dubai, United Arab Emirates.",
  },
  {
    question: "What are the opening hours?",
    answer: "The show opens each afternoon at 3 PM. Daily closing times vary, with later evenings on Friday and Saturday. Full timings will be announced closer to the show.",
  },
  {
    question: "How do I buy tickets, and how much do they cost?",
    answer: "Ticket information is published by the event team closer to show dates. This visual recreation does not sell tickets or take payments.",
  },
  {
    question: "Can I attend for free?",
    answer: "Free registration, subject to approval, is available for some trade visitors, boat owners, captains and divers. Proof of industry, ownership or relevant licence may be required.",
  },
  {
    question: "Is the show suitable for families and children?",
    answer: "Yes. Watersports demonstrations, a dive pool, food and beverage outlets, shopping, music and interactive experiences make the show a full day out for all ages.",
  },
];

function ActionButton({
  children,
  variant = "gold",
  onClick,
}: {
  children: ReactNode;
  variant?: "gold" | "outline" | "navy";
  onClick: () => void;
}) {
  return (
    <button className={`action-button action-button--${variant}`} type="button" onClick={onClick}>
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.6} />
    </button>
  );
}

function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
  tone = "dark",
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
}) {
  return (
    <div className={`section-heading section-heading--${align} section-heading--${tone}`}>
      <div className="eyebrow"><span />{eyebrow}</div>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dubai International Boat Show | 3–7 Nov 2027" },
      { name: "description", content: "The global luxury yacht and lifestyle show returns to Dubai Harbour, 3–7 November 2027." },
      { property: "og:title", content: "Dubai International Boat Show | 3–7 Nov 2027" },
      { property: "og:description", content: "Superyachts, boats on the water, live watersports and sunset evenings by the sea." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${themeImages}/dibs-2027-exhibit.webp` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Dubai International Boat Show | 3–7 Nov 2027" },
      { name: "twitter:description", content: "The global luxury yacht and lifestyle show at Dubai Harbour." },
      { name: "twitter:image", content: `${themeImages}/dibs-2027-exhibit.webp` },
    ],
  }),
  component: Index,
});

function Index() {
  const [notice, setNotice] = useState("");
  const [tickerPaused, setTickerPaused] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const showPreviewNotice = () => setNotice(visitorButtonCopy);

  return (
    <main id="top" className="boatshow-site">
      <section className="hero" aria-labelledby="hero-title">
        <img
          className="hero__image"
          src={`${themeImages}/dibs-2027-exhibit.webp`}
          alt="A fleet of yachts at Dubai Harbour at night"
          fetchPriority="high"
        />
        <div className="hero__shade" />

        <header className="site-header">
          <div className="site-header__inner page-width">
            <a className="brand-lockup" href="#top" aria-label="Dubai International Boat Show home">
              <img src={`${themeImages}/dibs-2027-logo-white.webp`} alt="Dubai International Boat Show, 3–7 Nov 2027" />
              <span className="brand-lockup__divider" />
              <img
                className="brand-lockup__award"
                src="https://www.boatshowdubai.com/wp-content/uploads/2025/04/Yacht-Style-Awards-Winner-2025-Boat-Show-in-Asia-Pacific-DUBAI-INTERNATIONAL-BOAT-SHOW-white.png"
                alt="Best Boat Show in Asia Pacific — Yacht Style Awards 2025"
              />
            </a>

            <button
              className="mobile-menu-toggle"
              type="button"
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? <X size={23} /> : <Menu size={23} />}
            </button>

            <nav className={`main-nav ${mobileOpen ? "main-nav--open" : ""}`} aria-label="Main navigation">
              <details className="nav-dropdown">
                <summary>Exhibit <ChevronDown size={13} aria-hidden="true" /></summary>
                <div className="nav-dropdown__menu">
                  <a href="#fleet" onClick={() => setMobileOpen(false)}>Yachts & boats</a>
                  <a href="#sponsors" onClick={() => setMobileOpen(false)}>Our partners</a>
                  <a href="#contact" onClick={() => setMobileOpen(false)}>Enquire to exhibit</a>
                </div>
              </details>
              <details className="nav-dropdown">
                <summary>Explore <ChevronDown size={13} aria-hidden="true" /></summary>
                <div className="nav-dropdown__menu">
                  <a href="#experiences" onClick={() => setMobileOpen(false)}>Show experiences</a>
                  <a href="#visit" onClick={() => setMobileOpen(false)}>Plan your visit</a>
                  <a href="#faq" onClick={() => setMobileOpen(false)}>Essential information</a>
                </div>
              </details>
              <details className="nav-dropdown">
                <summary>Media <ChevronDown size={13} aria-hidden="true" /></summary>
                <div className="nav-dropdown__menu">
                  <a href="#news" onClick={() => setMobileOpen(false)}>In the news</a>
                  <a href="#journal" onClick={() => setMobileOpen(false)}>Blogs & articles</a>
                </div>
              </details>
              <a className="nav-link" href="#sponsors">2026 Partners</a>
              <a className="nav-link" href="#contact">Get in Touch</a>
            </nav>

            <div className="site-header__action">
              <ActionButton onClick={showPreviewNotice}>Enterprise Enquiry</ActionButton>
            </div>
          </div>
        </header>

        <div className="hero__content page-width">
          <p className="hero__date"><CalendarDays size={15} strokeWidth={1.4} /> 3—7 NOVEMBER 2027 <span /> DUBAI HARBOUR</p>
          <h1 id="hero-title"><span>Global luxury</span><span>yacht & lifestyle show</span></h1>
          <p className="hero__subline">Superyachts, boats on the water, live watersports and sunset evenings by the sea.</p>
          <p className="hero__tagline">Showcase your marine and luxury lifestyle marvels</p>
          <div className="hero__actions">
            <ActionButton onClick={showPreviewNotice}>Enquire to exhibit</ActionButton>
            <ActionButton variant="outline" onClick={showPreviewNotice}>Register to visit</ActionButton>
          </div>
        </div>

        <a className="hero__scroll" href="#about"><span>Scroll to discover</span><ArrowDown size={17} strokeWidth={1.4} /></a>

        <div className={`news-ticker ${tickerPaused ? "news-ticker--paused" : ""}`}>
          <div className="news-ticker__label">News Flash</div>
          <div className="news-ticker__viewport" aria-label="Latest show news">
            <div className="news-ticker__track">
              {[...headlines, ...headlines].map((headline, index) => (
                <span key={`${index}-${headline}`} className="news-ticker__item" aria-hidden={index >= headlines.length}>
                  {headline}<i aria-hidden="true">|</i>
                </span>
              ))}
            </div>
          </div>
          <button
            className="news-ticker__toggle"
            type="button"
            onClick={() => setTickerPaused((paused) => !paused)}
            aria-label={tickerPaused ? "Resume news ticker" : "Pause news ticker"}
          >
            {tickerPaused ? <Play size={12} fill="currentColor" /> : <Pause size={12} fill="currentColor" />}
          </button>
        </div>
      </section>

      <section id="about" className="about-section page-width section-space">
        <div className="about-section__copy">
          <div className="eyebrow"><span />About Dubai International Boat Show</div>
          <h2 className="display-title">The largest marine & luxury <em>lifestyle show</em> in the region</h2>
          <p className="about-section__lead">The only boat show that matters in November.</p>
          <p>The Dubai International Boat Show returns to Dubai Harbour for its 33rd edition on 3–7 Nov 2027, bringing the world’s most extraordinary vessels to the waterfront for five days only.</p>
          <p>Step on board breathtaking superyachts, discover the latest marine technology and watch live watersports demonstrations on the water. From sleek performance boats to floating works of art, get closer than ever to the world’s finest yachts.</p>
          <p className="about-section__signoff">Come explore. Come dream. Come aboard.</p>
          <ActionButton onClick={showPreviewNotice}>Register to visit</ActionButton>
        </div>
        <div className="about-section__visual">
          <img src={`${themeImages}/dibs-2027-about.webp`} alt="Aerial view of yachts and exhibitors at Dubai International Boat Show" loading="lazy" />
          <div className="about-section__stamp"><span>33</span><small>years of<br />nautical excellence</small></div>
          <div className="about-section__caption">DUBAI HARBOUR · UNITED ARAB EMIRATES</div>
        </div>
      </section>

      <section className="market-section">
        <div className="market-section__backdrop" />
        <div className="page-width market-section__inner">
          <SectionHeading
            eyebrow="The region’s yachting capital"
            title="A grand showcase of multi-billion superyachts"
            copy="A global meeting place for yacht owners, makers and the people shaping life on the water."
            align="center"
            tone="light"
          />
          <div className="market-grid">
            <article><span className="market-grid__number">AED 3.1B</span><span className="market-grid__label">Boats showcased in 2025</span><p>An international display of craftsmanship and innovation.</p></article>
            <article><span className="market-grid__number">45%</span><span className="market-grid__label">Of the region’s UHNWIs</span><p>The UAE is a key driver of the luxury yacht market.</p></article>
            <article><span className="market-grid__number">+20%</span><span className="market-grid__label">Superyacht ownership</span><p>MENA ownership has risen over the past five years.</p></article>
            <article><span className="market-grid__number">12.6%</span><span className="market-grid__label">Of the global fleet</span><p>A rich maritime landscape and the world’s second-highest fleet-to-billionaire ratio.</p></article>
          </div>
          <div className="market-section__note"><Waves size={17} strokeWidth={1.4} /> Dubai is where the world of yachting comes to life.</div>
        </div>
      </section>

      <section className="show-stats" id="visit">
        <div className="page-width">
          <SectionHeading eyebrow="Five days by the sea" title="Where the world of yachting comes to life." align="center" />
          <div className="show-stats__grid">
            <div><strong>32,000<span>+</span></strong><small>Visitors</small></div>
            <div><strong>1,000<span>+</span></strong><small>Global brands</small></div>
            <div><strong>100<span>+</span></strong><small>Boats</small></div>
            <div><strong>60<span>+</span></strong><small>Participating countries</small></div>
          </div>
          <div className="show-stats__image">
            <img src={`${themeImages}/dibs-2027-exhibit.webp`} alt="Superyachts lined along the Dubai Harbour waterfront at night" loading="lazy" />
            <div><span>Dubai Harbour</span><strong>One destination.<br />A world of possibility.</strong></div>
          </div>
        </div>
      </section>

      <section id="sponsors" className="partners-section section-space">
        <div className="page-width">
          <div className="partners-section__intro">
            <SectionHeading eyebrow="Exceptional names. One destination." title="The people who make it extraordinary." copy="Meet the yacht builders, marine specialists and luxury houses whose craft and expertise make every day on the water extraordinary." />
            <div className="sector-tags"><span>Marine</span><span>Luxury & Lifestyle</span><span>Equipment</span></div>
          </div>
          <div className="sponsor-title-row"><span className="eyebrow"><span />2026 Partners</span><span className="sponsor-title-row__rule" /></div>
          <div className="sponsor-grid">
            {sponsors.map((sponsor) => (
              <article className="sponsor-card" key={sponsor.name}>
                <p>{sponsor.role}</p>
                <img src={sponsor.image} alt={sponsor.name} loading="lazy" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="fleet" className="fleet-section section-space">
        <div className="page-width">
          <div className="fleet-section__heading">
            <SectionHeading
              eyebrow="The finest vessels"
              title="One harbour. A world of possibility."
              copy="Come face-to-face with superyachts and leisure craft from the world’s most celebrated shipyards, alongside exceptional craftsmanship from the UAE."
            />
            <div className="fleet-section__numbers"><div><strong>100<span>+</span></strong><small>Boats & craft on display</small></div><div><strong>New</strong><small>Yacht launches</small></div></div>
          </div>

          <div className="shipyard-strip" aria-label="Featured yacht builders">
            {shipyards.map((yard) => <img key={yard.name} src={yard.image} alt={yard.name} loading="lazy" />)}
          </div>

          <div className="boats-heading">
            <div><span className="eyebrow"><span />Making waves. Setting new standards</span><h3>Meet the icons of<br /><em>life on the water.</em></h3></div>
            <p>From flybridge icons to outboard thrill-seekers, discover the vessels redefining luxury on the water.</p>
          </div>
          <div className="boat-grid">
            {boats.map((boat, index) => (
              <article className="boat-card" key={boat.name}>
                <div className="boat-card__image"><img src={boat.image} alt={boat.alt} loading="lazy" /><span>0{index + 1}</span></div>
                <div className="boat-card__body">
                  <span className="boat-card__type">{boat.type}</span>
                  <h4>{boat.name}</h4>
                  <p className="boat-card__maker">{boat.maker}</p>
                  <p>{boat.copy}</p>
                  <div className="boat-card__detail">{boat.detail}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="romeo-section">
        <div className="romeo-section__photo" role="img" aria-label="Romeo 55 superyacht cruising in Dubai" />
        <div className="romeo-section__copy">
          <span className="eyebrow eyebrow--light"><span />Built in Dubai</span>
          <h2>Romeo <em>55</em></h2>
          <p className="romeo-section__lead">A 54-metre superyacht, made at home.</p>
          <p>Designed and built almost entirely in Dubai, Romeo 55 brings together a full-beam owner’s suite beneath a double-height ceiling, balconies that fold down on both sides, a sundeck spa pool and sky lounge.</p>
          <ActionButton variant="outline" onClick={showPreviewNotice}>Enquire to exhibit</ActionButton>
          <span className="romeo-section__caption">A new chapter in the region’s maritime story</span>
        </div>
      </section>

      <section id="experiences" className="experiences-section section-space">
        <div className="page-width">
          <SectionHeading eyebrow="More than a boat show" title="An exceptional world awaits" copy="A curated blend of rare experiences, remarkable machines and the art of living well." />
          <div className="experience-grid">
            {experiences.map((experience) => (
              <article className="experience-card" key={experience.number}>
                <img src={experience.image} alt={experience.name} loading="lazy" />
                <div className="experience-card__shade" />
                <span className="experience-card__number">{experience.number}</span>
                <div className="experience-card__copy"><h3>{experience.name}</h3><p>{experience.copy}</p></div>
                <ArrowUpRight className="experience-card__arrow" size={19} strokeWidth={1.5} aria-hidden="true" />
              </article>
            ))}
          </div>
          <div className="experiences-section__bottom"><span>Moments made for the sea</span><ActionButton onClick={showPreviewNotice}>Register to visit</ActionButton></div>
        </div>
      </section>

      <section className="voices-section">
        <div className="page-width voices-section__inner">
          <div className="voices-section__lead">
            <div className="eyebrow eyebrow--light"><span />Testimonials</div>
            <h2>Insights from<br /><em>the show.</em></h2>
            <p>First-hand perspectives from the exhibitors and visitors who make Dubai International Boat Show one of the most sought-after maritime and luxury lifestyle events in the region.</p>
            <div className="voices-section__pagination"><span>01</span><i /><span>04</span><ArrowRight size={17} aria-hidden="true" /></div>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((person) => (
              <article className="testimonial-card" key={person.name}>
                <img src={person.image} alt={`${person.name}, ${person.company}`} loading="lazy" />
                <div className="testimonial-card__copy"><span>“</span><p>{person.name}</p><small>{person.title}</small><strong>{person.company}</strong></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="news" className="editorial-section section-space">
        <div className="page-width">
          <div className="editorial-heading">
            <SectionHeading eyebrow="In the news" title="A show that makes headlines." copy="The latest news and updates from Dubai International Boat Show, covered by leading international industry publications and UAE media." />
            <a className="text-link" href="https://boatshowdubai.com/news/" target="_blank" rel="noreferrer">All news <ArrowUpRight size={15} /></a>
          </div>
          <div className="editorial-grid">
            {news.map((item) => (
              <a className="editorial-card" href={item.href} target="_blank" rel="noreferrer" key={item.title}>
                <div className="editorial-card__image"><img src={item.image} alt="" loading="lazy" /><span className="editorial-card__arrow"><ArrowUpRight size={17} /></span></div>
                <time>{item.date}</time><h3>{item.title}</h3>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="journal" className="journal-section section-space">
        <div className="page-width">
          <div className="editorial-heading">
            <SectionHeading eyebrow="Blogs & articles" title="Notes from the world of yachting." copy="Discover trends, innovations and exclusive launches shaping the maritime industry." />
            <a className="text-link" href="https://boatshowdubai.com/blog/" target="_blank" rel="noreferrer">All articles <ArrowUpRight size={15} /></a>
          </div>
          <div className="editorial-grid">
            {blogs.map((item) => (
              <a className="editorial-card" href={item.href} target="_blank" rel="noreferrer" key={item.title}>
                <div className="editorial-card__image"><img src={item.image} alt="" loading="lazy" /><span className="editorial-card__arrow"><ArrowUpRight size={17} /></span></div>
                <time>{item.date}</time><h3>{item.title}</h3>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="harbour-section">
        <img src={`${themeImages}/dh-slide01.webp`} alt="Dubai Harbour and its waterfront marina" loading="lazy" />
        <div className="harbour-section__shade" />
        <div className="harbour-section__copy page-width">
          <span className="eyebrow eyebrow--light"><span />The host venue</span>
          <h2>Dubai<br /><em>Harbour</em></h2>
          <p>Where the Arabian Sea meets a luxurious nautical lifestyle, set beside the city’s iconic landmarks, picturesque beaches and celebrated attractions.</p>
          <a className="action-button action-button--outline" href="https://www.dubaiharbour.com/" target="_blank" rel="noreferrer"><span>Discover Dubai Harbour</span><ArrowUpRight size={16} /></a>
        </div>
        <span className="harbour-section__coordinates">25°05' N — 55°08' E</span>
      </section>

      <section id="faq" className="faq-section section-space">
        <div className="page-width faq-section__layout">
          <div className="faq-section__intro">
            <SectionHeading eyebrow="Essential information" title="Frequently asked questions" copy="Everything you need to know before your visit, from tickets and opening hours to getting to Dubai Harbour." />
            <a className="text-link" href="https://boatshowdubai.com/faq/" target="_blank" rel="noreferrer">View all FAQs <ArrowUpRight size={15} /></a>
          </div>
          <div className="faq-list">
            {faqItems.map((item, index) => {
              const isOpen = activeFaq === index;
              return (
                <article className={`faq-item ${isOpen ? "faq-item--open" : ""}`} key={item.question}>
                  <button
                    type="button"
                    className="faq-item__trigger"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                  >
                    <span className="faq-item__number">0{index + 1}</span>
                    <span>{item.question}</span>
                    <ChevronDown size={18} aria-hidden="true" />
                  </button>
                  <div className="faq-item__answer" id={`faq-answer-${index}`} hidden={!isOpen}><p>{item.answer}</p></div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="final-cta">
        <img src={`${themeImages}/footer-enq_bg.webp`} alt="" loading="lazy" />
        <div className="final-cta__shade" />
        <div className="page-width final-cta__content">
          <span className="eyebrow eyebrow--light"><span />3—7 November 2027 · Dubai Harbour</span>
          <h2>The ultimate luxury<br /><em>yacht & lifestyle event.</em></h2>
          <div className="final-cta__actions"><ActionButton onClick={showPreviewNotice}>Enquire to exhibit</ActionButton><ActionButton variant="outline" onClick={showPreviewNotice}>Register your interest</ActionButton></div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-width site-footer__top">
          <div className="site-footer__brand">
            <img src={`${themeImages}/dibs-2027-logo-white.webp`} alt="Dubai International Boat Show" loading="lazy" />
            <p>A global luxury yacht and lifestyle show at Dubai Harbour.</p>
            <div className="social-links" aria-label="Social media">
              <a href="https://www.instagram.com/dibshow/" aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram size={16} /></a>
              <a href="https://www.linkedin.com/company/dubai-international-boat-show/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={16} /></a>
              <a href="https://www.youtube.com/user/DubaiBoatShow/" aria-label="YouTube" target="_blank" rel="noreferrer"><Youtube size={16} /></a>
              <a href="https://www.facebook.com/DubaiBoatShow/" aria-label="Facebook" target="_blank" rel="noreferrer"><Facebook size={16} /></a>
            </div>
          </div>
          <div className="site-footer__column"><h3>About the show</h3><a href="#about">About DIBS</a><a href="#fleet">Explore the sectors</a><a href="#experiences">Show experiences</a><a href="#sponsors">Partners</a></div>
          <div className="site-footer__column"><h3>Explore</h3><a href="#visit">Plan your visit</a><a href="#faq">Essential information</a><a href="#news">In the news</a><a href="#journal">Blog</a></div>
          <div className="site-footer__column"><h3>Show dates</h3><p>3—7 November 2027</p><p>Dubai Harbour<br />Dubai, United Arab Emirates</p><a href="https://www.dubaiharbour.com/" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={13} /></a></div>
        </div>
        <div className="page-width site-footer__bottom"><span>© Dubai International Boat Show 2027</span><div><a href="https://ind-group.com/privacy-notice/" target="_blank" rel="noreferrer">Privacy policy</a><a href="https://boatshowdubai.com/cookies-policy/" target="_blank" rel="noreferrer">Cookie policy</a></div><a className="back-top" href="#top">Back to top <ArrowUpRight size={14} /></a></div>
      </footer>

      {notice && (
        <div className="action-notice" role="status" aria-live="polite">
          <span>{notice}</span>
          <button type="button" aria-label="Dismiss message" onClick={() => setNotice("")}><X size={16} /></button>
        </div>
      )}
      <a className="back-top-float" href="#top" aria-label="Back to top"><ArrowUpRight size={17} /></a>
    </main>
  );
}