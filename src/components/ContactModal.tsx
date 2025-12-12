import { useEffect, useRef, useState } from "react";

export default function ContactModal() {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const firstInputRef = useRef<HTMLInputElement | null>(null);

  // close on escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // focus first input when opening
  useEffect(() => {
    if (open) {
      setTimeout(() => firstInputRef.current?.focus(), 80);
    } else {
      // reset after close
      setTimeout(() => {
        setSending(false);
        setSent(false);
        setEmail("");
        setMessage("");
      }, 200);
    }
  }, [open]);

  // simple validation
  const valid = email.trim().length > 4 && message.trim().length >= 6;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!valid) return;
    setSending(true);

    // simulate send
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setTimeout(() => setOpen(false), 1100);
    }, 900);
  }

  return (
    <div>
      <button
        onClick={() => setOpen(true)}
        className="px-5 py-2 rounded-lg bg-indigo-600 text-white shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
      >
        Contact Us
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-title"
        >
          {/* backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          {/* dialog */}
          <div
            ref={dialogRef}
            className="relative bg-white rounded-2xl w-full max-w-md p-6 shadow-xl z-10"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="contact-title" className="text-lg font-semibold text-slate-900">
                  Send a quick message
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  We'll reply to your email. No spam — promise.
                </p>
              </div>

              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="text-slate-400 hover:text-slate-600"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form className="mt-4 grid gap-3" onSubmit={submit}>
              <label className="text-sm text-slate-700">Your email</label>
              <input
                ref={firstInputRef}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full border px-3 py-2 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200"
                required
              />

              <label className="text-sm text-slate-700">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                placeholder="Short message..."
                className="w-full border px-3 py-2 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200"
                required
                minLength={6}
              />

              <div className="flex items-center justify-end gap-3 mt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-4 py-2 rounded-md text-slate-700 border hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={!valid || sending}
                  className={`px-4 py-2 rounded-md text-white ${valid ? "bg-indigo-600 hover:bg-indigo-700" : "bg-indigo-300 cursor-not-allowed"} transition`}
                >
                  {sending ? "Sending..." : sent ? "Sent ✓" : "Send"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
