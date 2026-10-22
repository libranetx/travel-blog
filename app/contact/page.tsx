import type { Metadata } from "next";
import { Mail, MapPin, Send } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch — I'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-center gap-4 mb-10">
        <div className="h-12 w-12 rounded-2xl gradient-brand flex items-center justify-center text-white flex-shrink-0">
          <Mail className="h-6 w-6" aria-hidden />
        </div>
        <div>
          <h1 className="font-display text-4xl font-bold text-foreground">Get in Touch</h1>
          <p className="text-muted">I&apos;d love to hear from you</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl bg-surface border border-border p-6 space-y-4">
            <div className="flex items-center gap-3 text-sm text-muted">
              <Mail className="h-4 w-4 text-brand flex-shrink-0" aria-hidden />
              <span>hello@example.com</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted">
              <MapPin className="h-4 w-4 text-green flex-shrink-0" aria-hidden />
              <span>Somewhere in the world</span>
            </div>
          </div>
          <p className="text-sm text-subtle px-1">
            Response time is usually within 2–3 days. For collaborations,
            press enquiries, or just to say hi — all messages are welcome.
          </p>
        </div>

        {/* Form — wired to Server Action in Phase 3 */}
        <form
          className="lg:col-span-3 rounded-2xl bg-surface border border-border p-6 sm:p-8 space-y-5"
          aria-label="Contact form"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-foreground mb-1.5">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your name"
                className="w-full rounded-lg border border-border bg-surface-raised px-4 py-2.5 text-sm text-foreground placeholder:text-subtle focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-foreground mb-1.5">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="w-full rounded-lg border border-border bg-surface-raised px-4 py-2.5 text-sm text-foreground placeholder:text-subtle focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="block text-sm font-medium text-foreground mb-1.5">
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="What's this about?"
              className="w-full rounded-lg border border-border bg-surface-raised px-4 py-2.5 text-sm text-foreground placeholder:text-subtle focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-foreground mb-1.5">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              placeholder="Tell me what's on your mind…"
              className="w-full rounded-lg border border-border bg-surface-raised px-4 py-2.5 text-sm text-foreground placeholder:text-subtle focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold text-sm gradient-brand text-white hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            <Send className="h-4 w-4" aria-hidden />
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
