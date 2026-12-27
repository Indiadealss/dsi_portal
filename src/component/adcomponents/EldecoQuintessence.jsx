import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import Seo from "../Seo.jsx";
import LeadForm from "./QuintessenceLeadForm.jsx";
import { AGENT_RERA, ESSENCES, GALLERY, HOMES, NEARBY, PHONE, PHONE_DISPLAY, PLAN, RATE, RECORD, RERA_NO } from "./quintessenceData";
import hero from "../../Images/quintessence/hero.webp";
import heroMobile from "../../Images/quintessence/hero-m.webp";
import logo from "../../Images/quintessence/logo.webp";
import living from "../../Images/quintessence/living.webp";
import bedroom from "../../Images/quintessence/bedroom.webp";
import kitchen from "../../Images/quintessence/kitchen.webp";
import balcony from "../../Images/quintessence/balcony.webp";
import masterplan from "../../Images/quintessence/masterplan.webp";
import "./eldecoQuintessence.css";

const WHATSAPP = `https://wa.me/${PHONE}?text=${encodeURIComponent("Hi, please send me the price list for Eldeco Quintessence, Sigma 3, Greater Noida.")}`;

const EldecoQuintessence = () => {
  const [essence, setEssence] = useState(0);
  const [ask, setAsk] = useState(null); // what the pop-up form is for: { title, topic, button, home }
  const [formSeen, setFormSeen] = useState(true); // the mobile contact bar hides while the first form is on screen
  const dialogRef = useRef(null);
  const formRef = useRef(null);
  const tabRefs = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setFormSeen(entry.isIntersecting));
    io.observe(formRef.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => { if (ask) dialogRef.current?.showModal(); }, [ask]);

  const askPrice = (home) => setAsk({ title: home ? `${home}: cost sheet and floor plan` : "Get the full price list", topic: home ? "Cost sheet and floor plan" : "Price list", button: "Send it to me", home });
  const askVisit = () => setAsk({ title: "Book a site visit", topic: "Site visit", button: "Request a visit" });

  const onTabKey = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (essence + step + ESSENCES.length) % ESSENCES.length;
    setEssence(next);
    tabRefs.current[next]?.focus();
  };
  const current = ESSENCES[essence];

  return (
    <div className="eq" data-no-reveal>
      <Seo
        title="Eldeco Quintessence Sigma 3 Greater Noida | 3 & 4 BHK from ₹1.96 Cr*"
        description="Eldeco Quintessence, Sigma 3, Greater Noida. 3 and 4 BHK homes from ₹1.96 Cr*, 30:40:30 payment plan, 7 towers, 4 homes per floor. UP-RERA UPRERAPRJ619565/12/2026."
        canonical="https://www.indiadealsgroup.com/eledeco-quintessence/address"
      />
      <Helmet>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400..700&family=Marcellus&display=swap" />
      </Helmet>

      <header className="eq-top">
        <img src={logo} alt="Eldeco Quint Essence" width="560" height="135" data-no-blur />
        <nav aria-label="Sections">
          <a href="#price">Price</a>
          <a href="#essences">Amenities</a>
          <a href="#homes">Homes</a>
          <a href="#plan">Master plan</a>
          <a href="#location">Location</a>
          <a href="#gallery">Gallery</a>
        </nav>
        <a className="eq-call" href={`tel:+${PHONE}`}>{PHONE_DISPLAY}</a>
      </header>

      <main>
        <section className="eq-hero">
          <picture>
            <source media="(max-width: 900px)" srcSet={heroMobile} />
            <img src={hero} alt="Aerial view of the Eldeco Quintessence towers at sunrise, artistic impression" data-no-blur fetchpriority="high" />
          </picture>
          <div className="eq-pitch">
            <h1>Eldeco Quintessence</h1>
            <p className="eq-where">3 and 4 BHK homes in Sigma 3, Greater Noida</p>
            <p className="eq-price"><span>From</span> ₹1.96 Cr*</p>
            <ul>
              <li><b>30:40:30</b> payment plan</li>
              <li><b>4 homes</b> on each floor, every one a corner</li>
              <li><b>4.42 acres</b> of landscaped greens</li>
            </ul>
            <p className="eq-rera">New launch. UP-RERA {RERA_NO}<br />Artistic impression. *Base price, other charges and taxes extra.</p>
          </div>
          <div className="eq-card" ref={formRef}>
            <LeadForm title="Get the price list" topic="Price list" button="Get price list" />
          </div>
        </section>

        <section className="eq-price-list" id="price">
          <h2>What it costs</h2>
          <p className="eq-lead">Every home starts at the same rate: ₹{RATE} per sq ft of super built-up area.</p>
          <div className="eq-homes">
            {HOMES.map((h) => (
              <article key={h.name}>
                <h3>{h.name}</h3>
                <p className="eq-cr">₹{h.price} Cr*</p>
                <p>{h.detail}</p>
                <dl>
                  <div><dt>Super built-up</dt><dd>{h.area} sq ft</dd></div>
                  <div><dt>Carpet area</dt><dd>about {h.carpet} sq ft</dd></div>
                </dl>
                <button type="button" className="eq-line-btn" onClick={() => askPrice(h.name)}>Get cost sheet and floor plan</button>
              </article>
            ))}
          </div>
          <div className="eq-pay">
            <h3>How you pay</h3>
            <ol>
              {PLAN.map((p) => <li key={p.when} style={{ flexGrow: p.share }}><b>{p.share}%</b><span>{p.when}</span></li>)}
            </ol>
          </div>
          <p className="eq-small">*Starting base price. EDC, IDC, electricity, club, power backup, maintenance deposit and GST are extra. Prices can change without notice.</p>
        </section>

        <section className="eq-essences" id="essences">
          <div className="eq-stage">
            {ESSENCES.map((e, i) => <img key={e.name} src={e.image} alt={i === essence ? e.alt : ""} className={i === essence ? "is-on" : ""} loading="lazy" data-no-blur />)}
          </div>
          <div className="eq-story">
            <h2>Five essences, one address</h2>
            <div className="eq-tabs" role="tablist" aria-label="Five essences" onKeyDown={onTabKey}>
              {ESSENCES.map((e, i) => (
                <button key={e.name} ref={(el) => { tabRefs.current[i] = el; }} type="button" role="tab" id={`eq-tab-${i}`} aria-controls="eq-panel" aria-selected={i === essence} tabIndex={i === essence ? 0 : -1} onClick={() => setEssence(i)}>{e.name}</button>
              ))}
            </div>
            <div className="eq-panel" role="tabpanel" id="eq-panel" aria-labelledby={`eq-tab-${essence}`} key={essence}>
              <p>{current.line}</p>
              <ul>{current.items.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="eq-inside" id="homes">
          <figure className="eq-wide"><img src={living} alt="Living and dining room" loading="lazy" /></figure>
          <div className="eq-inside-text">
            <h2>Eleven feet of ceiling. Up to fifty feet of balcony.</h2>
            <p className="eq-lead">A private foyer keeps guests out of the family side of the house, and light comes in from more than one direction because every home is a corner home.</p>
            <ul>
              <li>Imported stone in living, dining and kitchen</li>
              <li>Laminated wooden floors in bedrooms</li>
              <li>Split air conditioning in living room and bedrooms</li>
              <li>Eight foot high doors</li>
            </ul>
          </div>
          <div className="eq-trio">
            <figure><img src={balcony} alt="" loading="lazy" /><figcaption>Balcony deck</figcaption></figure>
            <figure><img src={bedroom} alt="" loading="lazy" /><figcaption>Bedroom</figcaption></figure>
            <figure><img src={kitchen} alt="" loading="lazy" /><figcaption>Kitchen</figcaption></figure>
          </div>
        </section>

        <section className="eq-plan" id="plan">
          <div>
            <h2>Seven towers around one green</h2>
            <p className="eq-lead">Aqua, Breeze, Cove, Dew, Ember, Flora and Grove stand apart on a plot that is open on all four sides. The clubhouse and pools sit in the middle.</p>
            <button type="button" className="eq-btn" onClick={() => setAsk({ title: "Get the brochure and master plan", topic: "Master plan and brochure", button: "Send it to me" })}>Get the brochure</button>
          </div>
          <img src={masterplan} alt="Master plan showing seven towers, clubhouse, pools and green belt" loading="lazy" />
        </section>

        <section className="eq-location" id="location">
          <h2>Close to the expressways, and to school</h2>
          <div>
            {NEARBY.map((g) => (
              <div key={g.title}>
                <h3>{g.title}</h3>
                <dl>{g.places.map(([p, km]) => <div key={p}><dt>{p}</dt><dd>{km} km</dd></div>)}</dl>
              </div>
            ))}
          </div>
          <p className="eq-small">Approximate distances. Actual distance varies by route.</p>
        </section>

        <section className="eq-gallery" id="gallery">
          <h2>Look around</h2>
          <div className="no-scrollbar" tabIndex={0} role="region" aria-label="Project images, scroll sideways">
            {GALLERY.map((g) => <figure key={g.text}><img src={g.image} alt="" loading="lazy" /><figcaption>{g.text}</figcaption></figure>)}
          </div>
          <p className="eq-small">All images are artistic impressions.</p>
        </section>

        <section className="eq-visit">
          <div>
            <h2>See the site for yourself</h2>
            <p className="eq-lead">Tell us when suits you and an advisor will meet you at Sigma 3.</p>
            <div className="eq-actions">
              <button type="button" className="eq-btn" onClick={askVisit}>Book a site visit</button>
              <a className="eq-line-btn" href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp us</a>
            </div>
          </div>
          <div>
            <h3>Check the registration</h3>
            <dl>{RECORD.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <p className="eq-small">Verify on <a href="https://www.up-rera.in" target="_blank" rel="noreferrer">up-rera.in</a> before you book.</p>
          </div>
        </section>
      </main>

      <footer className="eq-foot">
        <p>
          Marketed by IndiaDeals Group, a property advisory{AGENT_RERA && ` (UP-RERA agent ${AGENT_RERA})`}. This is not the developer's website.
          Images are artistic impressions. Prices, areas, plans and amenities are for information, may change, and are not an offer.
          Please rely on the UP-RERA record and the agreement for sale. 1 sq m = 10.764 sq ft.
        </p>
        <p><a href="/info/privacy">Privacy</a> <a href="/info/terms-and-conditions">Terms</a></p>
      </footer>

      {!formSeen && (
        <nav className="eq-bar" aria-label="Contact">
          <a href={`tel:+${PHONE}`}>Call</a>
          <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a>
          <button type="button" onClick={() => askPrice("")}>Get price list</button>
        </nav>
      )}

      {ask && (
        <dialog className="eq-dialog" ref={dialogRef} onClose={() => setAsk(null)} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()} aria-label={ask.title}>
          <button type="button" className="eq-close" aria-label="Close" onClick={() => dialogRef.current.close()}>×</button>
          <LeadForm {...ask} />
        </dialog>
      )}
    </div>
  );
};

export default EldecoQuintessence;
