import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { sendEnquiryOtp, submitEnquiry } from "../../api/api";

// Enquiry form: opens by itself as soon as any website page opens
// (with the page behind it blurred) — until the visitor has sent an enquiry in this visit.
// Name + mobile are required, and the mobile is verified with an OTP before the lead is saved.

const AUTO_OPEN_AFTER_MS = 800; // just enough for the page (and its property) to load
const SUBMITTED_KEY = "enquirySubmitted";

// pages where the form is not offered at all
const isHiddenPage = (path) => /^\/(mydashboard|login|user|post-property|edit-property|myindiadeals|create-campaign|preview-campaign)/i.test(path);

const mobile10 = (m) => String(m || "").replace(/\D/g, "").slice(-10);
const errMsg = (err, fallback) => err?.response?.data?.message || fallback;

export default function EnquiryPopup() {
  const { pathname } = useLocation();
  const user = useSelector((s) => s.user);
  const current = useSelector((s) => s.propertyid?.data);

  const [open, setOpen] = useState(false);
  const [step, setStep] = useState("form"); // form -> otp -> done
  const [form, setForm] = useState({ Name: "", PhoneNumber: "", email: "", Requirements: "" });
  const [otp, setOtp] = useState("");
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [resendIn, setResendIn] = useState(0);
  const otpRef = useRef(null);

  // the property / project this page is about (store may still hold the previous page's one)
  const pageProperty =
    current?._id &&
    ((current.npxid && pathname.includes(`npxid-${current.npxid}`)) || (current.spid && pathname.includes(`spid-${current.spid}`)))
      ? current
      : null;

  // prefill from the logged-in user
  useEffect(() => {
    setForm((f) => ({
      ...f,
      Name: f.Name || user?.name || "",
      PhoneNumber: f.PhoneNumber || mobile10(user?.mobile),
      email: f.email || user?.email || "",
    }));
  }, [user?.name, user?.mobile, user?.email]);

  // open by itself whenever a page opens
  useEffect(() => {
    if (isHiddenPage(pathname) || sessionStorage.getItem(SUBMITTED_KEY)) return;
    const t = setTimeout(() => setOpen(true), AUTO_OPEN_AFTER_MS);
    return () => clearTimeout(t);
  }, [pathname]);

  // the page behind the form doesn't scroll while it is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  useEffect(() => { if (step === "otp") otpRef.current?.focus(); }, [step]);

  const close = () => {
    setOpen(false);
    if (step === "done") { setStep("form"); setOtp(""); setForm((f) => ({ ...f, Requirements: "" })); }
  };

  const set = (k) => (e) => {
    const v = k === "PhoneNumber" ? e.target.value.replace(/\D/g, "").slice(0, 10) : e.target.value;
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((er) => ({ ...er, [k]: "", api: "" }));
  };

  const validate = () => {
    const er = {};
    if (!form.Name.trim()) er.Name = "Name is required";
    if (!/^[6-9]\d{9}$/.test(form.PhoneNumber)) er.PhoneNumber = "Enter a valid 10 digit mobile number";
    if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim())) er.email = "Enter a valid email";
    setErrors(er);
    return !Object.keys(er).length;
  };

  const requestOtp = async () => {
    if (!validate()) return;
    setBusy(true);
    try {
      await sendEnquiryOtp(form.PhoneNumber);
      setStep("otp");
      setOtp("");
      setResendIn(30);
    } catch (err) {
      setErrors({ api: errMsg(err, "Could not send OTP, please try again") });
    } finally {
      setBusy(false);
    }
  };

  const verifyAndSubmit = async () => {
    if (!/^\d{4,6}$/.test(otp)) return setErrors({ otp: "Enter the OTP sent to your mobile" });
    setBusy(true);
    try {
      await submitEnquiry({
        ...form,
        Name: form.Name.trim(),
        email: form.email.trim(),
        otp,
        property_id: pageProperty?._id || "",
        user_id: user?.id || "",
        page: window.location.href,
      });
      sessionStorage.setItem(SUBMITTED_KEY, "1");
      setStep("done");
      // Google Ads "Submit lead form" conversion (snippet in index.html)
      try { window.gtag_report_conversion?.(); } catch { /* tracking must never break the form */ }
    } catch (err) {
      setErrors({ otp: errMsg(err, "Could not submit, please try again") });
    } finally {
      setBusy(false);
    }
  };

  if (isHiddenPage(pathname)) return null;

  const input = "w-full h-11 rounded-lg border border-gray-300 px-3 text-sm outline-none focus:border-[#2F73D9]";
  const title = pageProperty?.projectname ? `Enquire about ${pageProperty.projectname}` : "Get the best property deals";

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/40 p-4 backdrop-blur-md" onClick={close}>
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={close} aria-label="Close" className="absolute right-4 top-3 text-2xl leading-none text-gray-400 hover:text-gray-700">×</button>

            {step === "done" ? (
              <div className="py-6 text-center">
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600">✓</div>
                <h3 className="text-lg font-bold text-gray-900">Thank you, {form.Name.split(" ")[0]}!</h3>
                <p className="mt-1 text-sm text-gray-500">Our property expert will call you shortly.</p>
                <button onClick={close} className="mt-5 h-11 w-full rounded-lg bg-[#2F73D9] text-sm font-semibold text-white">Close</button>
              </div>
            ) : (
              <>
                <h3 className="pr-6 text-lg font-bold text-gray-900">{title}</h3>
                <p className="mb-4 mt-1 text-sm text-gray-500">Share your details and our expert will call you back.</p>

                {step === "form" ? (
                  <div className="flex flex-col gap-3">
                    <div>
                      <input value={form.Name} onChange={set("Name")} placeholder="Name *" className={input} maxLength={100} />
                      {errors.Name && <p className="mt-1 text-xs text-red-500">{errors.Name}</p>}
                    </div>
                    <div>
                      <div className="flex">
                        <span className="flex h-11 items-center rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 px-3 text-sm text-gray-600">+91</span>
                        <input value={form.PhoneNumber} onChange={set("PhoneNumber")} type="tel" inputMode="numeric" placeholder="Mobile number *" className={`${input} rounded-l-none`} />
                      </div>
                      {errors.PhoneNumber && <p className="mt-1 text-xs text-red-500">{errors.PhoneNumber}</p>}
                    </div>
                    <div>
                      <input value={form.email} onChange={set("email")} type="email" placeholder="Email (optional)" className={input} maxLength={150} />
                      {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                    </div>
                    <textarea value={form.Requirements} onChange={set("Requirements")} rows={3} maxLength={1000} placeholder="Your requirement (optional) — e.g. 3 BHK in Noida under 1.5 Cr" className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#2F73D9]" />
                    {errors.api && <p className="text-xs text-red-500">{errors.api}</p>}
                    <button onClick={requestOtp} disabled={busy} className="h-11 w-full rounded-lg bg-[#2F73D9] text-sm font-semibold text-white disabled:opacity-60">
                      {busy ? "Sending OTP…" : "Get OTP"}
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <p className="text-sm text-gray-600">
                      OTP sent to <b>+91 {form.PhoneNumber}</b>{" "}
                      <button onClick={() => { setStep("form"); setErrors({}); }} className="font-semibold text-[#2F73D9] hover:underline">Change</button>
                    </p>
                    <input
                      ref={otpRef}
                      value={otp}
                      onChange={(e) => { setOtp(e.target.value.replace(/\D/g, "").slice(0, 6)); setErrors({}); }}
                      onKeyDown={(e) => { if (e.key === "Enter") verifyAndSubmit(); }}
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      placeholder="Enter OTP"
                      className={`${input} text-center tracking-[0.4em]`}
                    />
                    {errors.otp && <p className="text-xs text-red-500">{errors.otp}</p>}
                    <button onClick={verifyAndSubmit} disabled={busy} className="h-11 w-full rounded-lg bg-[#2F73D9] text-sm font-semibold text-white disabled:opacity-60">
                      {busy ? "Submitting…" : "Verify & Submit"}
                    </button>
                    <button onClick={requestOtp} disabled={busy || resendIn > 0} className="text-sm font-medium text-[#2F73D9] disabled:text-gray-400">
                      {resendIn > 0 ? `Resend OTP in ${resendIn}s` : "Resend OTP"}
                    </button>
                  </div>
                )}
                <p className="mt-4 text-center text-[11px] text-gray-400">By submitting you agree to be contacted by IndiaDeals Group.</p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
