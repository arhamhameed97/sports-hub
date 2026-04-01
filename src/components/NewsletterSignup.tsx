"use client";

export function NewsletterSignup() {
  return (
    <form
      className="mt-4 flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
      }}
    >
      <label htmlFor="footer-email" className="sr-only">
        Email
      </label>
      <input
        id="footer-email"
        type="email"
        placeholder="you@email.com"
        className="min-w-0 flex-1 rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-soft focus:border-court focus:outline-none focus:ring-1 focus:ring-court"
      />
      <button
        type="submit"
        className="shrink-0 rounded-md bg-court px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-court-light"
      >
        Join
      </button>
    </form>
  );
}
