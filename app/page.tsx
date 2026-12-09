import Image from "next/image";
import Motion from "@/components/Motion";
import { NavToggle, ContactForm, Arrow } from "@/components/Client";
import Retreats from "@/components/Retreats";

const NAV = [
  ["About", "about"],
  ["Why Us", "why"],
  ["Courses", "courses"],
  ["Retreats", "retreats"],
  ["Alliance", "alliance"],
  ["FAQ", "faq"],
  ["Contact", "contact"],
] as const;

const WA = "https://wa.me/628132881810";

const COURSES = [
  { h: "100", days: "10 Days", price: "$990", img: "/img/100-hour-yoga-ttc.webp" },
  { h: "200", days: "24 Days", price: "$1,274", was: "$1,593", img: "/img/200-hout-yttc.webp" },
  { h: "300", days: "28 Days", price: "$1,599", was: "$1,999", img: "/img/300-hour-yoga-ttc-bali.webp" },
  { h: "500", days: "55 Days", price: "$2,249", was: "$2,811", img: "/img/500-hout-yttc.webp" },
];

const IC = [
  "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0",
  "M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
  "M5 19c8 0 14-6 14-14-8 0-14 6-14 14Zm0 0 7-7",
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-9-9h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z",
];

const WHY = [
  { t: "Expert Teachers & Mentors", d: "One-on-one guidance in philosophy, meditation and mindful living." },
  { t: "Become Your Best Self", d: "Asana, pranayama and meditation that build real inner strength." },
  { t: "Serene Natural Setting", d: "Rice terraces, sacred sites and quiet depth in every session." },
  { t: "A Global Community", d: "Friends from every corner of the world, bonds that last for life." },
];

const FAQ = [
  ["What courses are available?", "100, 200, 300 and 500 hour Yoga Alliance certified teacher trainings, plus yoga and Ayurveda retreats — for every level."],
  ["How many students per batch?", "Small batches of 15 to 25 students, with one-on-one sessions for every student."],
  ["What about food and water?", "Fresh Sattvic meals prepared hygienically. Vegan and gluten-free options on request."],
  ["Will I be certified?", "Yes. Graduate and register with Yoga Alliance USA to teach professionally anywhere in the world."],
  ["When do batches start?", "On the 1st of every month. Reserve your seat with a 20% advance deposit."],
];

export default function Home() {
  return (
    <>
      <Motion />
      <header className="hdr">
        <div className="hdr-in">
          <a className="logo" href="#home">Bali Yogalaya</a>
          <nav className="nav" aria-label="Main">
            {NAV.map(([l, id]) => (
              <a key={id} href={`#${id}`}>{l}</a>
            ))}
            <a className="btn btn-light nav-cta" href="#contact">Enroll Now</a>
          </nav>
          <NavToggle />
        </div>
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="frame hero dark">
          <div className="hero-bg" aria-hidden>
            <Image src="/img/hero-ambient.webp" alt="" fill priority sizes="100vw" />
          </div>
          <div className="hero-shade" />
          <div className="hero-in wrap">
            <div className="hero-main">
              <div className="hero-copy">
                <h1 className="hero-title">
                  <span className="hero-word"><span>Journey</span></span>
                  <span className="hero-word"><span>to</span> <span>Wellness</span></span>
                  <span className="hero-word"><span>Begins</span> <span>Here</span></span>
                </h1>
                <p data-fade>Yoga Teacher Training &amp; Retreats in Ubud, Bali</p>
                <div className="hero-cta" data-fade>
                  <a className="btn btn-light" href="#courses">Explore Courses <Arrow /></a>
                  <a className="btn btn-ghost" href={WA} target="_blank" rel="noopener">Chat on WhatsApp</a>
                </div>
              </div>
              <div className="hero-stage">
                <div className="hero-stack">
                  <figure className="hc hc-back" data-depth="-1">
                    <div className="hc-float"><Image src="/img/hero-calm.webp" alt="Seated meditation" fill priority sizes="(min-width:1024px) 20vw, 45vw" /></div>
                  </figure>
                  <figure className="hc hc-main" data-depth="0.4">
                    <div className="hc-float"><Image src="/img/hero-flow.webp" alt="Yoga flow in the forest" fill priority sizes="(min-width:1024px) 28vw, 60vw" /></div>
                    <figcaption className="hc-chip glass">Yoga Alliance RYS 500</figcaption>
                  </figure>
                  <figure className="hc hc-front" data-depth="1.4">
                    <div className="hc-float"><Image src="/img/hero-meal.webp" alt="Sattvic meal" fill priority sizes="(min-width:1024px) 16vw, 35vw" /></div>
                  </figure>
                  <div className="hc hc-rating glass" data-depth="2">
                    <Image src="/img/review-stars.webp" alt="5 stars" width={104} height={18} />
                    <strong>4.9</strong>
                    <span>Based on 434 reviews</span>
                  </div>
                </div>
              </div>
            </div>
            <ul className="stats" data-fade>
              <li><b><span data-count="12000">12,000</span>+</b><span>Lives transformed</span></li>
              <li><b><span data-count="65">65</span>%</b><span>Graduates came back</span></li>
              <li><b><span data-count="4.9">4.9</span>/5</b><span>Stars on Google</span></li>
              <li><b><span data-count="500">500</span>K+</b><span>Community members</span></li>
            </ul>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="frame light about">
          <div className="wrap about-grid">
            <div className="about-media" data-tilt="5">
              <div className="am-main" data-curtain>
                <Image src="/img/positive-yoga-banner.webp" alt="Meditation in the forest" fill quality={90} sizes="(min-width:1024px) 45vw, 100vw" data-parallax="6" />
              </div>
              <div className="am-float" data-curtain>
                <Image src="/img/300-hour-yoga-ttc-bali.webp" alt="Outdoor group meditation" fill quality={90} sizes="22vw" />
              </div>
              <div className="am-badge glass-dark">
                <b>RYS 500</b>
                <span>Yoga Alliance School</span>
              </div>
            </div>
            <div className="about-text">
              <h2 data-reveal>Guide with wisdom, serve with love, shine brightly.</h2>
              <p data-reveal>Where tradition meets modern understanding — a welcoming space to learn, grow and transform on the Island of the Gods.</p>
              <ul className="pillars" data-stagger>
                <li data-tilt="10">
                  <img src="/icons/personal-transformation.svg" alt="" width={36} height={36} />
                  <b>Personal Transformation</b>
                </li>
                <li data-tilt="10">
                  <img src="/icons/expand-and-deepen.svg" alt="" width={36} height={36} />
                  <b>Expand &amp; Deepen</b>
                </li>
                <li data-tilt="10">
                  <img src="/icons/certificate.svg" alt="" width={36} height={36} />
                  <b>Certified &amp; Approved</b>
                </li>
              </ul>
              <a className="btn btn-dark" href="#courses" data-reveal>Find Your Course <Arrow /></a>
            </div>
          </div>
        </section>

        {/* WHY */}
        <section id="why" className="frame dark why">
          <div className="wrap bento" data-stagger>
            <div className="b-title">
              <h2>What makes Bali Yogalaya different</h2>
              <p>Mentorship, comfortable stay, nourishing meals and culture — premium yoga education, within reach.</p>
            </div>
            <div className="b-img" data-tilt="4">
              <Image src="/img/500-hout-yttc.webp" alt="Meditation in a garden studio" fill quality={90} sizes="(min-width:1024px) 25vw, 100vw" data-parallax="8" />
            </div>
            {WHY.map((w, i) => (
              <article key={w.t} className={`b-card b${i}`} data-tilt="8">
                <span className="b-ic" aria-hidden>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d={IC[i]} /></svg>
                </span>
                <h3>{w.t}</h3>
                <p>{w.d}</p>
              </article>
            ))}
          </div>
        </section>

        {/* COURSES */}
        <section id="courses" className="frame light courses">
          <div className="wrap">
            <div className="row-head" data-reveal>
              <h2>Yoga Teacher Training Courses</h2>
              <p>New batches start on the 1st of every month</p>
            </div>
            <div className="course-grid" data-stagger>
              {COURSES.map((c) => (
                <a key={c.h} className="course" href="#contact" data-tilt="9">
                  <div className="course-img">
                    <Image src={c.img} alt={`${c.h} hour yoga teacher training`} fill quality={90} sizes="(min-width:1024px) 25vw, 100vw" />
                  </div>
                  <div className="course-body">
                    <div className="course-h"><b>{c.h}</b><span>Hour<br />Yoga TTC</span></div>
                    <div className="course-meta">
                      <span>{c.days}</span>
                      <span className="price">{c.was && <s>{c.was}</s>}{c.price}</span>
                    </div>
                    <span className="course-go">Enroll <Arrow /></span>
                  </div>
                  <i className="shine" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* RETREATS */}
        <section id="retreats" className="frame dark retreats">
          <Retreats />
        </section>

        {/* ALLIANCE */}
        <section id="alliance" className="frame light alliance">
          <div className="wrap alliance-grid">
            <div className="al-text">
              <h2 data-reveal>Become the teacher the world is waiting for</h2>
              <p data-reveal>A Yoga Alliance registered school — every course meets the highest international standards. Start with RYT 200, grow to RYT 500.</p>
              <ul className="al-stats" data-stagger>
                <li><b><span data-count="2000">2,000</span>+</b><span>Teachers certified</span></li>
                <li><b><span data-count="75">75</span>+</b><span>Trainings completed</span></li>
                <li><b>Top</b><span>Recommended on BookRetreats</span></li>
              </ul>
            </div>
            <div className="al-badges" data-stagger>
              {[
                ["200-hour-yoga-teacher-training", "RYS 200"],
                ["300-hour-yoga-teacher-training", "RYS 300"],
                ["rys-500-yoga-alliance-registered-school", "RYS 500"],
                ["prenatal-yoga-teacher-training", "RPYS"],
              ].map(([f, l]) => (
                <div key={f} className="badge" data-tilt="14">
                  <Image src={`/img/${f}.webp`} alt={`Yoga Alliance ${l}`} width={270} height={270} quality={90} />
                </div>
              ))}
            </div>
            <div className="al-photo" data-curtain>
              <Image src="/img/video-cover.webp" alt="Students in a yoga class" fill quality={90} sizes="100vw" data-parallax="10" />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="frame dark faq">
          <div className="wrap faq-grid">
            <div className="faq-media" data-tilt="4">
              <Image src="/img/hero-banner.webp" alt="Tree pose at sunrise" fill quality={90} sizes="(min-width:1024px) 40vw, 100vw" data-parallax="8" />
              <div className="faq-quote glass">
                <b>Life at Bali Yogalaya</b>
                <span>Day by day, practice by practice — you grow.</span>
              </div>
            </div>
            <div className="faq-list">
              <h2 data-reveal>Frequently Asked Questions</h2>
              <div data-stagger>
                {FAQ.map(([q, a], i) => (
                  <details key={q} open={i === 0}>
                    <summary>{q}<i /></summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="frame light contact">
          <div className="wrap contact-grid">
            <div className="ct-info">
              <h2 data-reveal>Find us in the heart of Ubud</h2>
              <ul className="ct-list" data-stagger>
                <li><span>Address</span><b>No 77 A, Jl. Bisma, Ubud, Gianyar, Bali 80571</b></li>
                <li><span>Phone / WhatsApp</span><a href={WA} target="_blank" rel="noopener">+62 813 2881 810</a></li>
                <li><span>Email</span><a href="mailto:info@baliyogalaya.com">info@baliyogalaya.com</a></li>
                <li><span>Nearby</span><b>Monkey Forest 10 min, Ubud Palace 12 min</b></li>
              </ul>
              <a className="btn btn-dark" href={WA} target="_blank" rel="noopener" data-reveal>
                <img src="/icons/whatsapp.svg" alt="" width={18} height={18} className="wa-ic" /> Chat on WhatsApp
              </a>
              <div className="ct-map" data-curtain>
                <iframe title="Bali Yogalaya location map" src="https://maps.google.com/maps?q=Bali%20Yogalaya%2C%20Jl.%20Bisma%2C%20Ubud&z=15&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="ftr">
        <div className="wrap ftr-in">
          <a className="logo" href="#home">Bali Yogalaya</a>
          <nav className="ftr-nav" aria-label="Footer">
            {NAV.map(([l, id]) => (
              <a key={id} href={`#${id}`}>{l}</a>
            ))}
          </nav>
          <div className="ftr-social">
            {[
              ["insta", "Instagram", "https://www.instagram.com/baliyogalaya/"],
              ["facebook", "Facebook", "https://www.facebook.com/baliyogalaya"],
              ["youtube", "YouTube", "https://www.youtube.com/@baliyogalaya"],
            ].map(([i, l, u]) => (
              <a key={i} href={u} target="_blank" rel="noopener" aria-label={l}><img src={`/icons/${i}.svg`} alt="" width={18} height={18} /></a>
            ))}
          </div>
        </div>
        <div className="wrap ftr-base">
          <span>© 2026 Bali Yogalaya. All rights reserved.</span>
          <span>info@baliyogalaya.com · +62 813 2881 810</span>
        </div>
      </footer>
    </>
  );
}
