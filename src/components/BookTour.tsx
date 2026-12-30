import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, CircleAlert, Clock, MapPin, MessageCircle, Phone, RotateCcw } from "lucide-react";
import { bookingForm, lottie, school } from "../data/schoolData";
import { AnimatedLogo } from "./AnimatedLogo";
import { LottieSlot } from "./LottieSlot";
import { Reveal } from "./Reveal";

type Values = { parentName: string; childAge: string; phone: string; visitDay: string };
type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { parentName: "", childAge: "", phone: "", visitDay: "" };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.parentName.trim().length < 2) e.parentName = "Please tell us your name.";
  if (!v.childAge) e.childAge = "Please choose the class you're interested in.";
  const digits = v.phone.replace(/\D/g, "");
  if (!digits) e.phone = "We need a number to confirm your visit.";
  else if (digits.length < 10 || digits.length > 13) e.phone = "Please enter a valid 10-digit phone number.";
  if (!v.visitDay) e.visitDay = "Pick a day that suits you.";
  return e;
}

/** Lazy-loads canvas-confetti only when needed; skipped for reduced-motion users. */
async function celebrate(origin?: { x: number; y: number }) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const confetti = (await import("canvas-confetti")).default;
  const colors = ["#FF6800", "#0FA3E6", "#13B37D", "#7837EC", "#EB4595"];
  confetti({ particleCount: 90, spread: 75, startVelocity: 38, origin: origin ?? { y: 0.6 }, colors, scalar: 0.9, disableForReducedMotion: true });
}

/** "Tap the Little Bird" — the logo bird hops (soundless) and bursts confetti. */
function TapBird() {
  return (
    <AnimatedLogo
      className="mx-auto h-36 w-36"
      onTap={(el) => {
        const r = el.getBoundingClientRect();
        celebrate({ x: (r.left + r.width / 2) / window.innerWidth, y: (r.top + r.height / 2) / window.innerHeight });
      }}
    />
  );
}

function FieldError({ id, msg }: { id: string; msg?: string }) {
  return (
    <AnimatePresence initial={false}>
      {msg && (
        <motion.p
          id={id}
          initial={{ opacity: 0, y: -4, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, y: -4, height: 0 }}
          className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-600"
        >
          <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" /> {msg}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

const inputBase =
  "mt-1.5 block min-h-[52px] w-full rounded-2xl border bg-white/90 px-4 text-base text-ink placeholder:text-slate-400 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-200/60";

export function BookTour() {
  const uid = useId();
  const [values, setValues] = useState<Values>(empty);
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  const errors = validate(values);
  const show = (k: keyof Values) => (touched[k] || submitted ? errors[k] : undefined);
  const set = (k: keyof Values, v: string) => setValues((s) => ({ ...s, [k]: v }));
  const blur = (k: keyof Values) => setTouched((t) => ({ ...t, [k]: true }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) {
      const first = (Object.keys(errors) as (keyof Values)[])[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    // TODO: send `values` to your backend / Google Form / email service here.
    await new Promise((r) => setTimeout(r, 900));
    setStatus("done");
    celebrate();
  };

  const reset = () => {
    setValues(empty);
    setTouched({});
    setSubmitted(false);
    setStatus("idle");
  };

  const waText = encodeURIComponent(
    `Hi Little Bird! I'd like to book a campus tour.\nName: ${values.parentName}\nClass: ${values.childAge}\nPreferred day: ${values.visitDay}\nPhone: ${values.phone}`,
  );

  return (
    <section id="book-tour" aria-labelledby="tour-title" className="relative py-20 sm:py-28">
      <div className="container-page">
        <Reveal className="glass-strong grid overflow-hidden lg:grid-cols-[0.9fr_1.1fr]">
          {/* Info side */}
          <div className="relative bg-gradient-to-br from-sky-100/90 via-orange-50/80 to-pink-100/80 p-7 sm:p-10">
            <span className="inline-block rounded-full bg-white/80 px-4 py-1.5 font-display text-sm font-semibold text-sky-700">
              Visit us
            </span>
            <h2 id="tour-title" className="mt-4 text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              {bookingForm.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">{bookingForm.subtitle}</p>
            <LottieSlot src={lottie.contactPlane} fallback="plane" className="my-8 h-32 w-32 sm:h-40 sm:w-40" label="Paper plane" />
            <ul className="space-y-3 text-[15px] text-ink">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-pink-500" aria-hidden="true" />
                {school.address.join(", ")}
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" aria-hidden="true" />
                {school.timings[0].label}: {school.timings[0].value}
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                <a href={school.phoneHref} className="font-semibold underline decoration-orange-300 decoration-2 underline-offset-4">
                  {school.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Form side */}
          <div className="relative p-7 sm:p-10" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {status === "done" ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: "spring", stiffness: 160, damping: 18 }}
                  className="flex h-full flex-col items-center justify-center py-6 text-center"
                >
                  <TapBird />
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-ink-soft">Tap the little bird!</p>
                  <h3 className="mt-6 text-3xl font-semibold text-ink">{bookingForm.successTitle}</h3>
                  <p className="mt-3 max-w-sm text-base leading-relaxed text-ink-soft">
                    Thank you, {values.parentName.split(" ")[0]}! {bookingForm.successBody}
                  </p>
                  <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                    <a
                      href={`${school.whatsappHref.split("?")[0]}?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 hover:bg-emerald-600"
                    >
                      <MessageCircle className="h-5 w-5" aria-hidden="true" /> Also send on WhatsApp
                    </a>
                    <button type="button" onClick={reset} className="btn-ghost">
                      <RotateCcw className="h-5 w-5" aria-hidden="true" /> Book another
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form key="form" noValidate onSubmit={onSubmit} exit={{ opacity: 0, y: -10 }} className="flex flex-col gap-5">
                  <div>
                    <label htmlFor={`${uid}-parentName`} className="font-display text-[15px] font-semibold text-ink">
                      Parent's name
                    </label>
                    <input
                      id={`${uid}-parentName`}
                      type="text"
                      autoComplete="name"
                      placeholder="e.g. Priya Sharma"
                      value={values.parentName}
                      onChange={(e) => set("parentName", e.target.value)}
                      onBlur={() => blur("parentName")}
                      aria-invalid={!!show("parentName")}
                      aria-describedby={show("parentName") ? `${uid}-parentName-err` : undefined}
                      className={`${inputBase} ${show("parentName") ? "border-red-300" : "border-white"}`}
                    />
                    <FieldError id={`${uid}-parentName-err`} msg={show("parentName")} />
                  </div>

                  <div>
                    <label htmlFor={`${uid}-childAge`} className="font-display text-[15px] font-semibold text-ink">
                      Class applying for
                    </label>
                    <div className="relative">
                      <select
                        id={`${uid}-childAge`}
                        value={values.childAge}
                        onChange={(e) => set("childAge", e.target.value)}
                        onBlur={() => blur("childAge")}
                        aria-invalid={!!show("childAge")}
                        aria-describedby={show("childAge") ? `${uid}-childAge-err` : undefined}
                        className={`${inputBase} appearance-none pr-12 ${values.childAge ? "" : "text-slate-400"} ${show("childAge") ? "border-red-300" : "border-white"}`}
                      >
                        <option value="" disabled>
                          Select a class
                        </option>
                        {bookingForm.childAges.map((a) => (
                          <option key={a} value={a} className="text-ink">
                            {a}
                          </option>
                        ))}
                      </select>
                      <svg aria-hidden="true" viewBox="0 0 20 20" className="pointer-events-none absolute right-4 top-1/2 mt-[3px] h-5 w-5 -translate-y-1/2 text-ink-soft">
                        <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <FieldError id={`${uid}-childAge-err`} msg={show("childAge")} />
                  </div>

                  <div>
                    <label htmlFor={`${uid}-phone`} className="font-display text-[15px] font-semibold text-ink">
                      Phone number
                    </label>
                    <input
                      id={`${uid}-phone`}
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="10-digit mobile number"
                      value={values.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      onBlur={() => blur("phone")}
                      aria-invalid={!!show("phone")}
                      aria-describedby={show("phone") ? `${uid}-phone-err` : undefined}
                      className={`${inputBase} ${show("phone") ? "border-red-300" : "border-white"}`}
                    />
                    <FieldError id={`${uid}-phone-err`} msg={show("phone")} />
                  </div>

                  <fieldset>
                    <legend className="font-display text-[15px] font-semibold text-ink">Preferred visit day</legend>
                    <div
                      id={`${uid}-visitDay`}
                      tabIndex={-1}
                      className="mt-2 grid grid-cols-3 gap-2 rounded-2xl outline-none"
                      aria-describedby={show("visitDay") ? `${uid}-visitDay-err` : undefined}
                    >
                      {bookingForm.visitDays.map((d) => {
                        const sel = values.visitDay === d;
                        return (
                          <label
                            key={d}
                            className={`flex min-h-[48px] cursor-pointer items-center justify-center rounded-full border text-sm font-semibold transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-sky-200 ${
                              sel ? "border-orange-400 bg-orange-400 text-ink shadow-md shadow-orange-500/30" : "border-white bg-white/80 text-ink-soft hover:bg-white"
                            }`}
                          >
                            <input
                              type="radio"
                              name={`${uid}-day`}
                              value={d}
                              checked={sel}
                              onChange={() => {
                                set("visitDay", d);
                                blur("visitDay");
                              }}
                              className="sr-only"
                            />
                            <span aria-hidden="true">{d.slice(0, 3)}</span>
                            <span className="sr-only">{d}</span>
                          </label>
                        );
                      })}
                    </div>
                    <FieldError id={`${uid}-visitDay-err`} msg={show("visitDay")} />
                  </fieldset>

                  <button type="submit" disabled={status === "sending"} className="btn-primary mt-2 w-full disabled:opacity-70">
                    {status === "sending" ? (
                      <>
                        <motion.span
                          className="h-5 w-5 rounded-full border-[3px] border-ink/30 border-t-ink"
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                          aria-hidden="true"
                        />
                        Booking…
                      </>
                    ) : (
                      <>
                        <CalendarCheck className="h-5 w-5" aria-hidden="true" /> Book my visit
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-ink-soft">We'll only use your number to arrange your visit. No spam, promise.</p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
