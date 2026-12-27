import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { PHONE } from "./prestige150Data";

const API = `${import.meta.env.VITE_API_URL}/prestige`;
const errMsg = (err, fallback) => err?.response?.data?.message || fallback;

// Name + mobile, then OTP, then the lead (backend: /api/prestige). Indian mobiles only: the OTP goes by SMS.
const Prestige150LeadForm = ({ title, topic, button, doneText, home: initialHome = "" }) => {
  const [form, setForm] = useState({ name: "", phone: "", home: initialHome, website: "" });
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

  const set = (k) => (e) => { setForm((f) => ({ ...f, [k]: e.target.value })); setError(""); };
  const contact = () => ({ name: form.name.trim(), countryCode: "91", phone: form.phone.replace(/\D/g, ""), website: form.website });

  const requestOtp = async (e) => {
    e?.preventDefault();
    const c = contact();
    if (c.name.length < 3) return setError("Please enter your full name.");
    if (!/^[6-9]\d{9}$/.test(c.phone)) return setError("Please enter a 10 digit Indian mobile number.");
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
    const q = new URLSearchParams(window.location.search);
    const ad = [q.get("utm_source"), q.get("utm_campaign")].filter(Boolean).join("/");
    try {
      await axios.post(`${API}/leads`, {
        ...contact(),
        otp,
        // The backend keeps 100 characters here; it has no separate field for the ad
        apartment: [form.home || "Any home", topic, ad && `Ad: ${ad}`].filter(Boolean).join(", ").slice(0, 100),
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
      <div className="ps-form" role="status">
        <h2>Thank you, {form.name.trim().split(" ")[0]}.</h2>
        <p>{doneText} Questions now? <a href={`tel:+${PHONE}`}>Call us</a>.</p>
      </div>
    );
  }

  return (
    <form className="ps-form" onSubmit={step === "otp" ? submit : requestOtp} noValidate>
      <h2>{step === "otp" ? "Enter your OTP" : title}</h2>
      {step === "form" ? (
        <>
          <label>Full name<input value={form.name} onChange={set("name")} autoComplete="name" maxLength={100} /></label>
          <label>Mobile number<input value={form.phone} onChange={set("phone")} type="tel" autoComplete="tel-national" maxLength={11} placeholder="10 digits" /></label>
          <label>Looking for
            <select value={form.home} onChange={set("home")}>
              <option value="">Not sure yet</option>
              {["2 BHK", "3 BHK", "4 BHK"].map((h) => <option key={h}>{h}</option>)}
            </select>
          </label>
          <input className="ps-trap" name="website" value={form.website} onChange={set("website")} tabIndex={-1} autoComplete="off" aria-hidden="true" />
        </>
      ) : (
        <label>Sent to +91 {form.phone}
          <input ref={otpRef} className="ps-otp" value={otp} onChange={(e) => { setOtp(e.target.value.replace(/\D/g, "").slice(0, 4)); setError(""); }} inputMode="numeric" autoComplete="one-time-code" />
        </label>
      )}
      <p className="ps-error" aria-live="polite">{error}</p>
      <button className="ps-btn" disabled={busy}>{busy ? "Please wait…" : step === "otp" ? "Verify and send" : button}</button>
      {step === "otp" ? (
        <p className="ps-links">
          <button type="button" onClick={() => requestOtp()} disabled={busy || resendIn > 0}>{resendIn > 0 ? `Resend in ${resendIn}s` : "Resend OTP"}</button>
          <button type="button" onClick={() => { setStep("form"); setError(""); }}>Change number</button>
        </p>
      ) : (
        <p className="ps-small">We verify your number by OTP. By continuing you agree to a call or message from IndiaDeals about this project. <a href="/info/privacy" target="_blank" rel="noreferrer">Privacy</a></p>
      )}
    </form>
  );
};

export default Prestige150LeadForm;
