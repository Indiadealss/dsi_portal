import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import Seo from "../Seo.jsx";
import LeadForm from "./IrishEta1LeadForm.jsx";
import { AGENT_RERA, AMENITIES, AWAITED, FACTS, HOMES, KNOWN, NEARBY, PHONE, PHONE_DISPLAY, PLAN, RATE, RERA_NO } from "./irishEta1Data";
// Pictures of Irish Platinum, another Irish Group project; captions say so. Replace with Eta 1 pictures when the developer releases them.
import hero from "../../Images/irisheta1/hero.webp";
import heroMobile from "../../Images/irisheta1/hero-m.webp";
import towers from "../../Images/irisheta1/towers.webp";
import garden from "../../Images/irisheta1/garden.webp";
import pool from "../../Images/irisheta1/pool.webp";
import logo from "../../Images/irisheta1/logo.webp";
// CC0 stock photos
import living from "../../Images/prestige150/living.webp";
import bedroom from "../../Images/prestige150/bedroom.webp";
import "./irishEta1.css";

const WHATSAPP = `https://wa.me/${PHONE}?text=${encodeURIComponent("Hi, please send me updates about Irish Eta 1, Greater Noida.")}`;

// Local preview of the page as it will look after registration: add ?preview=registered. Never works on the live site.
const previewing = import.meta.env.DEV && new URLSearchParams(window.location.search).get("preview") === "registered";
const rera = RERA_NO || (previewing ? "(number goes here)" : "");
const rate = RATE || (previewing ? 9000 : 0); // the preview uses a sample rate

const crore = (sqft) => ((sqft * rate) / 1e7).toFixed(2);
const DONE = rera ? "An advisor will contact you with the details." : "We will send you the RERA number, price list and floor plans once they are published.";
const MAIN = rera
  ? { title: "Get the price list", topic: "Price list", button: "Get price list" }
  : { title: "Get launch updates", topic: "Launch updates", button: "Keep me updated" };

const IrishEta1 = () => {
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
    <div className="ir" data-no-reveal>
      <Seo
        title={rera ? "Irish Eta 1 Greater Noida | 3 & 4 BHK Homes" : "Irish Eta 1 Greater Noida | Launch Updates and RERA Status"}
        description={rera
          ? `3 and 4 BHK homes by Irish Group in Sector Eta 1, Greater Noida. UP-RERA ${rera}. Get the price list and floor plans.`
          : "Irish Group is planning homes in Sector Eta 1, Greater Noida. UP-RERA registration is awaited. Get the RERA number, price list and floor plans when they are published."}
        canonical="https://www.indiadealsgroup.com/irish-eta-1-greater-noida"
      />
      <Helmet>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400..700&family=Philosopher:wght@700&display=swap" />
      </Helmet>

      <header className="ir-top">
        <img src={logo} alt="Irish Group" width="289" height="104" data-no-blur />
        <nav aria-label="Sections">
          <a href="#home">Home</a>
          <a href="#amenities">Amenities</a>
          <a href="#location">Location Map</a>
          <a href="#price">Price List</a>
          <a href="#gallery">Gallery</a>
        </nav>
        <a className="ir-call" href={`tel:+${PHONE}`}>{PHONE_DISPLAY}</a>
      </header>

      <main>
        <section className="ir-hero" id="home">
          <picture>
            <source media="(max-width: 900px)" srcSet={heroMobile} />
            <img src={hero} alt="Towers around a lit pool at night at Irish Platinum, another Irish Group project" data-no-blur fetchpriority="high" />
          </picture>
          <div className="ir-pitch">
            <h1>Irish Eta 1 Greater Noida</h1>
            <p className="ir-where">{rera ? "3 and 4 BHK homes by Irish Group in Sector Eta 1" : "New homes by Irish Group, planned in Sector Eta 1"}</p>
            <p className="ir-price">{!rera ? "Launch awaited" : rate ? <><span>From</span> ₹{crore(HOMES[0].area)} Cr*</> : "Price on request"}</p>
            <ul>
              {(rera
                ? [`${PLAN.join(":")} payment plan`, "Four towers on 6 acres", "300 metres from the 130 metre road"]
                : ["About 2 km from the metro", "300 metres from the 130 metre road", "Price and floor plans to follow registration"]
              ).map((t) => <li key={t}>{t}</li>)}
            </ul>
            <p className="ir-note">
              {rera ? `UP-RERA ${rera}.` : "UP-RERA registration awaited. No bookings are open."}<br />
              Picture: Irish Platinum, another Irish Group project.{rera && rate ? " *Base price, taxes and charges extra." : ""}
            </p>
          </div>
          <div className="ir-card" ref={formRef}><LeadForm {...MAIN} doneText={DONE} /></div>
        </section>

        <section className="ir-sec ir-over" id="overview">
          <div>
            <h2>{rera ? "Four towers, open on three sides" : "What we know so far"}</h2>
            {rera ? (
              <dl>{[...FACTS, ["UP-RERA", rera]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            ) : (
              <>
                <ul className="ir-lines">{KNOWN.map((t) => <li key={t}>{t}</li>)}</ul>
                <p className="ir-await"><b>Still to be published:</b> {AWAITED.join(", ")}.</p>
              </>
            )}
          </div>
          <figure><img src={towers} alt="Two residential towers behind a lawn" loading="lazy" /><figcaption>Irish Platinum, by the same developer</figcaption></figure>
        </section>

        <section className="ir-amen" id="amenities">
          <img src={garden} alt="Palm-lined garden with an open-air amphitheatre at Irish Platinum" loading="lazy" />
          <div>
            <h2>{rera ? "Amenities" : "Amenities: the plan is not out yet"}</h2>
            {rera
              ? <ul className="ir-lines">{AMENITIES.map((t) => <li key={t}>{t}</li>)}</ul>
              : <p className="ir-lead">The facilities at Eta 1 will be known once its plans are approved. To see how the group designs a project, this is the garden at Irish Platinum in Greater Noida West.</p>}
            <button type="button" className="ir-btn" onClick={() => setAsk({ title: rera ? "Get the brochure" : "Get the brochure when it is out", topic: "Brochure", button: "Send me the brochure" })}>Get the brochure</button>
            {rera && <p className="ir-small">Picture: Irish Platinum, another Irish Group project.</p>}
          </div>
        </section>

        <section className="ir-sec ir-loc" id="location">
          <div>
            <h2>Location map</h2>
            <dl>{NEARBY.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <p className="ir-small">Approximate distances. The map shows the sector, not the exact plot.</p>
          </div>
          <iframe title="Map of Sector Eta 1, Greater Noida" src="https://maps.google.com/maps?q=Eta%201%2C%20Greater%20Noida%2C%20Uttar%20Pradesh&z=14&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </section>

        <section className="ir-sec ir-prices" id="price">
          <h2>Price list</h2>
          <p className="ir-lead">{!rera ? "Prices will be published after UP-RERA registration. Pick a home and we will send you its price and floor plan that day."
            : rate ? `Indicative prices at ₹${rate.toLocaleString("en-IN")} per sq ft of super built-up area.` : "Ask for the current price of any home."}</p>
          <div className="ir-table">
            {(rera ? HOMES : [{ bhk: "3 BHK", name: "3 BHK" }, { bhk: "4 BHK", name: "4 BHK" }]).map((h) => (
              <article key={h.name}>
                <div><h3>{h.name}</h3>{rera && <p>{h.area.toLocaleString("en-IN")} sq ft, {h.detail}</p>}</div>
                <p className="ir-cr">{!rera ? "Price awaited" : rate ? `₹${crore(h.area)} Cr*` : "On request"}</p>
                <button type="button" className="ir-line-btn" aria-label={`${h.name}: get price and floor plan`} onClick={() => setAsk({ title: `${h.name}: price and floor plan`, topic: `${h.name} price and floor plan`, button: rera ? "Send it to me" : "Send it when published", home: h.bhk })}>{rera ? "Get floor plan" : "Send me the price"}</button>
              </article>
            ))}
          </div>
          {rera && (
            <>
              <div className="ir-pay"><h3>Payment plan</h3><ol>{PLAN.map((p, i) => <li key={i}>{p}%</li>)}</ol></div>
              <p className="ir-small">*Base price. Taxes and other charges are extra. Ask for the stage of each instalment and the carpet area of each home before you compare.</p>
            </>
          )}
        </section>

        <section className="ir-sec ir-gal" id="gallery">
          <h2>Gallery</h2>
          <div>
            {[[pool, "Pool, Irish Platinum"], [living, "Living room, stock photo"], [bedroom, "Bedroom, stock photo"]].map(([src, t]) => <figure key={t}><img src={src} alt="" loading="lazy" /><figcaption>{t}</figcaption></figure>)}
          </div>
          <p className="ir-small">Eta 1 pictures have not been released. These are for reference only and do not show the project.</p>
        </section>

        <section className="ir-sec ir-end">
          <div>
            <h2>{rera ? "Book a site visit" : "Hear about the launch first"}</h2>
            <p className="ir-lead">
              {rera ? <>Before you pay anyone, look up {rera} on <a href="https://www.up-rera.in" target="_blank" rel="noreferrer">up-rera.in</a>.</>
                : <>Please do not pay a booking amount to anyone until the project appears on <a href="https://www.up-rera.in" target="_blank" rel="noreferrer">up-rera.in</a>. We will send you the number when it does.</>}
            </p>
          </div>
          <div className="ir-actions">
            <button type="button" className="ir-btn" onClick={() => setAsk(rera ? { title: "Book a site visit", topic: "Site visit", button: "Request a visit" } : MAIN)}>{rera ? "Book a visit" : "Keep me updated"}</button>
            <a className="ir-line-btn" href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp us</a>
          </div>
        </section>
      </main>

      <footer className="ir-foot">
        <p>
          This page is by IndiaDeals Group, a property advisory{AGENT_RERA && ` (UP-RERA agent ${AGENT_RERA})`}. It is not the developer's website.
          The Irish name and logo belong to their owner. {rera
            ? "Prices, sizes and facilities are indicative, may change, and are not an offer. Please rely on the UP-RERA record and the agreement for sale. 1 sq m = 10.764 sq ft."
            : "The project is not yet registered with UP-RERA. This page gives information only. It is not an offer or an invitation to book, and no money is collected."}
        </p>
        <p><a href="/info/privacy">Privacy</a> <a href="/info/terms-and-conditions">Terms</a></p>
      </footer>

      {!formSeen && (
        <nav className="ir-bar" aria-label="Contact">
          <a href={`tel:+${PHONE}`}>Call</a>
          <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a>
          <button type="button" onClick={() => setAsk(MAIN)}>{rera ? "Get price list" : "Get updates"}</button>
        </nav>
      )}

      {ask && (
        <dialog className="ir-dialog" ref={dialogRef} onClose={() => setAsk(null)} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()} aria-label={ask.title}>
          <button type="button" className="ir-x" aria-label="Close" onClick={() => dialogRef.current.close()}>×</button>
          <LeadForm {...ask} doneText={DONE} />
        </dialog>
      )}
    </div>
  );
};

export default IrishEta1;
