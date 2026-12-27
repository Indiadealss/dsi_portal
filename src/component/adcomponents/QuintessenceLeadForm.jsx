import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { HOMES, PHONE } from "./quintessenceData";

const API = `${import.meta.env.VITE_API_URL}/quint-essence`;
const errMsg = (err, fallback) => err?.response?.data?.message || fallback;

// Which ad brought the visitor; goes into the lead's message so the sales team can see it
const adSource = () => {
  const q = new URLSearchParams(window.location.search);
  return ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"]
    .filter((k) => q.get(k)).map((k) => `${k}=${q.get(k).slice(0, 110)}`).join(", ");
};

// Name + mobile, then OTP, then the lead (backend: /api/quint-essence)
const QuintessenceLeadForm = ({ title, topic, button, home: initialHome = "" }) => {
  const [form, setForm] = useState({ name: "", phone: "", home: initialHome, abroad: false, dial: "", email: "", website: "" });
  const [step, setStep] = useState("form"); // form | otp | done
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [resendIn, setResendIn] = useState(0);
  const otpRef = useRef(null);

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);
  useEffect(() => { if (step === "otp") otpRef.current?.focus(); }, [step]);

  const set = (k) => (e) => {
    const v = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [k]: v }));
    setError("");
  };

  const contact = () => ({
    name: form.name.trim(),
    phone: form.phone.replace(/\D/g, ""),
    dial: form.abroad ? form.dial.replace(/\D/g, "") : "91",
    country: form.abroad ? "Outside India" : "India",
    email: form.abroad ? form.email.trim() : "",
    website: form.website,
  });

  const requestOtp = async (e) => {
    e?.preventDefault();
    const c = contact();
    if (!c.name) return setError("Please enter your name.");
    if (!form.abroad && !/^[6-9]\d{9}$/.test(c.phone)) return setError("Please enter a 10 digit Indian mobile number.");
    if (form.abroad && (!/^[1-9]\d{0,2}$/.test(c.dial) || c.phone.length < 5)) return setError("Please enter your country code and number.");
    if (form.abroad && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email)) return setError("Please enter your email. We send the OTP there for numbers outside India.");
    setBusy(true);
    setError("");
    try {
      await axios.post(`${API}/otp`, c);
      setOtp("");
      setStep("otp");
      setResendIn(30);
    } catch (err) {
      setError(errMsg(err, "We could not send the OTP. Please try again, or call us."));
    } finally {
      setBusy(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!/^\d{4}$/.test(otp)) return setError("Please enter the 4 digit OTP.");
    setBusy(true);
    setError("");
    const ad = adSource();
    try {
      await axios.post(`${API}/leads`, {
        ...contact(),
        otp,
        type: "enquiry",
        requirement: form.home || "3 or 4 BHK",
        message: `${topic} request from the PPC landing page.${ad ? ` Ad: ${ad}` : ""}`.slice(0, 500),
      });
      setStep("done");
      try {
        sessionStorage.setItem("enquirySubmitted", "1"); // the site-wide enquiry popup stays closed after this
        window.gtag_report_conversion?.(); // Google Ads lead conversion, snippet in index.html
      } catch { /* tracking must never break the form */ }
    } catch (err) {
      setError(errMsg(err, "We could not send your details. Please try again, or call us."));
    } finally {
      setBusy(false);
    }
  };

  if (step === "done") {
    return (
      <div className="eq-form" role="status">
        <h2>Thank you, {form.name.trim().split(" ")[0]}.</h2>
        <p>An IndiaDeals advisor will contact you shortly. Need it sooner? <a href={`tel:+${PHONE}`}>Call us now</a>.</p>
      </div>
    );
  }

  return (
    <form className="eq-form" onSubmit={step === "otp" ? submit : requestOtp} noValidate>
      <h2>{step === "otp" ? "Enter your OTP" : title}</h2>
      {step === "form" ? (
        <>
          <label>Name<input value={form.name} onChange={set("name")} autoComplete="name" maxLength={100} /></label>
          <div className="eq-phone">
            {form.abroad && <label>Code<input value={form.dial} onChange={set("dial")} placeholder="+971" inputMode="tel" maxLength={4} /></label>}
            <label>Mobile number<input value={form.phone} onChange={set("phone")} type="tel" autoComplete="tel-national" maxLength={form.abroad ? 15 : 11} placeholder={form.abroad ? "" : "10 digits"} /></label>
          </div>
          {form.abroad && <label>Email<input value={form.email} onChange={set("email")} type="email" autoComplete="email" maxLength={150} /></label>}
          <label>Home
            <select value={form.home} onChange={set("home")}>
              <option value="">3 or 4 BHK, not sure yet</option>
              {HOMES.map((h) => <option key={h.name} value={h.name}>{h.name}, {h.area} sq ft</option>)}
            </select>
          </label>
          <input className="eq-trap" name="website" value={form.website} onChange={set("website")} tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <label className="eq-check"><input type="checkbox" checked={form.abroad} onChange={set("abroad")} /> My number is outside India</label>
        </>
      ) : (
        <label>Sent to {form.abroad ? form.email : `+91 ${form.phone}`}
          <input ref={otpRef} className="eq-otp" value={otp} onChange={(e) => { setOtp(e.target.value.replace(/\D/g, "").slice(0, 4)); setError(""); }} inputMode="numeric" autoComplete="one-time-code" />
        </label>
      )}
      <p className="eq-error" aria-live="polite">{error}</p>
      <button className="eq-btn" disabled={busy}>{busy ? "Please wait…" : step === "otp" ? "Verify and send" : button}</button>
      {step === "otp" ? (
        <p className="eq-links">
          <button type="button" onClick={() => requestOtp()} disabled={busy || resendIn > 0}>{resendIn > 0 ? `Resend in ${resendIn}s` : "Resend OTP"}</button>
          <button type="button" onClick={() => { setStep("form"); setError(""); }}>Change number</button>
        </p>
      ) : (
        <p className="eq-small">We verify your number by OTP. By continuing you agree to a call or message from IndiaDeals about this project. <a href="/info/privacy" target="_blank" rel="noreferrer">Privacy</a></p>
      )}
    </form>
  );
};

export default QuintessenceLeadForm;
