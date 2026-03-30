import { useEffect, useState } from "react";

const offers = [
  {
    title: "Bridal Glow Signature",
    subtitle: "Flat 30% off this week on premium bridal styling experiences.",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1600&q=80"
  },
  {
    title: "Luxury Hair Spa Ritual",
    subtitle: "Deep nourishment, shine repair, and scalp therapy from expert stylists.",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=80"
  },
  {
    title: "Couple Makeover Package",
    subtitle: "Exclusive unisex grooming packages for weddings, parties, and events.",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1600&q=80"
  }
];

const services = [
  "Hair Cut & Styling",
  "Hair Spa & Smoothening",
  "Facials & Skin Care",
  "Manicure & Pedicure",
  "Bridal & Party Makeup",
  "Beard Grooming & Shaving"
];

const highlights = [
  {
    title: "Luxury Experience",
    text: "A premium salon ambiance with rich textures, soft lighting, and client-first hospitality."
  },
  {
    title: "Expert Artists",
    text: "Senior stylists and beauty professionals for hair, skin, makeup, and grooming."
  },
  {
    title: "Modern Techniques",
    text: "Trend-driven cuts, texture services, and skincare rituals tailored to every face and style."
  }
];

const featuredServices = [
  {
    title: "Hair Artistry",
    text: "Precision cuts, global color, keratin, smoothening, and luxury hair spa sessions."
  },
  {
    title: "Skin & Beauty",
    text: "Facials, cleanup, detan, glow therapies, and premium skin consultation experiences."
  },
  {
    title: "Bridal Studio",
    text: "Engagement, bridal, reception, and event-ready makeup with personalized beauty planning."
  },
  {
    title: "Men's Grooming",
    text: "Beard sculpting, shaving, cleanup, hair styling, and premium unisex salon grooming."
  }
];

function SalonLogo() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="h-11 w-11 shrink-0 rounded-full border border-white/20 bg-white/10 p-2 shadow-glow"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="54" stroke="url(#ring)" strokeWidth="2.5" />
      <path
        d="M40 77C46 54 54 38 63 31C70 26 81 30 83 40C85 49 79 56 71 60C64 63 57 66 53 73C49 79 48 86 49 90"
        stroke="url(#hair)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M38 48L53 63"
        stroke="#F8E6CF"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M51 46L37 65"
        stroke="#F8E6CF"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="ring" x1="18" y1="18" x2="102" y2="102">
          <stop stopColor="#F2C6B4" />
          <stop offset="0.5" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#FFF4E1" />
        </linearGradient>
        <linearGradient id="hair" x1="40" y1="30" x2="83" y2="90">
          <stop stopColor="#F7E4CF" />
          <stop offset="0.5" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#F2C6B4" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function App() {
  const [activeOffer, setActiveOffer] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [serviceMenuOpen, setServiceMenuOpen] = useState(false);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveOffer((current) => (current + 1) % offers.length);
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  const currentOffer = offers[activeOffer];

  return (
    <div className="min-h-screen overflow-x-hidden bg-mesh">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08),transparent_35%)]" />

      <header className="sticky top-0 z-50 px-4 pt-4">
        <div className="section-shell">
          <nav className="glass-card relative flex items-center justify-between rounded-full px-5 py-3 shadow-glow">
            <a href="#home" className="flex items-center gap-3">
              <SalonLogo />
              <div>
                <p className="font-display text-2xl font-semibold tracking-wide text-champagne">
                  Luxe Aura
                </p>
                <p className="text-xs uppercase tracking-[0.35em] text-white/60">
                  Unisex Salon
                </p>
              </div>
            </a>

            <button
              type="button"
              className="rounded-full border border-white/15 px-3 py-2 text-sm text-white/80 md:hidden"
              onClick={() => setMobileMenuOpen((current) => !current)}
            >
              Menu
            </button>

            <div className="hidden items-center gap-7 md:flex">
              <a className="text-sm text-white/80 transition hover:text-champagne" href="#home">
                Home
              </a>
              <a className="text-sm text-white/80 transition hover:text-champagne" href="#about">
                About
              </a>
              <div
                className="group relative"
                onMouseEnter={() => setServiceMenuOpen(true)}
                onMouseLeave={() => setServiceMenuOpen(false)}
              >
                <button
                  type="button"
                  className="flex items-center gap-2 text-sm text-white/80 transition hover:text-champagne"
                >
                  Services
                  <span className={`transition ${serviceMenuOpen ? "rotate-180" : ""}`}>▼</span>
                </button>
                <div
                  className={`glass-card absolute right-0 top-12 w-64 rounded-3xl p-3 transition duration-300 ${
                    serviceMenuOpen
                      ? "pointer-events-auto translate-y-0 opacity-100"
                      : "pointer-events-none -translate-y-2 opacity-0"
                  }`}
                >
                  {services.map((service) => (
                    <a
                      key={service}
                      href="#services"
                      className="block rounded-2xl px-4 py-3 text-sm text-white/80 transition hover:bg-white/10 hover:text-champagne"
                    >
                      {service}
                    </a>
                  ))}
                </div>
              </div>
              <a className="text-sm text-white/80 transition hover:text-champagne" href="#contact">
                Contact
              </a>
              <a
                href="#booking"
                className="relative overflow-hidden rounded-full bg-gradient-to-r from-blush via-gold to-champagne px-5 py-2.5 text-sm font-semibold text-cocoa"
              >
                <span className="relative z-10">Book Now</span>
                <span className="absolute inset-y-0 left-0 w-12 bg-white/40 blur-md animate-shine" />
              </a>
            </div>

            <div
              className={`glass-card absolute left-0 right-0 top-[calc(100%+0.75rem)] rounded-3xl p-4 md:hidden ${
                mobileMenuOpen ? "block" : "hidden"
              }`}
            >
              <div className="flex flex-col gap-3">
                <a href="#home" className="rounded-2xl px-4 py-3 text-white/85 hover:bg-white/10">
                  Home
                </a>
                <a href="#about" className="rounded-2xl px-4 py-3 text-white/85 hover:bg-white/10">
                  About
                </a>
                <div className="rounded-2xl bg-white/5 p-2">
                  <p className="px-2 pb-2 text-sm font-semibold text-champagne">Services</p>
                  {services.map((service) => (
                    <a
                      key={service}
                      href="#services"
                      className="block rounded-2xl px-3 py-2 text-sm text-white/75 hover:bg-white/10"
                    >
                      {service}
                    </a>
                  ))}
                </div>
                <a
                  href="#contact"
                  className="rounded-2xl px-4 py-3 text-white/85 hover:bg-white/10"
                >
                  Contact
                </a>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="section-shell relative pt-10 md:pt-14">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-7">
              <span className="glass-card inline-flex rounded-full px-4 py-2 text-xs uppercase tracking-[0.35em] text-champagne">
                Luxury Grooming Experience
              </span>
              <div className="space-y-5">
                <h1 className="max-w-3xl font-display text-5xl font-semibold leading-none text-white md:text-7xl">
                  Unisex salon styling with a <span className="text-gradient">royal touch</span>.
                </h1>
                <p className="max-w-2xl text-base leading-8 text-white/72 md:text-lg">
                  Step into a refined beauty destination for premium hair styling, skin care,
                  bridal makeovers, and men&apos;s grooming with a modern luxury atmosphere.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href="#services"
                  className="rounded-full bg-gradient-to-r from-blush via-gold to-champagne px-7 py-4 text-center font-semibold text-cocoa transition hover:-translate-y-1"
                >
                  Explore Services
                </a>
                <a
                  href="#contact"
                  className="glass-card rounded-full px-7 py-4 text-center font-semibold text-white transition hover:-translate-y-1 hover:border-champagne/30"
                >
                  Visit Our Salon
                </a>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {highlights.map((item) => (
                  <div
                    key={item.title}
                    className="glass-card rounded-[2rem] p-5 transition duration-300 hover:-translate-y-1 hover:border-gold/40"
                  >
                    <h3 className="font-display text-2xl text-champagne">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-white/68">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="glass-card relative overflow-hidden rounded-[2.5rem] p-3 shadow-glow">
                <div className="relative h-[500px] overflow-hidden rounded-[2rem]">
                  {offers.map((offer, index) => (
                    <div
                      key={offer.title}
                      className={`absolute inset-0 transition-all duration-700 ${
                        index === activeOffer
                          ? "scale-100 opacity-100"
                          : "scale-110 opacity-0"
                      }`}
                    >
                      <img
                        src={offer.image}
                        alt={offer.title}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/10" />
                    </div>
                  ))}

                  <div className="absolute left-6 right-6 top-6">
                    <div className="inline-flex rounded-full bg-black/35 px-4 py-2 text-xs uppercase tracking-[0.3em] text-champagne backdrop-blur-md">
                      Offer Carousel
                    </div>
                  </div>

                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="glass-card rounded-[2rem] p-6">
                      <p className="text-sm uppercase tracking-[0.3em] text-blush">Now Showing</p>
                      <h2 className="mt-3 font-display text-4xl leading-tight text-white">
                        {currentOffer.title}
                      </h2>
                      <p className="mt-3 max-w-md text-sm leading-7 text-white/75">
                        {currentOffer.subtitle}
                      </p>
                      <div className="mt-5 flex gap-2">
                        {offers.map((offer, index) => (
                          <span
                            key={offer.title}
                            className={`h-2 rounded-full transition-all ${
                              index === activeOffer ? "w-10 bg-gold" : "w-4 bg-white/35"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-card absolute -bottom-8 -left-5 hidden rounded-[2rem] p-5 md:block animate-float">
                <p className="text-sm uppercase tracking-[0.3em] text-gold">Premium Care</p>
                <p className="mt-2 font-display text-3xl text-white">10+ Years</p>
                <p className="text-sm text-white/65">Crafted beauty experiences</p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section-shell py-24">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="glass-card rounded-[2.5rem] p-8">
              <p className="text-sm uppercase tracking-[0.4em] text-gold">About Us</p>
              <h2 className="mt-4 font-display text-5xl text-white">Designed for confidence.</h2>
              <p className="mt-5 text-base leading-8 text-white/72">
                Luxe Aura is a modern unisex salon concept built around elegant service, warm
                hospitality, and trend-forward beauty artistry. Every appointment is designed to
                make clients feel polished, confident, and celebrated.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {[
                "Luxury interiors with a colorful glassmorphism inspired visual mood",
                "Certified stylists for both women and men",
                "Responsive online presence ready for future booking integration",
                "Hover effects and modern animated storytelling throughout the website"
              ].map((point) => (
                <div
                  key={point}
                  className="glass-card rounded-[2rem] p-6 text-sm leading-7 text-white/72 transition hover:-translate-y-1 hover:border-champagne/25"
                >
                  {point}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="section-shell pb-24">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-gold">Services</p>
              <h2 className="mt-3 font-display text-5xl text-white">Signature salon rituals</h2>
            </div>
            <p className="max-w-2xl text-base leading-8 text-white/68">
              From haircut transformations to bridal glamour and self-care essentials, every
              service is shaped around premium products and expert detailing.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredServices.map((service, index) => (
              <article
                key={service.title}
                className="group glass-card relative overflow-hidden rounded-[2.2rem] p-6 transition duration-300 hover:-translate-y-2 hover:border-gold/40"
              >
                <div className="absolute right-4 top-4 text-6xl font-display text-white/8">
                  0{index + 1}
                </div>
                <h3 className="relative font-display text-3xl text-champagne">{service.title}</h3>
                <p className="relative mt-4 text-sm leading-7 text-white/70">{service.text}</p>
                <a
                  href="#booking"
                  className="relative mt-6 inline-flex text-sm font-semibold text-gold transition group-hover:translate-x-1"
                >
                  Book this service
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="booking" className="section-shell pb-24">
          <div className="glass-card overflow-hidden rounded-[2.8rem] p-8 md:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-gold">Book Your Visit</p>
                <h2 className="mt-4 max-w-2xl font-display text-5xl text-white">
                  Reserve a premium beauty appointment today.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-8 text-white/72">
                  This frontend is ready for future MongoDB-backed appointment booking. For now, it
                  showcases the luxury salon brand and service experience beautifully.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  "Hair Styling",
                  "Facial Glow",
                  "Bridal Makeup",
                  "Men's Grooming"
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-[1.8rem] border border-white/10 bg-black/20 px-5 py-6 text-center text-white/85 transition hover:border-gold/40 hover:bg-white/10"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="border-t border-white/10 bg-black/25 py-14">
        <div className="section-shell">
          <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
            <div>
              <div className="flex items-center gap-3">
                <SalonLogo />
                <div>
                  <p className="font-display text-2xl text-champagne">Luxe Aura</p>
                  <p className="text-xs uppercase tracking-[0.32em] text-white/55">
                    Unisex Salon
                  </p>
                </div>
              </div>
              <p className="mt-5 max-w-sm text-sm leading-7 text-white/68">
                A luxurious destination for beauty, confidence, and premium grooming experiences.
              </p>
            </div>

            <div>
              <h3 className="font-display text-2xl text-white">Contact</h3>
              <div className="mt-4 space-y-3 text-sm text-white/72">
                <p>Email: hello@luxeaurasalon.com</p>
                <p>Phone: +91 98765 43210</p>
                <p>Address: Premium Avenue, City Center, India</p>
              </div>
            </div>

            <div>
              <h3 className="font-display text-2xl text-white">Social</h3>
              <div className="mt-4 space-y-3 text-sm text-white/72">
                <p>Instagram: @luxeaurasalon</p>
                <p>Facebook: Luxe Aura Unisex Salon</p>
                <p>WhatsApp: +91 98765 43210</p>
              </div>
            </div>

            <div>
              <h3 className="font-display text-2xl text-white">Hours</h3>
              <div className="mt-4 space-y-3 text-sm text-white/72">
                <p>Mon - Sat: 9:00 AM - 9:00 PM</p>
                <p>Sunday: 10:00 AM - 7:00 PM</p>
                <p>Walk-ins and pre-bookings welcome</p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
            <p>© 2026 Luxe Aura Salon. Crafted for a luxury unisex beauty brand.</p>
            <p>Responsive • Animated • Tailwind CSS • MERN-ready</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
