import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import Seo from "../Seo.jsx";
import LeadForm from "./Prestige150LeadForm.jsx";
import { AGENT_RERA, AWAITED, CONFIRMED, HOMES, PHONE, PHONE_DISPLAY, PLANNED, RATE, RERA_NO, SECTOR } from "./prestige150Data";
import logo from "../../Images/IndiadealsLogo.png";
// hero, hero-m and clubhouse are cropped from IndiaDeals' own Prestige banner; the rest are CC0 photos (StockSnap, rawpixel)
import hero from "../../Images/prestige150/hero.webp";
import heroMobile from "../../Images/prestige150/hero-m.webp";
import clubhouse from "../../Images/prestige150/clubhouse.webp";
import tennis from "../../Images/prestige150/tennis.webp";
import pool from "../../Images/prestige150/pool.webp";
import deck from "../../Images/prestige150/deck.webp";
import living from "../../Images/prestige150/living.webp";
import bedroom from "../../Images/prestige150/bedroom.webp";
import "./prestige150.css";

const crore = (sqft) => ((sqft * RATE) / 1e7).toFixed(2);
const WHATSAPP = `https://wa.me/${PHONE}?text=${encodeURIComponent("Hi, please send me updates about the Prestige project in Sector 150, Noida.")}`;

// Local preview of the page as it will look after registration: add ?preview=registered. Never works on the live site.
const previewing = import.meta.env.DEV && new URLSearchParams(window.location.search).get("preview") === "registered";
const rera = RERA_NO || (previewing ? "(number goes here)" : "");

const DONE = rera ? "An advisor will contact you with the details." : "We will send you the RERA number, price list and floor plans once they are published.";
const MAIN = rera
  ? { title: "Get the price list", topic: "Price list", button: "Get price list" }
  : { title: "Get launch updates", topic: "Launch updates", button: "Keep me updated" };

const Prestige150 = () => {
  const [ask, setAsk] = useState(null); // what the pop-up form is for: { title, topic, button, home }
  const [formSeen, setFormSeen] = useState(true); // the mobile contact bar hides while the first form is on screen
  const dialogRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setFormSeen(entry.isIntersecting));
    io.observe(formRef.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => { if (ask) dialogRef.current?.showModal(); }, [ask]);

  return (
    <div className="ps" data-no-reveal>
      <Seo
        title={rera ? "Prestige Sector 150 Noida | 2, 3 & 4 BHK Homes" : "Prestige Sector 150 Noida | Launch Updates and RERA Status"}
        description={rera
          ? `2, 3 and 4 BHK homes by Prestige in Sector 150, Noida. UP-RERA ${rera}. Get the price list and floor plans.`
          : "Prestige is planning homes in Sector 150, Noida. UP-RERA registration is awaited. Get the RERA number, price list and floor plans when they are published."}
        canonical="https://www.indiadealsgroup.com/prestige-sector-150-noida"
      />
      <Helmet>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400..700&family=Gilda+Display&display=swap" />
      </Helmet>

      <header className="ps-top">
        <img src={logo} alt="IndiaDeals" width="148" height="18" data-no-blur />
        <nav aria-label="Sections">
          <a href="#overview">Overview</a>
          <a href="#price">Price list</a>
          <a href="#amenities">{rera ? "Amenities" : "Sports City"}</a>
          <a href="#location">Location</a>
          <a href="#gallery">Gallery</a>
        </nav>
        <a className="ps-call" href={`tel:+${PHONE}`}>{PHONE_DISPLAY}</a>
      </header>

      <main>
        <section className="ps-hero">
          <picture>
            <source media="(max-width: 900px)" srcSet={heroMobile} />
            <img src={hero} alt="Residential towers beside a pool at dusk, representational image" data-no-blur fetchpriority="high" />
          </picture>
          <div className="ps-pitch">
            <h1>Prestige Sector 150 Noida</h1>
            <p className="ps-where">{rera ? "2, 3 and 4 BHK homes in Noida's Sports City" : "A new address is planned in Noida's Sports City"}</p>
            {rera ? (
              <>
                <p className="ps-price"><span>From</span> ₹{crore(HOMES[0].from)} Cr*</p>
                <ul>
                  <li>Construction linked payment plan</li>
                  <li>About 14.8 acres, 12 towers</li>
                  <li>Tennis, padel, pickleball and basketball</li>
                </ul>
                <p className="ps-note">UP-RERA {rera}. Representational image.<br />*Indicative base price. Location charges and taxes extra.</p>
              </>
            ) : (
              <>
                <p className="ps-price ps-soon">Launch awaited</p>
                <ul>
                  <li>By Prestige Group</li>
                  <li>Minutes from the Noida-Greater Noida Expressway</li>
                  <li>Price and floor plans to follow registration</li>
                </ul>
                <p className="ps-note">UP-RERA registration awaited. No bookings are open.<br />Representational image, not the actual project.</p>
              </>
            )}
          </div>
          <div className="ps-card" ref={formRef}><LeadForm {...MAIN} doneText={DONE} /></div>
        </section>

        <section className="ps-sec ps-over" id="overview">
          <img src={clubhouse} alt="Glass clubhouse beside a pool, representational image" loading="lazy" />
          <div>
            <h2>{rera ? "Twelve towers in Sports City" : "What we know so far"}</h2>
            {rera ? (
              <dl className="ps-rows">{PLANNED.slice(3).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}<div><dt>Developer</dt><dd>Prestige Group</dd></div><div><dt>UP-RERA</dt><dd>{rera}</dd></div></dl>
            ) : (
              <>
                <ul className="ps-lines">{CONFIRMED.map((t) => <li key={t}>{t}</li>)}</ul>
                <p className="ps-await"><b>Still to be published:</b> {AWAITED.join(", ")}.</p>
              </>
            )}
          </div>
        </section>

        <section className="ps-sec ps-dark" id="price">
          <h2>{rera ? "Price list" : "Which home should we price for you?"}</h2>
          <p className="ps-lead">{rera ? `Indicative prices at ₹${RATE.toLocaleString("en-IN")} per sq ft.` : "Prices will be published after UP-RERA registration. Choose a home and we will send you its price and floor plan that day."}</p>
          <div className={`ps-cards ${rera ? "ps-five" : ""}`}>
            {(rera ? HOMES : ["2 BHK", "3 BHK", "4 BHK"].map((b) => ({ bhk: b, name: b }))).map((h) => (
              <article key={h.name}>
                <h3>{h.name}</h3>
                {rera
                  ? <><p className="ps-cr">₹{crore(h.from)} Cr*</p><p>{h.area} sq ft<br />{h.detail}</p></>
                  : <p className="ps-cr">Price awaited</p>}
                <button type="button" className="ps-line-btn" onClick={() => setAsk({ title: `${h.name}: price and floor plan`, topic: "Price and floor plan", button: rera ? "Send it to me" : "Send it when published", home: h.bhk })}>{rera ? "Get floor plan" : `Tell me about ${h.name}`}</button>
              </article>
            ))}
          </div>
          {rera && <p className="ps-small">*Base price. Location charges, taxes and statutory charges are extra. Ask for the carpet area of each home before you compare.</p>}
        </section>

        <section className="ps-sport" id="amenities">
          <img src={tennis} alt="Player on an indoor tennis court, representational image" loading="lazy" />
          <div>
            <h2>{rera ? "Play before work, or after it" : "A sector planned around sport"}</h2>
            {rera
              ? <dl className="ps-rows">{PLANNED.slice(0, 3).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              : <p className="ps-lead">Sector 150 is part of Noida's Sports City scheme, which sets land aside for sports facilities alongside homes. The project's own amenities will be known once its plans are published.</p>}
            <button type="button" className="ps-btn" onClick={() => setAsk({ title: rera ? "Get the brochure" : "Get the brochure when it is out", topic: "Brochure", button: "Send me the brochure" })}>Get the brochure</button>
          </div>
        </section>

        <section className="ps-sec ps-loc" id="location">
          <div>
            <h2>Where it is</h2>
            <dl>{SECTOR.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
          <iframe title="Map of Sector 150, Noida" src="https://maps.google.com/maps?q=Sector%20150%2C%20Noida%2C%20Uttar%20Pradesh&z=13&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </section>

        <section className="ps-sec ps-gal" id="gallery">
          <h2>Gallery</h2>
          <div>
            {[[pool, "Pool"], [living, "Living room"], [bedroom, "Bedroom"], [deck, "Pool deck"]].map(([src, t]) => <figure key={t}><img src={src} alt="" loading="lazy" /><figcaption>{t}</figcaption></figure>)}
          </div>
          <p className="ps-small">Representational stock photos. They do not show the actual project.</p>
        </section>

        <section className="ps-sec ps-end">
          <div>
            <h2>{rera ? "Book a site visit" : "Be first to know"}</h2>
            <p className="ps-lead">
              {rera ? <>Before you pay anyone, look up {rera} on <a href="https://www.up-rera.in" target="_blank" rel="noreferrer">up-rera.in</a>.</>
                : <>Please do not pay a booking amount to anyone until the project appears on <a href="https://www.up-rera.in" target="_blank" rel="noreferrer">up-rera.in</a>. We will send you the number when it does.</>}
            </p>
          </div>
          <div className="ps-actions">
            <button type="button" className="ps-btn" onClick={() => setAsk(rera ? { title: "Book a site visit", topic: "Site visit", button: "Request a visit" } : MAIN)}>{rera ? "Book a visit" : "Keep me updated"}</button>
            <a className="ps-line-btn" href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp us</a>
          </div>
        </section>
      </main>

      <footer className="ps-foot">
        <p>
          This page is by IndiaDeals Group, a property advisory{AGENT_RERA && ` (UP-RERA agent ${AGENT_RERA})`}. It is not the developer's website.
          Prestige is a name of its respective owner. All images are representational. {rera
            ? "Prices, sizes and facilities are indicative, may change, and are not an offer. Please rely on the UP-RERA record and the agreement for sale."
            : "The project is not yet registered with UP-RERA. This page gives information only. It is not an offer or an invitation to book, and no money is collected."}
        </p>
        <p><a href="/info/privacy">Privacy</a> <a href="/info/terms-and-conditions">Terms</a></p>
      </footer>

      {!formSeen && (
        <nav className="ps-bar" aria-label="Contact">
          <a href={`tel:+${PHONE}`}>Call</a>
          <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a>
          <button type="button" onClick={() => setAsk(MAIN)}>{rera ? "Get price list" : "Get updates"}</button>
        </nav>
      )}

      {ask && (
        <dialog className="ps-dialog" ref={dialogRef} onClose={() => setAsk(null)} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()} aria-label={ask.title}>
          <button type="button" className="ps-x" aria-label="Close" onClick={() => dialogRef.current.close()}>×</button>
          <LeadForm {...ask} doneText={DONE} />
        </dialog>
      )}
    </div>
  );
};

export default Prestige150;
