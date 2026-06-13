import { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import "../../home.css";
import { Link } from "react-router-dom";
import Lenis from "lenis";
import { FaLinkedin, FaGithub, FaWhatsapp, FaEnvelope } from "react-icons/fa";

/* ─────────────────────────────────────────
   SCROLL REVEAL HOOK
───────────────────────────────────────── */
function useScrollReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right",
    );

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ─────────────────────────────────────────
   ANIMATED COUNTER
───────────────────────────────────────── */
function AnimatedCounter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasRun = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun.current) {
          hasRun.current = true;
          const numericTarget = parseFloat(target.replace(/[^0-9.]/g, ""));
          const duration = 1600;
          const start = performance.now();

          const tick = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(ease * numericTarget * 10) / 10;
            setCount(current);
            if (progress < 1) requestAnimationFrame(tick);
          };

          requestAnimationFrame(tick);
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [target]);

  const raw = parseFloat(target.replace(/[^0-9.]/g, ""));
  const prefix = target.replace(/[0-9.]+.*/, "");
  const rawSuffix = target.replace(/^[^0-9]*[0-9.]+/, "");

  return (
    <span ref={ref}>
      {prefix}
      {Number.isInteger(raw) ? Math.round(count) : count.toFixed(1)}
      {rawSuffix}
      {suffix}
    </span>
  );
}

/* ─────────────────────────────────────────
   3-D PIZZA CANVAS
───────────────────────────────────────── */
function PizzaCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const el = mountRef.current;
    const width = el.clientWidth;
    const height = el.clientHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    if (el.firstChild) el.innerHTML = "";
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 6;

    scene.add(new THREE.AmbientLight(0xffeedd, 0.7));

    const keyLight = new THREE.PointLight(0xff7733, 4);
    keyLight.position.set(4, 4, 5);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0xffc890, 1.5);
    fillLight.position.set(-4, -2, 3);
    scene.add(fillLight);

    const pizza = new THREE.Group();

    pizza.add(
      Object.assign(
        new THREE.Mesh(
          new THREE.CylinderGeometry(2, 2.05, 0.26, 64),
          new THREE.MeshStandardMaterial({ color: 0xc87a20, roughness: 0.85 }),
        ),
      ),
    );

    const cheese = new THREE.Mesh(
      new THREE.CylinderGeometry(1.72, 1.72, 0.13, 64),
      new THREE.MeshStandardMaterial({ color: 0xf0c040, roughness: 0.6 }),
    );
    cheese.position.y = 0.12;
    pizza.add(cheese);

    const sauce = new THREE.Mesh(
      new THREE.CylinderGeometry(1.9, 1.9, 0.09, 64),
      new THREE.MeshStandardMaterial({ color: 0xcc3311, roughness: 0.9 }),
    );
    sauce.position.y = 0.09;
    pizza.add(sauce);

    for (let i = 0; i < 13; i++) {
      const angle = (i / 13) * Math.PI * 2;
      const radius = i % 2 === 0 ? 1.1 : 0.55;
      const p = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 0.06, 32),
        new THREE.MeshStandardMaterial({ color: 0xbb1e1e, roughness: 0.7 }),
      );
      p.position.set(Math.cos(angle) * radius, 0.16, Math.sin(angle) * radius);
      pizza.add(p);
    }

    scene.add(pizza);
    pizza.rotation.x = Math.PI / 2;
    pizza.position.y = 6;

    let raf;
    const start = Date.now();
    const dropped = { done: false };

    function animate() {
      raf = requestAnimationFrame(animate);
      const t = (Date.now() - start) / 1000;

      if (!dropped.done) {
        pizza.position.y = Math.max(0, 6 - t * 4.5);
        if (pizza.position.y === 0) dropped.done = true;
      } else {
        pizza.position.y = Math.sin(t * 0.6) * 0.08;
      }

      pizza.rotation.z += 0.008;
      renderer.render(scene, camera);
    }

    animate();

    return () => {
      cancelAnimationFrame(raf);
      if (el && renderer.domElement.parentNode) {
        el.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} style={{ width: "100%", height: "100%" }} />;
}

/* ─────────────────────────────────────────
   MARQUEE CONTENT
───────────────────────────────────────── */
const MARQUEE_ITEMS = [
  "Burgers",
  "Pizza",
  "Biryani",
  "Noodles",
  "Sushi",
  "Desserts",
  "Street Food",
  "Beverages",
  "Healthy Bowls",
  "Tacos",
  "Shawarma",
  "Wraps",
];

function MarqueeTicker() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="zt-marquee">
      <div className="zt-marquee__track">
        {doubled.map((item, i) => (
          <span
            key={i}
            className={`zt-marquee__item${i % 5 === 0 ? " zt-marquee__item--highlighted" : ""}`}
          >
            {item}
            <span className="zt-marquee__dot" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   REVIEWS CAROUSEL
───────────────────────────────────────── */
const REVIEWS = [
  {
    name: "Priya S.",
    city: "Mumbai",
    rating: 5,
    text: "Ordered at 11pm and food arrived in 22 minutes, still hot. Absolutely insane speed.",
    avatar: "PS",
  },
  {
    name: "Rahul M.",
    city: "Delhi",
    rating: 5,
    text: "The live tracking is so accurate. I literally watched the rider turn into my street.",
    avatar: "RM",
  },
  {
    name: "Aisha K.",
    city: "Bangalore",
    rating: 5,
    text: "Zotato Pro is worth every rupee. Free delivery saves me ₹800 a month easily.",
    avatar: "AK",
  },
  {
    name: "Dev T.",
    city: "Hyderabad",
    rating: 4,
    text: "Best food app I've used. Huge variety and the restaurant ratings are actually trustworthy.",
    avatar: "DT",
  },
  {
    name: "Sneha R.",
    city: "Pune",
    rating: 5,
    text: "Customer support resolved my wrong order in under 3 minutes. Genuinely impressed.",
    avatar: "SR",
  },
  {
    name: "Arjun P.",
    city: "Chennai",
    rating: 5,
    text: "My go-to for late night cravings. Never a single bad experience in 8 months.",
    avatar: "AP",
  },
  {
    name: "Meera J.",
    city: "Jaipur",
    rating: 5,
    text: "Love how they surface local restaurants. Found a hidden gem biryani place near me!",
    avatar: "MJ",
  },
  {
    name: "Karan B.",
    city: "Kolkata",
    rating: 4,
    text: "Seamless UX, great deals, and the packaging is always clean. Really solid app.",
    avatar: "KB",
  },
];

function ReviewsCarousel() {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let x = 0;
    let raf;
    let paused = false;

    const step = () => {
      if (!paused) {
        x -= 0.5;
        const half = track.scrollWidth / 2;
        if (Math.abs(x) >= half) x = 0;
        track.style.transform = `translateX(${x}px)`;
      }
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);

    const pause = () => (paused = true);
    const resume = () => (paused = false);

    track.addEventListener("mouseenter", pause);
    track.addEventListener("mouseleave", resume);

    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener("mouseenter", pause);
      track.removeEventListener("mouseleave", resume);
    };
  }, []);

  const doubled = [...REVIEWS, ...REVIEWS];

  return (
    <div className="zt-reviews__overflow">
      <div className="zt-reviews__track" ref={trackRef}>
        {doubled.map((r, i) => (
          <div key={i} className="zt-review-card">
            <div className="zt-review-card__top">
              <div className="zt-review-card__avatar">{r.avatar}</div>
              <div>
                <p className="zt-review-card__name">{r.name}</p>
                <p className="zt-review-card__city">{r.city}</p>
              </div>
              <div className="zt-review-card__stars">
                {"★".repeat(r.rating)}
                {"☆".repeat(5 - r.rating)}
              </div>
            </div>
            <p className="zt-review-card__text">"{r.text}"</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   HOME PAGE
───────────────────────────────────────── */
export default function HomePage() {
  const categories = [
    {
      name: "Burgers",
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&q=80",
    },
    {
      name: "Pizza",
      img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&q=80",
    },
    {
      name: "Noodles",
      img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200&q=80",
    },
    {
      name: "Biryani",
      img: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=200&q=80",
    },
    {
      name: "Healthy",
      img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&q=80",
    },
    {
      name: "Desserts",
      img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=200&q=80",
    },
    {
      name: "Beverages",
      img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=200&q=80",
    },
    {
      name: "Street Food",
      img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&q=80",
    },
  ];

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useScrollReveal();

  /* Lenis smooth scroll */
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.8,
      wheelMultiplier: 0.75,
      touchMultiplier: 1.4,
      lerp: 0.09,
      smoothWheel: true,
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      lenis.destroy();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
    window.scrollTo({ top, behavior: "smooth" });
    setMenuOpen(false);
  }, []);

  const NAV_LINKS = ["home", "how-it-works", "categories", "why-us"];

  return (
    <div className="zt-root">
      {/* ── NAVBAR ─────────────────────────────── */}
      <nav className={`zt-nav${scrolled ? " zt-nav--scrolled" : ""}`}>
        <div className="zt-nav__inner">
          <span
            className="zt-logo"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Zo<span>tato</span>
          </span>

          <ul className={`zt-nav__links${menuOpen ? " open" : ""}`}>
            {NAV_LINKS.map((id) => (
              <li key={id}>
                <button onClick={() => scrollTo(id)}>
                  {id
                    .replace(/-/g, " ")
                    .replace(/\b\w/g, (c) => c.toUpperCase())}
                </button>
              </li>
            ))}
            <li>
              <Link to={"/user/contact"}>
                <button>Contact</button>
              </Link>
            </li>
            <li>
              <Link to={"/games"}>
                <button>Games</button>
              </Link>
            </li>
          </ul>

          <div className="zt-nav__actions">
            <Link to="/user/register">
              <button className="zt-btn zt-btn--outline">
                Register as User
              </button>
            </Link>
            <Link to="/partner/register">
              <button className="zt-btn zt-btn--solid">
                Register as Partner
              </button>
            </Link>
          </div>

          <button
            className="zt-hamburger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {menuOpen && (
          <div className="zt-mobile-menu">
            {NAV_LINKS.map((id) => (
              <button key={id} onClick={() => scrollTo(id)}>
                {id.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
              </button>
            ))}
            <Link to="/user/contact">
              <button>Help &amp; Support</button>
            </Link>
            <Link to="/games">
              <button>Games</button>
            </Link>
            <div className="zt-mobile-menu__btns">
              <Link to="/user/register">
                <button className="zt-btn zt-btn--solid">
                  Register as User
                </button>
              </Link>
              <Link to="/user/login">
                <button className="zt-btn zt-btn--outline">
                  Login as User
                </button>
              </Link>
              <Link to="/partner/register">
                <button className="zt-btn zt-btn--solid">
                  Register as Partner
                </button>
              </Link>
              <Link to="/partner/login">
                <button className="zt-btn zt-btn--solid">
                  Login as Partner
                </button>
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* ── HERO ───────────────────────────────── */}
      <section id="home" className="zt-hero">
        <div className="zt-hero__text">
          <span className="zt-eyebrow reveal">
            — Fast. Fresh. At your door.
          </span>
          <h1 className="reveal delay-1">
            Hungry?
            <br />
            <em>Zotato</em>
            <br />
            handles it.
          </h1>
          <p className="zt-hero__sub reveal delay-2">
            Order from thousands of restaurants around you — delivered hot in
            under 30 minutes, guaranteed.
          </p>
          <div className="zt-hero__cta reveal delay-3">
            <Link to="/user/register">
              <button className="zt-btn zt-btn--solid zt-btn--lg">
                Order Now
              </button>
            </Link>
            <button
              className="zt-btn zt-btn--ghost zt-btn--lg"
              onClick={() => scrollTo("how-it-works")}
            >
              See How It Works
            </button>
          </div>

          <div className="zt-hero__badge reveal delay-4">
            <div>
              <span className="zt-hero__stars">★★★★★</span>
              <strong className="zt-hero__badge-text">
                <strong>4.8 / 5</strong>
              </strong>
            </div>
            <p className="zt-hero__badge-text">
              Rated by over 2 million customers across India
            </p>
          </div>
        </div>

        <div className="phone-wrap reveal-right delay-2">
          <div className="phone-shell">
            <div className="phone-notch" />
            <div className="phone-screen">
              <div className="phone-app-bar">
                <div className="phone-app-logo">
                  Zo<span>tato</span>
                </div>
                <div className="phone-app-tag">LIVE</div>
              </div>
              <div className="phone-canvas-wrap">
                <PizzaCanvas />
              </div>
              <div className="phone-card">
                <div className="phone-card__info">
                  <span className="phone-card__name">Margherita Pizza</span>
                  <span className="phone-card__price">₹299</span>
                </div>
                <button className="phone-card__btn">ORDER</button>
              </div>
              <div className="phone-home-bar" />
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE TICKER ─────────────────────── */}
      <MarqueeTicker />

      {/* ── STATS STRIP ────────────────────────── */}
      <div className="zt-stats-strip">
        {[
          { raw: "50K+", label: "Restaurant Partners" },
          { raw: "2M+", label: "Happy Customers" },
          { raw: "30 m", label: "Average Delivery" },
          { raw: "4.8★", label: "App Store Rating" },
        ].map(({ raw, label }, i) => (
          <div key={label} className={`zt-stat reveal delay-${i + 1}`}>
            <span className="zt-stat__num">
              <AnimatedCounter target={raw} />
            </span>
            <span className="zt-stat__label">{label}</span>
          </div>
        ))}
      </div>

      {/* ── HOW IT WORKS ───────────────────────── */}
      <section id="how-it-works" className="zt-section zt-how">
        <div className="zt-how__inner">
          <div className="zt-section__header reveal">
            <span className="zt-eyebrow">Simple process</span>
            <h2>From craving to doorstep</h2>
          </div>

          <div className="zt-how__steps">
            {[
              {
                num: "01",
                icon: "📍",
                title: "Set your location",
                desc: "Tell us where you are and we'll surface every restaurant nearby in seconds.",
              },
              {
                num: "02",
                icon: "🍕",
                title: "Pick what you love",
                desc: "Browse menus, read verified reviews, and build your perfect order your way.",
              },
              {
                num: "03",
                icon: "💳",
                title: "Pay in a tap",
                desc: "UPI, card, wallet, or cash — checkout is instant, encrypted, and secure.",
              },
              {
                num: "04",
                icon: "🛵",
                title: "Track it live",
                desc: "Watch your delivery travel in real time, minute by minute, straight to you.",
              },
            ].map((s, i) => (
              <div key={i} className={`zt-step reveal delay-${i + 1}`}>
                <span className="zt-step__num">{s.num}</span>
                <span className="zt-step__icon">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ─────────────────────────── */}
      <section id="categories" className="zt-section zt-categories">
        <div className="zt-cat__inner">
          <div className="zt-section__header center reveal">
            <span className="zt-eyebrow">Explore</span>
            <h2 className="text-gray-200">What are you craving?</h2>
          </div>

          <div className="zt-cat__grid">
            {categories.map((c, i) => (
              <button
                key={c.name}
                className={`zt-cat-card reveal delay-${(i % 4) + 1}`}
              >
                <img
                  src={c.img}
                  alt={c.name}
                  className="zt-cat-card__img"
                  loading="lazy"
                />
                <span className="zt-cat-card__name">{c.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US ─────────────────────────────── */}
      <section id="why-us" className="zt-section zt-why">
        <div className="zt-why__inner">
          <div className="zt-section__header reveal">
            <span className="zt-eyebrow">Why Zotato</span>
            <h2>
              Built for food lovers,
              <br />
              not investors.
            </h2>
          </div>

          <div className="zt-why__grid">
            {[
              {
                icon: "⚡",
                title: "Lightning Delivery",
                desc: "Our logistics network is optimised so your food arrives hot, every single time.",
              },
              {
                icon: "🔒",
                title: "Safe & Hygienic",
                desc: "Every partner restaurant is independently verified and rated for cleanliness.",
              },
              {
                icon: "🎁",
                title: "Exclusive Deals",
                desc: "Daily offers and loyalty rewards that genuinely reduce what you pay per order.",
              },
              {
                icon: "🤝",
                title: "Partner Support",
                desc: "Restaurants get live dashboards, analytics, and 24 / 7 dedicated support.",
              },
              {
                icon: "🌍",
                title: "Local First",
                desc: "We actively surface local restaurants — great food strengthens great communities.",
              },
              {
                icon: "💬",
                title: "Live Chat Help",
                desc: "Questions about your order? A real human responds in under 2 minutes.",
              },
            ].map((w, i) => (
              <div
                key={w.title}
                className={`zt-why-card reveal delay-${(i % 3) + 1}`}
              >
                <span className="zt-why-card__icon">{w.icon}</span>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ────────────────────────────── */}
      <section className="zt-section zt-reviews">
        <div className="zt-section__header center reveal">
          <span className="zt-eyebrow">Loved by millions</span>
          <h2>What our customers say</h2>
        </div>
        <ReviewsCarousel />
      </section>

      {/* ── PARTNER BANNER ─────────────────────── */}
      <section className="zt-partner-banner">
        <div className="zt-partner-banner__inner">
          <div className="reveal-left">
            <h2>Own a restaurant?</h2>
            <p>
              Join 50,000+ partners already growing their business with Zotato.
            </p>
          </div>
          <Link to="/partner/register">
            <button className="zt-btn zt-btn--solid zt-btn--lg reveal-right delay-1">
              Become a Partner →
            </button>
          </Link>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────── */}
      <footer className="zt-footer">
        <div className="zt-footer__top">
          <div className="zt-footer__brand">
            <span className="zt-logo">
              Zo<span>tato</span>
            </span>
            <p>
              Delivering happiness,
              <br />
              one meal at a time.
            </p>
          </div>

          <div className="zt-footer__links">
            {[
              {
                head: "Company",
                links: ["About Us", "Careers", "Blog", "Press"],
              },
              {
                head: "For Users",
                links: ["How It Works", "Zotato Pro", "Gift Cards", "Safety"],
              },
              {
                head: "For Partners",
                links: [
                  "Partner Portal",
                  "Add Restaurant",
                  "Advertise",
                  "Analytics",
                ],
              },
              {
                head: "Games",
                links: [
                  { name: "Who Pays The Bill", path: "/games/whopaysthebill" },
                  { name: "Food Roulette", path: "/games/foodroulette" },
                  { name: "Love Calculator", path: "/games/lovecalculator" },
                  { name: "Lucky Draw", path: "/games/luckydraw" },
                  { name: "Reaction Speed", path: "/games/reactionspeed" },
                ],
              },
            ].map(({ head, links }) => (
              <div key={head} className="zt-footer__col">
                <h4>{head}</h4>
                {links.map((l) =>
                  typeof l === "string" ? (
                    <a key={l} href="#">
                      {l}
                    </a>
                  ) : (
                    <Link
                      key={l.path}
                      to={l.path}
                      style={{ textDecoration: "none" }}
                    >
                      {l.name}
                    </Link>
                  ),
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="zt-footer__bottom">
          <span>
            © {new Date().getFullYear()} Zotato Technologies Pvt. Ltd.
          </span>
          <div className="zt-footer__socials">
            <a
              href="https://www.linkedin.com/in/moulik-sharma-106b1332a"
              target="_blank"
              rel="noopener noreferrer"
              className="zt-social-icon"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=mouliksharma618@gmail.com"
              className="zt-social-icon"
            >
              <FaEnvelope />
            </a>

            <a
              href="https://wa.me/917852091119"
              target="_blank"
              rel="noopener noreferrer"
              className="zt-social-icon"
            >
              <FaWhatsapp />
            </a>

            <a
              href="https://github.com/Mouliksharma1"
              target="_blank"
              rel="noopener noreferrer"
              className="zt-social-icon"
            >
              <FaGithub />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
