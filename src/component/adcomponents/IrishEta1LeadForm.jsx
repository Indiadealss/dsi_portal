import { useEffect, useRef, useState } from "react";
import { sendEnquiryOtp, submitEnquiry } from "../../api/api";
import { PHONE, PROPERTY_ID } from "./irishEta1Data";

const errMsg = (err, fallback) => err?.response?.data?.message || fallback;

// Name + mobile, then OTP, then the lead. Uses the portal's own enquiry API, so it reaches the CRM and the mailbox.
const IrishEta1LeadForm = ({ title, topic, button, doneText, home: initialHome = "" }) => {
  const [form, setForm] = useState({ name: "", phone: "", home: initialHome });
  const [step, setStep] = useState("form"); // form | otp | done
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [resendIn, setResendIn] = useState(0);
  const otpRef = useRef(null);
  const phone = form.phone.replace(/\D/g, "");

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);
  useEffect(() => { if (step === "otp") otpRef.current?.focus(); }, [step]);

  const set = (k) => (e) => { setForm((f) => ({ ...f, [k]: e.target.value })); setError(""); };

  const requestOtp = async (e) => {
    e?.preventDefault();
    if (!form.name.trim()) return setError("Please enter your name.");
    if (!/^[6-9]\d{9}$/.test(phone)) return setError("Please enter a 10 digit Indian mobile number.");
    setBusy(true);
    setError("");
    try {
      await sendEnquiryOtp(phone);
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
    const ad = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"]
      .filter((k) => q.get(k)).map((k) => `${k}=${q.get(k).slice(0, 110)}`).join(", ");
    try {
      await submitEnquiry({
        Name: form.name.trim(),
        PhoneNumber: phone,
        email: "",
        Requirements: `Irish Eta 1, Greater Noida: ${topic}. Home: ${form.home || "3 or 4 BHK"}.${ad ? ` Ad: ${ad}` : ""}`,
        otp,
        property_id: PROPERTY_ID,
        user_id: "",
        page: window.location.origin + window.location.pathname,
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
      <div className="ir-form" role="status">
        <h2>Thank you, {form.name.trim().split(" ")[0]}.</h2>
        <p>{doneText} Questions now? <a href={`tel:+${PHONE}`}>Call us</a>.</p>
      </div>
    );
  }

  return (
    <form className="ir-form" onSubmit={step === "otp" ? submit : requestOtp} noValidate>
      <h2>{step === "otp" ? "Enter your OTP" : title}</h2>
      {step === "form" ? (
        <>
          <label>Name<input value={form.name} onChange={set("name")} autoComplete="name" maxLength={100} /></label>
          <label>Mobile number<input value={form.phone} onChange={set("phone")} type="tel" autoComplete="tel-national" maxLength={11} placeholder="10 digits" /></label>
          <label>Looking for
            <select value={form.home} onChange={set("home")}>
              <option value="">3 or 4 BHK, not sure yet</option>
              <option>3 BHK</option>
              <option>4 BHK</option>
            </select>
          </label>
        </>
      ) : (
        <label>Sent to +91 {phone}
          <input ref={otpRef} className="ir-otp" value={otp} onChange={(e) => { setOtp(e.target.value.replace(/\D/g, "").slice(0, 4)); setError(""); }} inputMode="numeric" autoComplete="one-time-code" />
        </label>
      )}
      <p className="ir-error" aria-live="polite">{error}</p>
      <button className="ir-btn" disabled={busy}>{busy ? "Please wait…" : step === "otp" ? "Verify and send" : button}</button>
      {step === "otp" ? (
        <p className="ir-links">
          <button type="button" onClick={() => requestOtp()} disabled={busy || resendIn > 0}>{resendIn > 0 ? `Resend in ${resendIn}s` : "Resend OTP"}</button>
          <button type="button" onClick={() => { setStep("form"); setError(""); }}>Change number</button>
        </p>
      ) : (
        <p className="ir-small">We verify your number by OTP. By continuing you agree to a call or message from IndiaDeals about this project. <a href="/info/privacy" target="_blank" rel="noreferrer">Privacy</a></p>
      )}
    </form>
  );
};

export default IrishEta1LeadForm;
