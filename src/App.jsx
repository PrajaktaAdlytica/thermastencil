import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  createContext,
  useContext,
} from "react";
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useParams,
} from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CaretDown,
  CaretRight,
  List,
  X,
  FileText,
  Stack,
  Cube,
  ChartLine,
  GridFour,
  Check,
  Warning,
  Clock,
  Play,
  Pause,
  ArrowClockwise,
  DownloadSimple,
  EnvelopeSimple,
  ShieldCheck,
  UserCircle,
  CornersOut,
  MagnifyingGlass,
  MapTrifold,
  Quotes,
  CheckCircle,
} from "@phosphor-icons/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { modules, solutions, faqs, marketSources } from "./data";
import { company, priceLabel } from "./company";
import { DataChart } from "./Charts";
import { track } from "./analytics";
import { Demo, DemoCase, BuyerAccount } from "./Demo";
gsap.registerPlugin(ScrollTrigger);
const MotionContext = createContext({ reduced: false });
const icons = {
  library: Stack,
  review: GridFour,
  planner: ChartLine,
  record: FileText,
};
export const DemoLabel = () => (
  <span className="demo-label">DEMO · SIMULATED DATA</span>
);
export function Button({
  to,
  children,
  secondary = false,
  light = false,
  className = "",
  onClick,
  ...rest
}) {
  const cls = `button ${secondary ? "button-secondary" : ""} ${light ? "button-light" : ""} ${className}`;
  return to ? (
    <Link className={cls} to={to} onClick={onClick} {...rest}>
      {children}
    </Link>
  ) : (
    <button className={cls} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
export function Eyebrow({ children }) {
  return (
    <div className="eyebrow">
      <CornersOut size={16} weight="light" />
      {children}
    </div>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
}) {
  return (
    <div className={`section-heading ${center ? "center" : ""}`} data-reveal>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
export function Brand({ inverse = false }) {
  return (
    <Link to="/" className="brand" aria-label="ThermaStencil home">
      <img
        className="brand-lockup"
        src={`/brand/logo-horizontal-${inverse ? "cream" : "mocha"}.svg`}
        alt="ThermaStencil"
        width="600"
        height="110"
      />
    </Link>
  );
}
function CompanyContact({ dark = false }) {
  return (
    <div className={`company-contact ${dark ? "on-dark" : ""}`}>
      <span className="label">THERMASTENCIL · CZECHIA</span>
      <address>{company.address}</address>
      <span className="contact-email" aria-disabled="true">
        {company.email}
      </span>
    </div>
  );
}
function FundingAnnouncement() {
  return (
    <aside className="funding-announcement" aria-label="Funding announcement">
      <span className="funding-badge">
        <CornersOut size={17} aria-hidden="true" /> COMPANY NEWS
      </span>
      <Link to={company.funding.articlePath}>
        <strong>USD 775,000 from RedQueen Fund</strong>
        <span>
          <time dateTime={company.funding.date}>
            {company.funding.dateLabel}
          </time>{" "}
          · Read the announcement <ArrowUpRight size={15} aria-hidden="true" />
        </span>
      </Link>
    </aside>
  );
}
function NewsPage({ article = false }) {
  return (
    <>
      <section className="page-hero news-hero">
        <div>
          <Eyebrow>
            {article ? "FUNDING ANNOUNCEMENT" : "THERMASTENCIL NEWS"}
          </Eyebrow>
          <h1>
            {article ? (
              <>
                ThermaStencil receives
                <br />
                USD 775,000 from
                <br />
                RedQueen Fund.
              </>
            ) : (
              <>
                The next chapter
                <br />
                in the evidence trail.
              </>
            )}
          </h1>
          <p>
            {article
              ? "Supporting a focused approach to reviewing prior chamber-test evidence when cold-chain packaging changes."
              : "Company announcements from ThermaStencil, based in Czechia."}
          </p>
          <div className="news-meta">
            <time dateTime={company.funding.date}>
              {company.funding.dateLabel}
            </time>
            <span>Praha, Czechia</span>
            <span>Company announcement</span>
          </div>
        </div>
        <div className="news-funding-card">
          <CornersOut size={36} weight="light" />
          <span className="label">REDQUEEN FUND · THERMASTENCIL</span>
          <strong>775,000</strong>
          <span className="funding-unit">USD investment</span>
          <img src="/brand/mark-cream.svg" alt="" width="60" height="60" />
        </div>
      </section>
      {article ? (
        <article className="news-article narrow section-pad prose">
          <p className="news-lede">
            ThermaStencil announces USD 775,000 in funding from{" "}
            <a
              href={company.funding.investorUrl}
              target="_blank"
              rel="noreferrer"
            >
              RedQueen Fund
            </a>
            , with an announcement date of 9 July 2026.
          </p>
          <p>
            Based in Praha, Czechia, ThermaStencil focuses on a specific
            packaging engineering question: when a packout changes, which
            previous chamber tests may still inform the next test decision?
          </p>
          <h2>A clearer view of existing evidence.</h2>
          <p>
            A changed insert, payload or temperature profile can leave
            validation teams with evidence that is relevant in some respects and
            incomplete in others. ThermaStencil brings the proposed
            configuration, historical conditions and source references into one
            review. It keeps differences and missing evidence visible alongside
            an AI-supported suggestion.
          </p>
          <h2>Four products around one review.</h2>
          <p>
            The product suite comprises Thermal Test Library, Test Coverage
            Review, Chamber Test Planner and Qualification Record. Test Coverage
            Review is the entry point for a scoped evaluation with a packaging
            validation team or test lab.
          </p>
          <p>
            The public walkthrough follows a fictional insert change. An earlier
            chamber run matches the payload, while a warm-weather condition has
            no matching evidence. A reviewer can inspect the source, record a
            local decision and assign an open condition to a draft plan.
          </p>
          <h2>The engineer retains the decision.</h2>
          <p>
            AI-supported evidence review does not qualify packaging. The
            validation engineer decides what evidence applies, what needs
            physical testing and whether qualification can be approved. Public
            examples use simulated records and do not represent measured
            customer outcomes.
          </p>
          <h2>About RedQueen Fund</h2>
          <p>
            Learn about the investor at{" "}
            <a
              href={company.funding.investorUrl}
              target="_blank"
              rel="noreferrer"
            >
              redqueenfund.com <ArrowUpRight size={14} />
            </a>
            .
          </p>
          <h2>Company information</h2>
          <CompanyContact />
          <div className="actions">
            <Button to="/demo">
              Inspect the fictional case <ArrowUpRight size={16} />
            </Button>
            <Button to="/pilot" secondary>
              Discuss an evaluation
            </Button>
          </div>
        </article>
      ) : (
        <section className="section-pad news-list">
          <Link className="news-story-card" to={company.funding.articlePath}>
            <div>
              <span className="label">
                FUNDING · {company.funding.dateLabel}
              </span>
              <h2>ThermaStencil receives USD 775,000 from RedQueen Fund.</h2>
              <p>A company announcement from Praha, Czechia.</p>
              <span className="text-link">
                Read the full announcement <ArrowUpRight size={18} />
              </span>
            </div>
            <img
              src="/assets/source-folio.webp"
              alt="ThermaStencil evidence folio"
            />
          </Link>
        </section>
      )}
    </>
  );
}
function Header() {
  const [open, setOpen] = useState(null),
    [mobile, setMobile] = useState(false);
  const location = useLocation();
  const ref = useRef();
  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [location.pathname]);
  useEffect(() => {
    function esc(e) {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    }
    function outside(e) {
      if (!ref.current?.contains(e.target)) setOpen(null);
    }
    document.addEventListener("keydown", esc);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", esc);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);
  return (
    <header className="header" ref={ref}>
      <div className="nav-wrap">
        <Brand />
        <nav
          aria-label="Main navigation"
          className={mobile ? "nav-main is-open" : "nav-main"}
        >
          <button
            aria-expanded={open === "products"}
            aria-controls="products-menu"
            onClick={() => setOpen(open === "products" ? null : "products")}
          >
            Products <CaretDown size={12} />
          </button>
          <button
            aria-expanded={open === "solutions"}
            aria-controls="solutions-menu"
            onClick={() => setOpen(open === "solutions" ? null : "solutions")}
          >
            Solutions <CaretDown size={12} />
          </button>
          <NavLink to="/how-it-works">How it works</NavLink>
          <NavLink to="/pricing">Pricing</NavLink>
          <button
            aria-expanded={open === "resources"}
            aria-controls="resources-menu"
            onClick={() => setOpen(open === "resources" ? null : "resources")}
          >
            Resources <CaretDown size={12} />
          </button>
          <Link to="/sign-in" className="mobile-only">
            Sign in
          </Link>
        </nav>
        <div className="nav-actions">
          <Link to="/sign-in" className="sign-in-link">
            Sign in
          </Link>
          <Button to="/demo" secondary>
            Explore demo
          </Button>
          <Button
            to="/pilot"
            onClick={() => track("pilot_cta", { entry: "navigation" })}
          >
            Request a pilot
          </Button>
        </div>
        <button
          className="menu-toggle"
          aria-label={mobile ? "Close navigation" : "Open navigation"}
          aria-expanded={mobile}
          onClick={() => {
            setMobile(!mobile);
            setOpen(null);
          }}
        >
          {mobile ? <X size={25} /> : <List size={25} />}
        </button>
      </div>
      {open && (
        <div className="mega-menu" id={`${open}-menu`}>
          <div className="mega-inner">
            {open === "products" ? (
              <>
                <div className="mega-intro">
                  <span className="label">THE PROPOSED SUITE</span>
                  <h3>
                    One change.
                    <br />
                    An evidence history.
                  </h3>
                  <Link to="/platform" className="text-link">
                    Explore the platform <ArrowRight />
                  </Link>
                </div>
                <div className="mega-links">
                  {modules.map((m) => {
                    const Icon = icons[m.icon];
                    return (
                      <Link key={m.slug} to={`/products/${m.slug}`}>
                        <Icon size={24} weight="light" />
                        <div>
                          <strong>{m.name}</strong>
                          <span>{m.short}</span>
                        </div>
                        <ArrowUpRight size={17} />
                      </Link>
                    );
                  })}
                </div>
              </>
            ) : open === "solutions" ? (
              <>
                <div className="mega-intro">
                  <span className="label">THE NEXT PACKAGING DECISION</span>
                  <h3>
                    Built around
                    <br />
                    your review.
                  </h3>
                </div>
                <div className="mega-links">
                  {solutions.map((s) => (
                    <Link key={s.slug} to={`/solutions/${s.slug}`}>
                      <Cube size={24} weight="light" />
                      <div>
                        <strong>{s.name}</strong>
                        <span>{s.challenge}</span>
                      </div>
                      <ArrowUpRight size={17} />
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="mega-intro">
                  <span className="label">INSPECT THE THINKING</span>
                  <h3>
                    Sources, scope
                    <br />
                    and review.
                  </h3>
                </div>
                <div className="mega-links resource-links">
                  {[
                    [
                      "Evidence review method",
                      "/resources/evidence-review-method",
                    ],
                    ["Evaluation scorecard", "/resources/evaluation-scorecard"],
                    ["Market sources", "/resources/sources"],
                    ["Data and review", "/data-and-review"],
                    ["About ThermaStencil", "/about"],
                    ["Engineering feedback", "/feedback"],
                    ["Contact", "/contact"],
                  ].map(([name, to]) => (
                    <Link key={to} to={to}>
                      <FileText size={22} weight="light" />
                      <strong>{name}</strong>
                      <ArrowUpRight size={17} />
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
function Footer() {
  const { reduced, setReduced } = useContext(MotionContext);
  return (
    <footer className="footer footer-redesign">
      <div className="footer-invitation" data-reveal>
        <div>
          <Eyebrow>THE NEXT CHAPTER</Eyebrow>
          <h2>
            Every change deserves
            <br />a closer look.
          </h2>
          <p>
            Start with one packout family.
            <br />
            Keep the evidence and the decision together.
          </p>
          <div className="actions">
            <Button to="/pilot">
              Discuss your evaluation <ArrowUpRight size={18} />
            </Button>
            <Link to="/demo" className="text-link">
              Inspect the fictional case <ArrowRight size={18} />
            </Link>
          </div>
        </div>
        <div className="footer-art" aria-hidden="true">
          <img src="/assets/source-folio.webp" alt="" loading="lazy" />
          <div className="footer-art-caption">
            <CornersOut size={22} />
            <span>
              ONE CHANGE.
              <br />A TRACEABLE NEXT STEP.
            </span>
          </div>
        </div>
      </div>
      <div className="footer-top">
        <div className="footer-positioning">
          <Brand inverse />
          <p>
            AI-assisted evidence review
            <br />
            for cold-chain packaging changes.
          </p>
          <CompanyContact dark />
          <Link className="footer-access" to="/sign-in">
            <UserCircle size={19} /> Workspace sign in{" "}
            <ArrowUpRight size={15} />
          </Link>
        </div>
        <nav aria-label="Footer products">
          <h4>
            <Stack size={17} /> Products
          </h4>
          <Link to="/platform">Platform overview</Link>
          {modules.map((m) => (
            <Link key={m.slug} to={"/products/" + m.slug}>
              {m.name}
            </Link>
          ))}
        </nav>
        <nav aria-label="Footer workflows">
          <h4>
            <Cube size={17} /> Workflows
          </h4>
          {solutions.map((m) => (
            <Link key={m.slug} to={"/solutions/" + m.slug}>
              {m.name}
            </Link>
          ))}
          <Link to="/how-it-works">How it works</Link>
          <Link to="/pricing">Pricing & scope</Link>
        </nav>
        <nav aria-label="Footer resources">
          <h4>
            <FileText size={17} /> Resources
          </h4>
          <Link to="/resources/evidence-review-method">
            Evidence review method
          </Link>
          <Link to="/resources/evaluation-scorecard">Evaluation scorecard</Link>
          <Link to="/resources/sources">Market sources</Link>
          <Link to="/feedback">Engineering feedback</Link>
          <Link to="/about">About ThermaStencil</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/news">News & press</Link>
        </nav>
      </div>
      <div className="footer-wordmark" aria-hidden="true">
        ThermaStencil
        <span>
          <CornersOut weight="thin" />
        </span>
      </div>
      <div className="footer-bottom">
        <span>© 2026 ThermaStencil concept preview</span>
        <div>
          <Link to="/data-and-review">Data & review</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/accessibility">Accessibility</Link>
          <button
            className="motion-preference"
            onClick={() => setReduced((v) => !v)}
          >
            {reduced ? "Enable motion" : "Reduce motion"}
          </button>
        </div>
      </div>
      <p className="footer-boundary">
        The engineer determines what requires testing. This preview does not
        qualify packaging.
      </p>
    </footer>
  );
}
function StencilDetails() {
  const { pathname } = useLocation();
  useEffect(() => {
    const sections = document.querySelectorAll("main > section,main > .hero");
    sections.forEach((el, i) => (el.dataset.textureChapter = String(i % 4)));
  }, [pathname]);
  return null;
}
function MotionSystem({ children }) {
  const { pathname, key } = useLocation();
  const lenisRef = useRef(null);
  const [reduced, setReduced] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(mq.matches);
    mq.addEventListener("change", change);
    return () => mq.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      anchors: true,
    });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);
  useLayoutEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, key]);
  useLayoutEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-reveal]").forEach((el, i) => {
        gsap.from(el, {
          x:
            (i % 3 === 1 ? -1 : i % 3 === 2 ? 1 : 0) *
            (window.innerWidth < 700 ? 14 : 35),
          y: i % 3 === 0 ? 40 : 15,
          autoAlpha: 0,
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 94%", once: true },
        });
      });
      gsap.utils.toArray("[data-stagger]").forEach((el) =>
        gsap.from(el.children, {
          y: 28,
          autoAlpha: 0,
          stagger: 0.09,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 94%", once: true },
        }),
      );
    });
    const disposers = [];
    if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
      document.querySelectorAll(".hero-scene").forEach((el) => {
        const move = (e) => {
          const r = el.getBoundingClientRect();
          gsap.to(el, {
            rotationY: ((e.clientX - r.left) / r.width - 0.5) * 5,
            rotationX: ((e.clientY - r.top) / r.height - 0.5) * -4,
            transformPerspective: 1200,
            duration: 0.8,
            ease: "power2.out",
          });
        };
        const leave = () =>
          gsap.to(el, {
            rotationX: 0,
            rotationY: 0,
            duration: 1,
            ease: "power3.out",
          });
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        disposers.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
          gsap.killTweensOf(el);
          gsap.set(el, { rotationX: 0, rotationY: 0 });
        });
      });
    }
    const handle = setTimeout(() => ScrollTrigger.refresh(), 500);
    return () => {
      clearTimeout(handle);
      disposers.forEach((fn) => fn());
      ctx.revert();
    };
  }, [pathname, key, reduced]);
  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? "reduced" : "full";
    window.dispatchEvent(
      new CustomEvent("thermastencil:motion", { detail: reduced }),
    );
  }, [reduced]);
  useEffect(() => {
    const title =
      pathname === company.funding.articlePath
        ? "ThermaStencil receives USD 775,000 from RedQueen Fund"
        : pathname === "/news"
          ? "News & press · ThermaStencil"
          : pathname === "/"
            ? "ThermaStencil — See what prior chamber tests cover"
            : `${pathname.includes("demo") ? "Fictional Test Coverage Review" : pathname.split("/").filter(Boolean).pop()?.replaceAll("-", " ") || "ThermaStencil"} · ThermaStencil`;
    document.title = title;
  }, [pathname]);
  return (
    <MotionContext.Provider value={{ reduced, setReduced }}>
      {children}
    </MotionContext.Provider>
  );
}
function Hero() {
  const ref = useRef(),
    timeline = useRef();
  const { reduced } = useContext(MotionContext);
  const [playing, setPlaying] = useState(!reduced);
  const [entryDone, setEntryDone] = useState(reduced);
  useLayoutEffect(() => {
    if (reduced) {
      setPlaying(false);
      setEntryDone(true);
      return;
    }
    setEntryDone(false);
    setPlaying(true);
    const ctx = gsap.context(() => {
      timeline.current = gsap
        .timeline({
          onComplete: () => {
            setPlaying(false);
            setEntryDone(true);
          },
        })
        .from(".hero-kicker", { autoAlpha: 0, x: -20, duration: 0.5 })
        .from(
          ".hero-line",
          { yPercent: 110, stagger: 0.1, duration: 1.05, ease: "power3.out" },
          0.12,
        )
        .from(
          ".hero-art",
          {
            clipPath: "inset(0 50% 0 50%)",
            scale: 1.08,
            autoAlpha: 0,
            duration: 1.7,
            ease: "power3.inOut",
          },
          0.15,
        )
        .from(
          ".hero-support",
          { y: 25, autoAlpha: 0, stagger: 0.12, duration: 0.7 },
          0.8,
        )
        .from(
          ".hero-source",
          {
            x: 60,
            autoAlpha: 0,
            rotation: 4,
            duration: 0.85,
            ease: "power2.out",
          },
          1.2,
        )
        .from(
          ".hero-gap",
          {
            x: 60,
            autoAlpha: 0,
            rotation: -3,
            duration: 0.85,
            ease: "power2.out",
          },
          1.5,
        )
        .from(".hero-version", { y: 35, autoAlpha: 0, duration: 0.65 }, 1.75);
      gsap.to(".hero-art", {
        y: 60,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [reduced]);
  const toggle = () => {
    if (!timeline.current) return;
    if (playing) {
      timeline.current.pause();
      setPlaying(false);
    } else {
      if (timeline.current.progress() === 1) {
        setEntryDone(false);
        timeline.current.restart();
      } else timeline.current.play();
      setPlaying(true);
    }
  };
  return (
    <section className="hero" ref={ref}>
      <div className="hero-copy">
        <div className="hero-kicker">
          <span className="label">AI-ASSISTED PACKAGING EVIDENCE</span>
          <span className="stage-tag">Concept preview</span>
        </div>
        <h1 aria-label="See what prior chamber tests cover when a packout changes.">
          {[
            "See what prior",
            "chamber tests",
            "cover when a",
            "packout changes.",
          ].map((t) => (
            <span className="hero-line-mask" aria-hidden="true" key={t}>
              <span className="hero-line">{t}</span>
            </span>
          ))}
        </h1>
        <p className="hero-support">
          Compare the change with previous test evidence.
          <br className="desktop-only" /> See what may apply and what still
          needs review.
        </p>
        <div className="hero-support actions">
          <Button
            to="/demo"
            onClick={() =>
              track("demo_start", { entry: "hero", scenario: "insert-change" })
            }
          >
            Explore the fictional case <ArrowUpRight size={17} />
          </Button>
          <Link
            to="/pilot"
            className="text-link"
            onClick={() => track("pilot_cta", { entry: "hero" })}
          >
            Request a pilot <ArrowRight size={17} />
          </Link>
        </div>
        <div className="hero-support hero-footnote">
          <span>One packout family.</span>
          <span>Sources you can inspect.</span>
          <span>Your engineer's decision.</span>
        </div>
      </div>
      <div className="hero-scene">
        <img
          className="hero-art"
          src="/assets/hero-stencil.webp"
          alt="An exploded cold-chain packout framed by mint, dusty rose and lavender stencil plates"
          fetchPriority="high"
          width="1344"
          height="1152"
        />
        <div className="stencil-card hero-source">
          <span className="label">THE PRIOR RUN</span>
          <strong>RPT-042</strong>
          <span className="meta">18. 8. 2026</span>
          <hr />
          <p>
            Payload matches
            <br />
            <b>Previous insert IN-A</b>
          </p>
        </div>
        <div className="stencil-card hero-gap lavender">
          <span className="label">THE WARM PROFILE</span>
          <strong>
            No matching
            <br />
            evidence
          </strong>
          <span className="meta">AMB-W02 · Open</span>
        </div>
        <span className="hero-version">
          SV-12{" "}
          <span>
            Rev 03 <ArrowRight size={13} /> Rev 04
          </span>
        </span>
      </div>
      <div className="hero-bottom">
        <span className="label">
          <CornersOut size={16} /> A NEW VIEW OF THE EVIDENCE
        </span>
        {!reduced && (
          <div className="motion-controls">
            <button
              onClick={toggle}
              aria-label={
                playing
                  ? "Pause hero animation"
                  : !entryDone
                    ? "Resume hero animation"
                    : "Replay hero animation"
              }
            >
              {playing ? <Pause size={14} /> : <Play size={14} />}{" "}
              {playing ? "Pause" : !entryDone ? "Resume entry" : "Replay entry"}
            </button>
            {!entryDone && (
              <button
                onClick={() => {
                  timeline.current?.progress(1);
                  setPlaying(false);
                  setEntryDone(true);
                }}
              >
                Skip entry
              </button>
            )}
          </div>
        )}
        <span className="label scroll-cue">
          SCROLL TO INSPECT <ArrowRight size={15} />
        </span>
      </div>
    </section>
  );
}
function InsertCompare() {
  return (
    <section className="insert-section section-pad">
      <div className="insert-copy" data-reveal>
        <Eyebrow>THE CHANGE</Eyebrow>
        <h2>
          One insert changed.
          <br />
          What still applies?
        </h2>
        <p>
          The payload matches the prior run.
          <br />
          The insert is different.
        </p>
        <Link to="/products/test-coverage-review" className="text-link">
          Look closer at the comparison <ArrowRight size={17} />
        </Link>
      </div>
      <div className="insert-visual" data-reveal>
        <img
          src="/assets/insert-pair.webp"
          alt="Previous cream insert and proposed dusty rose insert, each with different die-cut apertures"
          loading="lazy"
          width="1536"
          height="1024"
        />
        <div className="insert-labels">
          <span>
            <b>IN-A</b>Previous · Rev 03
          </span>
          <ArrowRight size={23} />
          <span>
            <b>IN-B</b>Proposed · Rev 04
          </span>
        </div>
      </div>
      <div className="condition-pair" data-stagger>
        <div className="stencil-card">
          <span className="label">PAYLOAD</span>
          <strong>Same.</strong>
          <span className="meta">PL-04 · 4 kg</span>
        </div>
        <div className="stencil-card peach">
          <span className="label">INSERT</span>
          <strong>Changed.</strong>
          <span className="meta">Engineering assessment open</span>
        </div>
      </div>
    </section>
  );
}
const storyCopy = [
  [
    "Start with the change.",
    "SV-12 moves from Rev 03 to Rev 04. The insert changes from IN-A to IN-B. The payload remains PL-04.",
  ],
  [
    "Find the prior run.",
    "RPT-042 matches the payload. It tested the previous insert with profile AMB-M01. That context is useful, but limited.",
  ],
  [
    "Expose the open condition.",
    "No matching AMB-W02 warm-profile evidence exists in this fictional record set. The insert relevance also needs assessment.",
  ],
  [
    "Keep the decision with the engineer.",
    "Inspect the original source, record a reasoned decision and assign the open condition to a draft plan.",
  ],
];
function EvidenceStory() {
  const root = useRef(),
    [step, setStep] = useState(0);
  const { reduced } = useContext(MotionContext);
  useLayoutEffect(() => {
    if (reduced) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1000px)", () => {
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top 72px",
        end: "+=1100",
        pin: root.current.querySelector(".story-inner"),
        pinSpacing: true,
        onUpdate: (self) => setStep(Math.min(3, Math.floor(self.progress * 4))),
      });
      return () => st.kill();
    });
    return () => mm.revert();
  }, [reduced]);
  return (
    <section className="evidence-story" ref={root}>
      <div className="story-inner section-pad">
        <div className="story-head">
          <Eyebrow>THE EVIDENCE TRAIL</Eyebrow>
          <h2>
            Reveal the evidence.
            <br />
            Keep the gap visible.
          </h2>
          <p>
            Every suggested match has a source.
            <br />
            Every unresolved condition stays in view.
          </p>
          <DemoLabel />
        </div>
        <div className="story-work">
          <div
            className="story-tabs"
            role="tablist"
            aria-label="Evidence story chapters"
          >
            {["The change", "Prior run", "The gap", "Your decision"].map(
              (t, i) => (
                <button
                  role="tab"
                  aria-selected={i === step}
                  aria-controls="story-panel"
                  id={`story-tab-${i}`}
                  key={t}
                  onClick={() => setStep(i)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                      e.preventDefault();
                      const next = (i + (e.key === "ArrowRight" ? 1 : 3)) % 4;
                      setStep(next);
                      document.getElementById("story-tab-" + next)?.focus();
                    }
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                  <span>{t}</span>
                </button>
              ),
            )}
          </div>
          <div className="story-map">
            <DataChart kind="graph" dark step={step} height={260} />
          </div>
          <div
            className="story-detail"
            role="tabpanel"
            id="story-panel"
            aria-labelledby={`story-tab-${step}`}
          >
            <span className="label">
              {
                [
                  "CONFIGURATION DIFF",
                  "SOURCE RPT-042 · 18 AUG 2026",
                  "UNRESOLVED · AMB-W02",
                  "REVIEW REQUIRED",
                ][step]
              }
            </span>
            <h3>{storyCopy[step][0]}</h3>
            <p>{storyCopy[step][1]}</p>
            <Link to="/demo/cases/CR-014" className="text-link light-link">
              Inspect the complete case <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
export function ModuleVisual({ m, large = false }) {
  return (
    <div className={`module-visual ${m.color} ${large ? "large" : ""}`}>
      {m.icon === "library" ? (
        <img
          src="/assets/source-folio.webp"
          alt="Indexed source report folio"
          loading="lazy"
        />
      ) : m.icon === "review" ? (
        <>
          <img
            src="/assets/insert-pair.webp"
            alt="Previous and proposed packaging inserts"
            loading="lazy"
          />
          <div className="mini-tags">
            <span>IN-A</span>
            <ArrowRight size={15} />
            <span>IN-B</span>
          </div>
        </>
      ) : m.icon === "planner" ? (
        <div className="mini-plan">
          <span className="label">TEST PLAN · DRAFT</span>
          <div>
            <span>Condition</span>
            <span>State</span>
          </div>
          <div>
            <b>AMB-W02</b>
            <span>Open</span>
          </div>
          <div>
            <b>Insert IN-B</b>
            <span>Review</span>
          </div>
          <small>Owner assigned · Not executed</small>
        </div>
      ) : (
        <div className="mini-record">
          <FileText size={28} weight="light" />
          <b>SV-12 · Rev 04</b>
          <span>Evidence record</span>
          <hr />
          <div>
            <span>Source</span>
            <strong>RPT-042</strong>
          </div>
          <div>
            <span>Warm profile</span>
            <strong>Open</strong>
          </div>
          <small>Unresolved conditions retained</small>
        </div>
      )}
    </div>
  );
}
function ProductSuite() {
  const scroll = useRef();
  return (
    <section className="suite-section section-pad">
      <div className="suite-heading">
        <SectionHeading
          eyebrow="THE PROPOSED SUITE"
          title={
            <>
              Four products.
              <br />
              One evidence history.
            </>
          }
          description="Start with Test Coverage Review. Connect the surrounding workflow around your validation program."
        />
        <div className="gallery-controls">
          <button
            aria-label="Previous products"
            onClick={() =>
              scroll.current.scrollBy({ left: -350, behavior: "smooth" })
            }
          >
            <ArrowRight style={{ transform: "rotate(180deg)" }} size={22} />
          </button>
          <button
            aria-label="Next products"
            onClick={() =>
              scroll.current.scrollBy({ left: 350, behavior: "smooth" })
            }
          >
            <ArrowRight size={22} />
          </button>
        </div>
      </div>
      <div className="module-gallery" ref={scroll}>
        {modules.map((m, i) => (
          <Link
            className={`module-card ${m.color}`}
            to={`/products/${m.slug}`}
            key={m.slug}
          >
            <div className="module-top">
              <span className="label">
                <span className="module-stencil-icon" aria-hidden="true">
                  {React.createElement(icons[m.icon], {
                    size: 18,
                    weight: "light",
                  })}
                </span>
                {m.tag}
              </span>
              {i === 1 && <span className="tiny-badge">PILOT</span>}
            </div>
            <h3>{m.name}</h3>
            <p>{m.short}</p>
            <ModuleVisual m={m} />
            <div className="module-card-bottom">
              <span>Explore product</span>
              <ArrowUpRight size={18} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
function ProfileExplorer() {
  const [profile, setProfile] = useState("mild");
  return (
    <section className="profile-section section-pad">
      <div data-reveal>
        <Eyebrow>CONDITIONS MATTER</Eyebrow>
        <h2>
          A similar report.
          <br />A different challenge.
        </h2>
        <p>
          Look beyond the word “pass.” Compare the profile and duration actually
          tested with the proposed requirement.
        </p>
        <div className="segmented" aria-label="Select illustrative profile">
          {[
            ["mild", "Prior profile"],
            ["warm", "Warm requirement"],
          ].map(([value, label]) => (
            <button
              aria-pressed={profile === value}
              className={profile === value ? "active" : ""}
              key={value}
              onClick={() => setProfile(value)}
            >
              {label}
            </button>
          ))}
        </div>
        <div
          className={`profile-status ${profile === "warm" ? "status-open" : ""}`}
        >
          <Warning size={19} />
          <div>
            <strong>
              {profile === "warm"
                ? "AMB-W02 · No matching evidence"
                : "AMB-M01 · Prior run available"}
            </strong>
            <span>
              {profile === "warm"
                ? "Keep this requirement open for review."
                : "The prior run used the previous insert IN-A."}
            </span>
          </div>
        </div>
      </div>
      <div className="chart-card" data-reveal>
        <div className="chart-card-head">
          <div>
            <span className="label">EXPOSURE PROFILE</span>
            <h3>
              {profile === "warm"
                ? "Proposed warm condition"
                : "Prior chamber condition"}
            </h3>
          </div>
          <DemoLabel />
        </div>
        <DataChart mode={profile} />
        <div className="chart-footer">
          <span>
            Duration <b>72 hours</b>
          </span>
          <span>
            Type <b>Illustrative ambient profile</b>
          </span>
        </div>
      </div>
    </section>
  );
}
function CoverageAtlas() {
  const [view, setView] = useState("matrix");
  return (
    <section className="coverage-atlas section-pad">
      <div className="atlas-top">
        <SectionHeading
          eyebrow="A CLOSER LOOK AT COVERAGE"
          title={
            <>
              A matching field.
              <br />
              An open question.
            </>
          }
          description="Keep each condition separate. A payload match is context; a changed insert and missing profile still need a decision."
        />
        <div className="segmented" aria-label="Evidence visualization">
          <button
            className={view === "matrix" ? "active" : ""}
            aria-pressed={view === "matrix"}
            onClick={() => setView("matrix")}
          >
            Condition matrix
          </button>
          <button
            className={view === "planner" ? "active" : ""}
            aria-pressed={view === "planner"}
            onClick={() => setView("planner")}
          >
            Draft test scope
          </button>
        </div>
      </div>
      <div className="atlas-grid">
        <div className="chart-card">
          <div className="chart-card-head">
            <div>
              <span className="label">
                {view === "matrix"
                  ? "REQUIREMENT × EVIDENCE"
                  : "OPEN CONDITIONS → DRAFT PLAN"}
              </span>
              <h3>
                {view === "matrix"
                  ? "Where the conditions align."
                  : "What remains to be tested."}
              </h3>
            </div>
            <DemoLabel />
          </div>
          <DataChart kind={view} height={290} />
        </div>
        <div className="atlas-annotations">
          <article className="mint">
            <Check size={22} />
            <div>
              <h3>Context found.</h3>
              <p>
                Payload PL-04, profile AMB-M01 and duration match the prior
                record.
              </p>
            </div>
          </article>
          <article className="lavender">
            <Cube size={22} />
            <div>
              <h3>Change identified.</h3>
              <p>The prior test used IN-A. The proposed insert is IN-B.</p>
            </div>
          </article>
          <article className="peach">
            <Warning size={22} />
            <div>
              <h3>Evidence still open.</h3>
              <p>
                No matching warm-profile run. Insert relevance awaits
                engineering assessment.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
function ReviewPreview() {
  return (
    <section className="review-preview section-pad">
      <SectionHeading
        eyebrow="TEST COVERAGE REVIEW"
        title="An engineer stays in the frame."
        description="Inspect the source, challenge the suggestion and keep the next action explicit."
      />
      <div className="preview-grid" data-stagger>
        <div className="preview-table stencil-panel">
          <div className="panel-top">
            <strong>
              SV-12 <span className="muted">Rev 03 → Rev 04</span>
            </strong>
            <DemoLabel />
          </div>
          <div className="comparison-table">
            <div>
              <span className="label">THE CHANGE</span>
              <strong>
                IN-A <ArrowRight size={18} /> IN-B
              </strong>
              <span>One insert revision</span>
            </div>
            <div>
              <span className="label">THE SOURCE</span>
              <strong>RPT-042</strong>
              <span>18. 8. 2026 · Previous insert</span>
            </div>
            <div>
              <span className="label">OPEN CONDITION</span>
              <strong>AMB-W02</strong>
              <span>No matching evidence</span>
            </div>
          </div>
          <p className="source-excerpt">
            <FileText size={17} />
            <span>
              Prior run used insert <b>IN-A</b> with payload <b>PL-04</b>. A
              payload match does not establish insert equivalence.
            </span>
          </p>
        </div>
        <div className="reviewer-card mint">
          <UserCircle size={29} weight="light" />
          <span className="label">VALIDATION ENGINEER</span>
          <h3>Review required.</h3>
          <p>
            AI suggests context.
            <br />
            You decide what needs testing.
          </p>
          <Button to="/demo/cases/CR-014">
            Inspect & record a decision <ArrowRight size={16} />
          </Button>
        </div>
      </div>
      <div className="record-strip lavender" data-reveal>
        <FileText size={20} />
        <span>Draft plan pending</span>
        <b>Open conditions retained.</b>
        <Link to="/demo/cases/CR-014">
          View the example <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
function UseCases() {
  const [active, setActive] = useState(0);
  const s = solutions[active];
  return (
    <section className="usecase-section section-pad">
      <SectionHeading
        eyebrow="YOUR WORKFLOW"
        title="Built around the next packaging decision."
      />
      <div className="usecase-grid">
        <div className="usecase-list">
          {solutions.map((s, i) => (
            <button
              key={s.slug}
              className={active === i ? "active" : ""}
              aria-pressed={active === i}
              onClick={() => setActive(i)}
            >
              <span>{s.name}</span>
              <ArrowUpRight size={20} />
            </button>
          ))}
          <p>
            Supplier, distributor or test lab: the question stays specific. What
            does the existing evidence support?
          </p>
        </div>
        <div className="usecase-detail" key={s.slug}>
          <div className="usecase-art">
            {s.visual === "insert" ? (
              <img
                src="/assets/insert-pair.webp"
                alt="Compare packaging component revisions"
                loading="lazy"
              />
            ) : (
              <DataChart
                kind={s.visual === "planner" ? "planner" : "matrix"}
                height={220}
                compact
              />
            )}
          </div>
          <h3>{s.challenge}</h3>
          <p>{s.description}</p>
          <Link className="text-link" to={`/solutions/${s.slug}`}>
            Explore this workflow <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
export function PilotCTA() {
  return (
    <section className="pilot-cta section-pad" data-reveal>
      <div>
        <Eyebrow>BEGIN WITH ONE FAMILY</Eyebrow>
        <h2>
          Bring one packaging change.
          <br />
          Define the review together.
        </h2>
        <p>Approved reports. A named reviewer. A comparison you can judge.</p>
      </div>
      <Button
        to="/pilot"
        onClick={() => track("pilot_cta", { entry: "final-cta" })}
      >
        Discuss a paid evaluation <ArrowUpRight size={18} />
      </Button>
    </section>
  );
}
export function FAQ({ items = faqs }) {
  return (
    <div className="faq-list">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <span>
              <CaretDown size={18} />
            </span>
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
function PricingCards() {
  return (
    <div className="pricing-grid" data-stagger>
      <div className="price-card">
        <span className="label">START WITH A REPLAY</span>
        <h3>Paid evaluation</h3>
        <div className="price">Scoped together.</div>
        <p>
          One completed packout family. An agreed baseline. A named engineering
          reviewer.
        </p>
        <ul>
          <li>
            <Check size={17} /> Test Coverage Review
          </li>
          <li>
            <Check size={17} /> Authorized historical records
          </li>
          <li>
            <Check size={17} /> Held-back comparison & scorecard
          </li>
          <li>
            <Check size={17} /> Buyer review and next-scope decision
          </li>
        </ul>
        <Button to="/pilot">
          Request a scoped quote <ArrowUpRight size={17} />
        </Button>
        <small>Evaluation price quoted separately.</small>
      </div>
      <div className="price-card lavender">
        <span className="label">PROGRAM LICENSE</span>
        <h3>Annual license</h3>
        <div className="price">
          {priceLabel}
          <span> / year</span>
        </div>
        <p>Annual license per supplier or distributor validation program.</p>
        <ul>
          <li>
            <Check size={17} /> Program scope agreed in discovery
          </li>
          <li>
            <Check size={17} /> Module and implementation scope defined
          </li>
          <li>
            <Check size={17} /> Named review and renewal owners
          </li>
          <li>
            <Check size={17} /> Expansion only after evaluation
          </li>
        </ul>
        <Button to="/pilot" secondary>
          Discuss program scope <ArrowUpRight size={17} />
        </Button>
        <small>Prices in CZK. Other modules scoped separately.</small>
      </div>
    </div>
  );
}
function Home() {
  return (
    <>
      <Hero />
      <div className="proof-strip">
        <span>START WITH EVIDENCE YOU CAN INSPECT.</span>
        {[
          "Configuration version",
          "Source reference",
          "Open condition",
          "Reviewer decision",
        ].map((t) => (
          <span key={t}>
            <Check size={14} />
            {t}
          </span>
        ))}
      </div>
      <InsertCompare />
      <EvidenceStory />
      <ProductSuite />
      <ProfileExplorer />
      <CoverageAtlas />
      <ReviewPreview />
      <UseCases />
      <section className="handoff-section section-pad">
        <div data-reveal>
          <Eyebrow>FIT WITH EXISTING WORK</Eyebrow>
          <h2>
            Begin with the records
            <br />
            you already authorize.
          </h2>
          <p>
            Agree the report set, configuration versions and review procedure.
            Keep the engineer's assessment connected to your existing process.
          </p>
          <Link to="/data-and-review" className="text-link">
            Review data & permissions <ArrowRight size={17} />
          </Link>
        </div>
        <div className="handoff-cards" data-stagger>
          {[
            [
              "Approved reports",
              "Source date, version and usage rights",
              FileText,
            ],
            [
              "Configuration history",
              "What changed and what was tested",
              Stack,
            ],
            [
              "Review & handoff",
              "Named owner, next action and export",
              UserCircle,
            ],
          ].map(([title, body, Icon]) => (
            <div key={title}>
              <Icon size={27} weight="light" />
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
              <ArrowRight size={19} />
            </div>
          ))}
        </div>
      </section>
      <section className="feedback-section section-pad">
        <div data-reveal>
          <Quotes size={35} weight="light" />
          <Eyebrow>ENGINEERING FEEDBACK</Eyebrow>
          <h2>
            Would this assessment support
            <br />
            <em>your</em> next test decision?
          </h2>
          <p>
            Which finding would you accept as context? What would you keep open?
            Put the fictional example against your team's judgment.
          </p>
          <Link to="/feedback" className="text-link">
            Review the example & share feedback <ArrowUpRight size={18} />
          </Link>
          <small>
            No customer reviews or measured pilot outcomes are published yet.
          </small>
        </div>
        <div className="feedback-note stencil-card peach" data-reveal>
          <span className="label">A QUESTION FOR YOUR REVIEWER</span>
          <h3>“What would your current assessment include?”</h3>
          <p>
            Compare the proposed workflow with a past case. Identify what still
            needs manual follow-up.
          </p>
          <span className="label">DISCOVERY QUESTION · NOT A TESTIMONIAL</span>
        </div>
      </section>
      <section className="pilot-summary section-pad">
        <SectionHeading
          eyebrow="THE FIRST PAID EVALUATION"
          title="Replay one packout family. Before expanding the scope."
          description="Hold back later results from a completed case. Agree the comparison rules, then review the outcome with the person who owns the decision."
        />
        <div className="pilot-gates" data-stagger>
          {[
            ["Budget owner", "Funds the agreed evaluation scope."],
            ["Data owner", "Authorizes representative records."],
            ["Named reviewer", "Accepts the comparison protocol."],
          ].map(([t, d], i) => (
            <div key={t}>
              <span className="gate-index">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
        <Link to="/resources/evaluation-scorecard" className="text-link">
          Inspect the evaluation scorecard <ArrowRight size={17} />
        </Link>
      </section>
      <section className="pricing-section section-pad">
        <SectionHeading
          eyebrow="PRICING & SCOPE"
          title="Scope the decision before the license."
        />
        <PricingCards />
      </section>
      <section className="faq-section section-pad">
        <SectionHeading
          eyebrow="BEFORE YOU BEGIN"
          title="Questions worth asking."
        />
        <FAQ />
      </section>
      <PilotCTA />
    </>
  );
}
function ProductPage() {
  const { slug } = useParams();
  const m = modules.find((m) => m.slug === slug);
  useEffect(() => {
    if (m) track("offer_view", { module: m.slug });
  }, [m]);
  if (!m) return <NotFound />;
  return (
    <>
      <section className={`product-hero page-hero ${m.color}`}>
        <div>
          <div className="breadcrumbs">
            <Link to="/platform">Products</Link>
            <CaretRight size={12} />
            {m.name}
          </div>
          <Eyebrow>
            PROPOSED MODULE{" "}
            {m.icon === "review" ? "· FIRST PAID EVALUATION" : ""}
          </Eyebrow>
          <h1>{m.headline}</h1>
          <p>{m.description}</p>
          <div className="actions">
            <Button to="/demo/cases/CR-014">
              {m.icon === "review"
                ? "Inspect the fictional case"
                : "Explore the example"}{" "}
              <ArrowUpRight size={17} />
            </Button>
            <Link to="/pilot" className="text-link">
              Discuss your scope <ArrowRight size={17} />
            </Link>
          </div>
        </div>
        <div className="product-hero-art">
          <ModuleVisual m={m} large />
          <span className="artifact-label">{m.artifact}</span>
        </div>
      </section>
      <section className="section-pad">
        <SectionHeading eyebrow={m.name.toUpperCase()} title={m.short} />
        <div className="product-feature-grid" data-stagger>
          {m.steps.map(([t, d], i) => (
            <article key={t}>
              <span className="label">
                {String(i + 1).padStart(2, "0")} / REVIEW WORKFLOW
              </span>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="product-data-section section-pad">
        <div>
          <Eyebrow>A WORKING VIEW</Eyebrow>
          <h2>
            {m.icon === "library"
              ? "Inspect a source-linked history."
              : m.icon === "review"
                ? "Every condition deserves a closer look."
                : m.icon === "planner"
                  ? "A plan begins with the open question."
                  : "Open conditions survive the export."}
          </h2>
          <p>{m.output}</p>
          <DemoLabel />
        </div>
        <div className="chart-card">
          {m.icon === "record" ? (
            <ExampleRecord />
          ) : (
            <DataChart
              kind={
                m.icon === "planner"
                  ? "planner"
                  : m.icon === "review"
                    ? "matrix"
                    : "graph"
              }
              height={320}
            />
          )}
        </div>
      </section>
      <section className="section-pad inputs-outputs">
        <div>
          <span className="label">INPUTS</span>
          <h3>Start with authorized evidence.</h3>
          <p>{m.inputs}</p>
        </div>
        <div>
          <span className="label">OUTPUT</span>
          <h3>A reviewable next step.</h3>
          <p>{m.output}</p>
        </div>
        <div>
          <span className="label">AUTHORITY</span>
          <h3>Your process. Your reviewer.</h3>
          <p>
            Physical testing and authorized qualification approval remain
            necessary. The preview does not approve packaging.
          </p>
        </div>
      </section>
      <section className="section-pad connected-modules">
        <SectionHeading title="Part of one evidence history." />
        <div className="related-modules">
          {modules
            .filter((x) => x.slug !== m.slug)
            .map((x) => (
              <Link key={x.slug} to={`/products/${x.slug}`}>
                <span>{x.name}</span>
                <ArrowUpRight />
              </Link>
            ))}
        </div>
      </section>
      <PilotCTA />
    </>
  );
}
function ExampleRecord() {
  return (
    <div className="example-record">
      <div className="panel-top">
        <FileText size={23} />
        <DemoLabel />
      </div>
      <h3>SV-12 · Evidence record</h3>
      <dl>
        {[
          ["Configuration", "Rev 03 → Rev 04"],
          ["Source", "RPT-042 · v1"],
          ["Source date", "18. 8. 2026"],
          ["Finding", "Payload matches · Insert differs"],
          ["Warm profile", "Open · no matching evidence"],
          ["Qualification", "Not qualified by this demo"],
        ].map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <a
        className="text-link"
        href="/downloads/example-record.json"
        download
        onClick={() =>
          track("sample_export", { format: "json", scenario: "insert-change" })
        }
      >
        Download fictional record <DownloadSimple size={17} />
      </a>
    </div>
  );
}
function Platform() {
  return (
    <>
      <section className="page-hero platform-hero">
        <div>
          <Eyebrow>THE THERMASTENCIL PLATFORM</Eyebrow>
          <h1>
            One change.
            <br />
            An evidence history.
          </h1>
          <p>
            Follow a packaging change from prior tests to the next review
            decision. Begin with Test Coverage Review and scope the surrounding
            workflow around your program.
          </p>
          <Button to="/demo">
            Explore the fictional case <ArrowUpRight size={17} />
          </Button>
        </div>
        <div>
          <img
            src="/assets/hero-stencil.webp"
            alt="Packaging stencil assembly"
          />
          <span className="label">
            CONFIGURATION → EVIDENCE → REVIEW → NEXT ACTION
          </span>
        </div>
      </section>
      <ProductSuite />
      <section className="section-pad">
        <SectionHeading
          title="The configuration is the thread."
          description="Reports describe what was tested. Reviews explain what may apply. Plans capture what remains to be tested. Records retain the authorized decisions."
        />
        <DataChart kind="graph" height={360} />
      </section>
      <PilotCTA />
    </>
  );
}
function SolutionPage() {
  const { slug } = useParams();
  const s = solutions.find((s) => s.slug === slug);
  if (!s) return <NotFound />;
  return (
    <>
      <section className="page-hero solution-hero">
        <div>
          <div className="breadcrumbs">
            Solutions <CaretRight size={12} />
            {s.name}
          </div>
          <Eyebrow>{s.name.toUpperCase()}</Eyebrow>
          <h1>{s.headline}</h1>
          <p>{s.description}</p>
          <Button to="/pilot">
            Discuss one packout family <ArrowUpRight size={17} />
          </Button>
        </div>
        <div className="solution-hero-art">
          {s.visual === "insert" ? (
            <img
              src="/assets/insert-pair.webp"
              alt="Previous and proposed insert"
            />
          ) : (
            <div className="chart-card">
              <DemoLabel />
              <DataChart
                kind={s.visual === "planner" ? "planner" : "profile"}
              />
            </div>
          )}
        </div>
      </section>
      <section className="section-pad">
        <SectionHeading title={s.challenge} />
        <div className="pilot-gates">
          {s.steps.map((t, i) => (
            <article key={t}>
              <span className="gate-index">0{i + 1}</span>
              <h3>{t}</h3>
              <p>{modules[i].steps[1][1]}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section-pad scope-banner">
        <Eyebrow>WHAT THE EVALUATION NEEDS</Eyebrow>
        <h2>{s.need}</h2>
        <p>
          The paid replay compares this proposed workflow with your existing
          process. No production integration or measured outcome is implied.
        </p>
        <Link to="/resources/evaluation-scorecard" className="text-link">
          Review the scorecard <ArrowRight size={17} />
        </Link>
      </section>
      <ReviewPreview />
      <PilotCTA />
    </>
  );
}
function Method() {
  return (
    <>
      <section className="page-hero method-hero">
        <Eyebrow>HOW IT WORKS</Eyebrow>
        <h1>
          Every match has a source.
          <br />
          Every decision has an owner.
        </h1>
        <p>
          AI helps structure the conditions and surface comparable runs. Your
          engineer inspects the original evidence and decides the next action.
        </p>
        <Button to="/demo">
          Follow the fictional case <ArrowUpRight size={17} />
        </Button>
      </section>
      <EvidenceStory />
      <section className="section-pad">
        <SectionHeading title="Review the conditions, not just the result." />
        <div className="method-grid">
          {[
            [
              "Configuration",
              "Carton, insulation, insert, coolant and exact component revisions.",
            ],
            [
              "Payload",
              "Identity, thermal mass, loading and intended temperature requirements.",
            ],
            [
              "Exposure",
              "Profile identity, version, duration and the proposed distribution requirement.",
            ],
            [
              "Conditioning",
              "Refrigerant and component conditioning procedures and timing.",
            ],
            [
              "Measurement",
              "Sensor placement, measurement context, acceptance criteria and deviations.",
            ],
            [
              "Source suitability",
              "Approval, version, date, usage rights and material omissions.",
            ],
          ].map(([t, d]) => (
            <article key={t}>
              <FileText size={26} weight="light" />
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
      <ProfileExplorer />
      <section className="section-pad">
        <SectionHeading
          title="Unknown stays unknown."
          description="Missing conditions are not filled in as facts. An incomplete record can lead to a useful unresolved result."
        />
        <Button to="/demo/cases/CR-015" secondary>
          Inspect the incomplete case <ArrowUpRight size={17} />
        </Button>
      </section>
      <PilotCTA />
    </>
  );
}
function Pricing() {
  return (
    <>
      <section className="page-hero centered-hero">
        <Eyebrow>PRICING & SCOPE</Eyebrow>
        <h1>
          Begin with a scoped
          <br />
          evidence review.
        </h1>
        <p>
          Inspect the fictional walkthrough freely. Fund a focused comparison
          before deciding on a recurring program.
        </p>
      </section>
      <section className="section-pad pricing-section">
        <PricingCards />
      </section>
      <section className="section-pad">
        <SectionHeading title="Agree what the scope includes." />
        <div className="scope-table">
          <div>
            <strong>Public walkthrough</strong>
            <p>
              Fictional records, local decisions and example exports. No real
              report upload.
            </p>
          </div>
          <div>
            <strong>Paid evaluation</strong>
            <p>
              One authorized packout family, an agreed baseline, named reviewer
              and separately quoted scope.
            </p>
          </div>
          <div>
            <strong>Proposed program</strong>
            <p>
              Module selection, implementation effort, deployment requirements
              and renewal ownership agreed separately.
            </p>
          </div>
        </div>
      </section>
      <section className="faq-section section-pad">
        <FAQ items={faqs.slice(3)} />
      </section>
      <PilotCTA />
    </>
  );
}
export function RequestForm({ kind = "pilot" }) {
  const [done, setDone] = useState(false);
  const [permission, setPermission] = useState("Not yet discussed");
  const [follow, setFollow] = useState("");
  const [error, setError] = useState("");
  const form = useRef();
  const isPilot = kind === "pilot",
    isFeedback = kind === "feedback";
  function submit(e) {
    e.preventDefault();
    if (!follow) {
      setError("Choose whether you want follow-up.");
      return;
    }
    setError("");
    setDone(true);
    form.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  return (
    <div ref={form} className="form-shell">
      <div className="form-disclosure">
        <Warning size={18} />
        <span>Preview only. This form does not send information.</span>
      </div>
      {done ? (
        <div className="form-complete" role="status">
          <CheckCircle size={46} weight="light" />
          <h3>Your example request is ready.</h3>
          <p>
            No information was sent or saved. A real intake destination must be
            connected before requests can be received.
          </p>
          <dl>
            <div>
              <dt>Module</dt>
              <dd>
                {isPilot
                  ? "Test Coverage Review"
                  : isFeedback
                    ? "Workflow feedback"
                    : "General inquiry"}
              </dd>
            </div>
            <div>
              <dt>Follow-up choice</dt>
              <dd>
                {follow === "yes"
                  ? "Requested in this preview"
                  : "No follow-up"}
              </dd>
            </div>
            {isPilot && (
              <div>
                <dt>Data permission</dt>
                <dd>{permission}</dd>
              </div>
            )}
          </dl>
          <Button secondary onClick={() => setDone(false)}>
            Create another example
          </Button>
        </div>
      ) : (
        <form onSubmit={submit}>
          <h3>
            {isPilot
              ? "Define the first conversation."
              : isFeedback
                ? "Put the example against your judgment."
                : "Tell us what you are working through."}
          </h3>
          <div className="form-grid">
            <label>
              Work email <span>*</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@company.com"
                required
              />
            </label>
            <label>
              Organization <span>*</span>
              <input
                name="organization"
                autoComplete="organization"
                placeholder="Your organization"
                required
              />
            </label>
            <label>
              Your role <span>*</span>
              <select name="role" required defaultValue="">
                <option value="" disabled>
                  Select your role
                </option>
                <option>Packaging validation engineering lead</option>
                <option>Packaging validation engineer</option>
                <option>Test lab analyst or lead</option>
                <option>Validation program manager</option>
                <option>Quality, data or IT owner</option>
                <option>Other</option>
              </select>
            </label>
            <label>
              {isPilot ? "Pilot interest" : "Inquiry type"} <span>*</span>
              <select required defaultValue="">
                <option value="" disabled>
                  Select an interest
                </option>
                <option>Explore a paid replay</option>
                <option>Discuss records and scope</option>
                <option>Share workflow feedback</option>
                <option>Lab collaboration</option>
                <option>General inquiry</option>
              </select>
            </label>
          </div>
          {isPilot && (
            <>
              <details className="scope-details">
                <summary>
                  Add evaluation scope <CaretDown size={17} />
                </summary>
                <div className="form-grid">
                  <label>
                    Organization type
                    <select defaultValue="Not confirmed">
                      <option>Not confirmed</option>
                      <option>Packaging supplier</option>
                      <option>Pharmaceutical distributor</option>
                      <option>Packaging test lab</option>
                      <option>Other</option>
                    </select>
                  </label>
                  <label>
                    Data permission
                    <select
                      value={permission}
                      onChange={(e) => setPermission(e.target.value)}
                    >
                      <option>Not yet discussed</option>
                      <option>Authorization pending</option>
                      <option>Authorized</option>
                    </select>
                  </label>
                  <label>
                    Packout family
                    <input placeholder="One family, no confidential details" />
                  </label>
                  <label>
                    Current workflow
                    <input placeholder="How your team reviews evidence" />
                  </label>
                  <label>
                    Named reviewer
                    <input placeholder="Role or name, if known" />
                  </label>
                  <label>
                    Budget owner
                    <input placeholder="To confirm" />
                  </label>
                  <label>
                    Record availability
                    <select defaultValue="Not confirmed">
                      <option>Not confirmed</option>
                      <option>Reports and versions available</option>
                      <option>Some records incomplete</option>
                    </select>
                  </label>
                  <label>
                    Timing
                    <input placeholder="When you plan to review the change" />
                  </label>
                </div>
                <p className="meta">
                  Confirm the data owner, integration owner, test owner, scope
                  signer and renewal owner during discovery. No uploads are
                  accepted here.
                </p>
              </details>
            </>
          )}
          <label>
            {isFeedback
              ? "What would you accept as context, keep open or need to inspect?"
              : "What packaging change or review question should we discuss?"}
            <textarea
              rows="4"
              placeholder="Please do not include confidential reports, shipment records or personal data."
            />
          </label>
          <fieldset className="follow-choice">
            <legend>
              May the team follow up? <span>*</span>
            </legend>
            <label>
              <input
                type="radio"
                name="follow"
                value="yes"
                checked={follow === "yes"}
                onChange={() => setFollow("yes")}
                required
              />{" "}
              Contact me about this request.
            </label>
            <label>
              <input
                type="radio"
                name="follow"
                value="no"
                checked={follow === "no"}
                onChange={() => setFollow("no")}
              />{" "}
              Do not contact me; I am exploring.
            </label>
          </fieldset>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <p className="meta">
            This local preview does not transmit form values. See{" "}
            <Link to="/privacy">Privacy</Link> for the preview's data behavior.
          </p>
          <Button type="submit">
            Preview{" "}
            {isPilot
              ? "evaluation request"
              : isFeedback
                ? "feedback"
                : "inquiry"}{" "}
            <ArrowRight size={17} />
          </Button>
        </form>
      )}
    </div>
  );
}
function Pilot() {
  return (
    <>
      <section className="page-hero pilot-page-hero">
        <Eyebrow>THE FIRST PAID EVALUATION</Eyebrow>
        <h1>
          One packout family.
          <br />A comparison you can judge.
        </h1>
        <p>
          Agree the evidence, reviewer and success rules before expanding the
          scope. The first paid replay focuses on Test Coverage Review and your
          existing assessment process.
        </p>
      </section>
      <section className="intake-section section-pad">
        <aside className="scope-card">
          <span className="label">PROPOSED EVALUATION</span>
          <h3>Test Coverage Review</h3>
          <dl>
            {[
              ["Scope", "One completed packout family"],
              ["Pilot price", "Separately quoted"],
              ["Data access", "Subject to authorization"],
              ["Annual license", `${priceLabel} / program / year`],
              ["Reviewer", "Named before the replay"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <h4>Bring to the conversation</h4>
          <ul>
            <li>Approved past reports</li>
            <li>Configuration versions</li>
            <li>Relevant test procedures</li>
            <li>A budget owner and data owner</li>
            <li>The reviewer who judges evidence</li>
          </ul>
          <Link to="/resources/evaluation-scorecard" className="text-link">
            Read the scorecard <ArrowUpRight size={16} />
          </Link>
        </aside>
        <RequestForm />
      </section>
      <section className="section-pad">
        <SectionHeading
          title="Define the baseline before the replay."
          description="Hold back later results from one completed family. Compare time to an engineer-reviewed draft, missed out-of-range conditions and reviewer agreement. Agree scoring, adverse outcomes and the threshold for proceeding."
        />
        <div className="pilot-gates">
          {[
            "Confirm buyer & data access",
            "Agree baseline & signed scope",
            "Run comparison & buyer review",
          ].map((t, i) => (
            <article key={t}>
              <span className="gate-index">0{i + 1}</span>
              <h3>{t}</h3>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
function GeneralPage({ type }) {
  const isContact = type === "contact",
    isFeedback = type === "feedback";
  if (isContact || isFeedback)
    return (
      <>
        <section className="page-hero centered-hero">
          <Eyebrow>
            {isFeedback ? "ENGINEERING FEEDBACK" : "CONTACT THERMASTENCIL"}
          </Eyebrow>
          <h1>
            {isFeedback ? (
              <>
                Would this support
                <br />
                your next test decision?
              </>
            ) : (
              <>
                Tell us which decision
                <br />
                you are working through.
              </>
            )}
          </h1>
          <p>
            {isFeedback
              ? "Inspect the fictional case and compare the proposed assessment with the process your team uses today."
              : "Paid evaluations, lab collaboration, data questions or general inquiries. Start with the relevant workflow."}
          </p>
          {isFeedback && (
            <Button to="/demo" secondary>
              Inspect the fictional example <ArrowUpRight size={17} />
            </Button>
          )}
        </section>
        <section className="narrow section-pad">
          {isContact && <CompanyContact />}
          <RequestForm kind={type} />
        </section>
      </>
    );
  if (type === "about")
    return (
      <>
        <section className="page-hero about-hero">
          <div>
            <Eyebrow>ABOUT THERMASTENCIL</Eyebrow>
            <h1>
              Make the next test
              <br />
              decision easier
              <br />
              to examine.
            </h1>
            <p>
              ThermaStencil is based in Czechia and develops evidence review for
              packaging validation teams. Our focus is one change, the evidence
              behind it and an accountable engineering decision.
            </p>
            <Button to="/pilot">
              Discuss the workflow <ArrowUpRight size={17} />
            </Button>
          </div>
          <img
            src="/assets/hero-stencil.webp"
            alt="Packaging assembly inside stencil frames"
          />
        </section>
        <section className="section-pad mission-grid">
          <article>
            <span className="label">OUR VISION</span>
            <h2>
              Prior evidence.
              <br />A clearer next question.
            </h2>
            <p>
              Help engineers decide which temperature tests to run when a
              shipping carton, payload or travel profile changes, by making
              existing evidence and remaining gaps visible.
            </p>
          </article>
          <article>
            <span className="label">OUR MISSION</span>
            <h2>
              Reviewable work,
              <br />
              with an owner.
            </h2>
            <p>
              Build a workflow in which AI extracts configurations, conditions
              and outcomes, surfaces comparable runs and leaves the decision
              with an accountable reviewer.
            </p>
          </article>
        </section>
        <section className="section-pad scope-banner">
          <h2>Evaluation first.</h2>
          <p>
            We begin with an authorized comparison against the buyer's existing
            workflow. Public records are simulated; qualification decisions stay
            with the validation engineer.
          </p>
        </section>
        <section className="section-pad">
          <CompanyContact />
        </section>
        <PilotCTA />
      </>
    );
  if (type === "data-and-review")
    return (
      <>
        <section className="page-hero centered-hero">
          <Eyebrow>DATA & REVIEW</Eyebrow>
          <h1>
            Define the records.
            <br />
            Respect the authority.
          </h1>
          <p>
            Source permission, evidence suitability and reviewer roles are part
            of the scope from the start.
          </p>
        </section>
        <section className="narrow section-pad prose">
          <h2>The public preview</h2>
          <p>
            All report sources, organizations and reviewer activity are
            fictional. Original source records are fixed. Your review choices
            stay in this browser and can be reset. No production archive,
            chamber or identity service is connected.
          </p>
          <h2>An authorized evaluation</h2>
          <p>
            Before representative records are transferred, agree a named data
            owner, usage rights, source suitability, access roles, retention and
            deletion, provider processing and deployment requirements.
          </p>
          <h2>Who owns each decision?</h2>
          <div className="role-table">
            {[
              [
                "Validation owner",
                "Determines which legacy evidence is suitable.",
              ],
              [
                "Validation engineer",
                "Reviews relevance and determines additional testing under the applicable procedure.",
              ],
              [
                "Program manager",
                "Maintains configurations and coordinates evidence and testing.",
              ],
              [
                "Data owner",
                "Authorizes representative records and their use.",
              ],
              [
                "Budget owner",
                "Funds scope; confirms signer and renewal owner.",
              ],
            ].map(([r, d]) => (
              <div key={r}>
                <strong>{r}</strong>
                <p>{d}</p>
              </div>
            ))}
          </div>
          <h2>Qualification stays in the real process.</h2>
          <p>
            Physical qualification remains necessary for critical cases. A demo
            annotation, draft plan or exported snapshot does not constitute an
            authorized qualification approval or electronic signature.
          </p>
          <h2>Production controls are separately scoped.</h2>
          <p>
            No SOC 2 certification, SSO, data residency, validated electronic
            signature or production integration is claimed for this preview.
          </p>
          <Button to="/pilot">Discuss data requirements</Button>
        </section>
      </>
    );
  return <LegalPage type={type} />;
}
function ResourcePage() {
  const { slug } = useParams();
  if (slug === "sources")
    return (
      <>
        <section className="page-hero centered-hero">
          <Eyebrow>MARKET CONTEXT</Eyebrow>
          <h1>
            Original sources.
            <br />
            Clear boundaries.
          </h1>
          <p>
            These institutions and vendors document existing market practices
            and tools. They are not ThermaStencil partners or endorsements.
          </p>
        </section>
        <section className="narrow section-pad source-index">
          {marketSources.map(([org, title, body, url]) => (
            <a href={url} key={url} target="_blank" rel="noreferrer">
              <div>
                <span className="label">{org} · CHECKED 27 NOV 2026</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
              <ArrowUpRight size={22} />
            </a>
          ))}
          <p>
            The demo sources RPT-042, CHG-014 and RPT-061 are invented and
            separate from these market references.
          </p>
        </section>
      </>
    );
  if (slug === "evaluation-scorecard")
    return (
      <>
        <section className="page-hero centered-hero">
          <Eyebrow>THE EVALUATION SCORECARD</Eyebrow>
          <h1>
            Agree what useful
            <br />
            evidence review gets right.
          </h1>
          <p>
            One completed packout family. Later results held back. A named
            reviewer and predefined decision rules.
          </p>
        </section>
        <section className="section-pad">
          <div className="scorecard">
            <div className="score-row score-head">
              <span>Measure</span>
              <span>What we compare</span>
              <span>Threshold</span>
            </div>
            {[
              [
                "Time to reviewed draft",
                "Working time through an agreed engineer-reviewed milestone.",
              ],
              [
                "Missed conditions",
                "Out-of-range conditions not flagged, classified by severity.",
              ],
              [
                "Reviewer agreement",
                "Agreement with the adjudicated assessment on relevance and gaps.",
              ],
              [
                "Unsupported suggestions",
                "Findings without adequate source support or hidden material differences.",
              ],
              [
                "Source traceability",
                "Ability to locate and verify the exact source support.",
              ],
              [
                "Implementation effort",
                "Preparation, corrections, training and handoff work.",
              ],
              [
                "Commercial fit",
                "Budget willingness, renewal owner and services burden.",
              ],
            ].map(([t, d]) => (
              <div className="score-row" key={t}>
                <strong>{t}</strong>
                <span>{d}</span>
                <span className="status-tag">To agree</span>
              </div>
            ))}
          </div>
          <div className="warning-banner">
            <Warning size={23} />
            <p>
              No results have been measured. Agree critical-failure rules before
              replay; do not trade a safety-relevant miss for speed.
            </p>
          </div>
        </section>
        <section className="section-pad scope-banner">
          <h2>The gate to proceeding.</h2>
          <p>
            A budget owner funds the scope. A data owner authorizes
            representative records. A named reviewer accepts the comparison
            protocol. Then run the comparison and decide whether to proceed,
            revise or stop.
          </p>
          <Button to="/pilot">Agree an evaluation protocol</Button>
        </section>
      </>
    );
  if (slug === "evidence-review-method")
    return (
      <>
        <Method />
        <section className="narrow section-pad prose">
          <h2>Inspect the original record.</h2>
          <p>
            Suggested relevance is separate from extracted conditions and
            recorded review decisions. A matching payload may provide context
            while the changed insert remains unsupported.
          </p>
          <h2>Retain missing information.</h2>
          <p>
            If conditioning, sensor placement or source approval is missing,
            mark it unknown and request information. The incomplete case
            illustrates this boundary.
          </p>
          <ExampleRecord />
        </section>
      </>
    );
  return <NotFound />;
}
function LegalPage({ type }) {
  const copy = {
    privacy: {
      title: "Privacy in this preview.",
      sections: [
        [
          "What stays in your browser",
          "Demo review decisions use local storage. Minimal non-personal interaction events use session storage. They are not sent to an external analytics service. Form inputs exist only in the current page and are not transmitted or saved.",
        ],
        [
          "Reset and retention",
          "Use Reset demo in the case workbench to remove its local decisions. Session events expire with the browser session. Clearing site data removes the local preview data.",
        ],
        [
          "Before a real pilot",
          "The actual operating entity, form destination, processing providers, retention periods and rights contact must be defined before collecting real requests or reports. This page describes the local concept preview only.",
        ],
      ],
    },
    terms: {
      title: "Terms of the concept preview.",
      sections: [
        [
          "Fictional information",
          "The public walkthrough contains invented configurations, sources, people and organizations. It is for product exploration and cannot establish packaging performance, certification or qualification.",
        ],
        [
          "No operational authorization",
          "A local review choice, plan assignment or example export does not authorize testing, shipment release or qualification. Staff decisions remain subject to the organization’s procedures and physical evidence.",
        ],
        [
          "Contracted work",
          "Paid evaluation scope, price, record rights, responsibilities and acceptance rules require a separate signed agreement. This preview does not create a subscription or purchase.",
        ],
      ],
    },
    accessibility: {
      title: "A review everyone can inspect.",
      sections: [
        [
          "Navigation and reading",
          "The preview supports keyboard navigation, visible focus, labeled inputs and responsive reading layouts. Charts include underlying data, and source conditions are also available as text.",
        ],
        [
          "Motion preferences",
          "The cinematic entry has pause, skip and replay controls. Reduced-motion settings disable spatial reveals and pinned scroll storytelling while preserving all content and actions.",
        ],
        [
          "Feedback",
          "Use the Contact preview to inspect the proposed feedback route. A real accessibility reporting channel must be configured before launch.",
        ],
      ],
    },
  }[type];
  if (!copy) return <NotFound />;
  return (
    <>
      <section className="page-hero centered-hero">
        <Eyebrow>{type.toUpperCase()} · CONCEPT PREVIEW</Eyebrow>
        <h1>{copy.title}</h1>
        <p>Updated 1. 12. 2026</p>
      </section>
      <section className="narrow section-pad prose">
        {copy.sections.map(([h, p]) => (
          <article key={h}>
            <h2>{h}</h2>
            <p>{p}</p>
          </article>
        ))}
        <Link to="/contact" className="text-link">
          Contact <ArrowUpRight size={17} />
        </Link>
      </section>
    </>
  );
}
function AuthPage({ type = "sign-in" }) {
  const [message, setMessage] = useState(false);
  const title =
    type === "request-access"
      ? "Request a validation workspace."
      : type === "reset-password"
        ? "Recover workspace access."
        : "Return to your validation workspace.";
  return (
    <section className="auth-page">
      <div className="auth-form">
        <Eyebrow>THERMASTENCIL WORKSPACE</Eyebrow>
        <h1>{title}</h1>
        <div className="form-disclosure">
          <Warning size={18} />
          <span>
            Workspace authentication is not connected in this preview.
          </span>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setMessage(true);
          }}
        >
          <label>
            Work email
            <input
              type="email"
              placeholder="you@company.com"
              required
              autoComplete="email"
            />
          </label>
          {type === "request-access" && (
            <>
              <label>
                Organization
                <input required placeholder="Your organization" />
              </label>
              <label>
                Role
                <input required placeholder="Your validation role" />
              </label>
            </>
          )}
          <Button type="submit">
            {type === "request-access"
              ? "Preview access request"
              : type === "reset-password"
                ? "Preview recovery request"
                : "Continue"}
          </Button>
          {message && (
            <p role="status" className="form-status">
              No request was sent and no account was accessed. Authentication
              will be connected for authorized workspaces.
            </p>
          )}
        </form>
        <div className="auth-links">
          <Link to="/request-access">Request workspace access</Link>
          <Link to="/reset-password">Recovery help</Link>
        </div>
        <p>No password is collected in this preview.</p>
        <Link to="/demo" className="text-link">
          Explore the fictional demo instead <ArrowRight size={17} />
        </Link>
      </div>
      <div className="auth-visual lavender">
        <img src="/assets/source-folio.webp" alt="Source evidence folio" />
        <ExampleRecord />
      </div>
    </section>
  );
}
function NotFound() {
  return (
    <section className="page-hero centered-hero">
      <Eyebrow>PAGE NOT FOUND</Eyebrow>
      <h1>
        This page is outside
        <br />
        the current record.
      </h1>
      <p>Return to the homepage or inspect the fictional case.</p>
      <div className="actions">
        <Button to="/">Return home</Button>
        <Button to="/demo" secondary>
          Explore demo
        </Button>
      </div>
    </section>
  );
}
function Site() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <StencilDetails />
      <main id="main">
        <FundingAnnouncement />
        <Routes>
          <Route path="/news" element={<NewsPage />} />
          <Route
            path="/news/redqueen-fund-investment"
            element={<NewsPage article />}
          />
          <Route path="/" element={<Home />} />
          <Route path="/platform" element={<Platform />} />
          <Route path="/products/:slug" element={<ProductPage />} />
          <Route path="/solutions/:slug" element={<SolutionPage />} />
          <Route path="/how-it-works" element={<Method />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/pilot" element={<Pilot />} />
          <Route path="/resources/:slug" element={<ResourcePage />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/demo/cases/:caseId" element={<DemoCase />} />
          <Route path="/demo/buyer-account" element={<BuyerAccount />} />
          {[
            "about",
            "contact",
            "feedback",
            "data-and-review",
            "privacy",
            "terms",
            "accessibility",
          ].map((type) => (
            <Route
              key={type}
              path={`/${type}`}
              element={<GeneralPage type={type} />}
            />
          ))}
          {["sign-in", "request-access", "reset-password"].map((type) => (
            <Route
              key={type}
              path={`/${type}`}
              element={<AuthPage type={type} />}
            />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
export function App() {
  return (
    <BrowserRouter>
      <MotionSystem>
        <Site />
      </MotionSystem>
    </BrowserRouter>
  );
}
