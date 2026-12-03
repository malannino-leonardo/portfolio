import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { CookieSettingsButton } from "@/components/cookie-consent";
import { config } from "@/data/config";

export const metadata: Metadata = {
  title: `Cookie Policy | ${config.author}`,
  description: `Which cookies and browser storage ${config.site} uses.`,
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <LegalPage title="Cookie Policy" updated="3 December 2026">
      <p>
        This page explains which cookies and similar technologies this website
        uses. For how personal data is handled in general, read the{" "}
        <Link href="/privacy">privacy policy</Link>.
      </p>

      <h2>Technical storage</h2>
      <p>
        These items are stored in your browser to make the site work as you
        expect. They are needed for features you use and do not require
        consent. They are never sent to advertisers.
      </p>
      <ul>
        <li>
          <strong>theme</strong>: remembers light or dark mode.
        </li>
        <li>
          <strong>term-key-sound</strong>: remembers the key sound setting in
          the terminal page.
        </li>
        <li>
          <strong>cookie-consent</strong>: remembers your choice about
          analytics cookies.
        </li>
      </ul>

      <h2>Analytics cookies (Google Analytics)</h2>
      <p>
        If you accept, Google Analytics measures how visitors use the site
        (pages viewed, approximate location, device type). These cookies are
        set only after you accept.
      </p>
      <ul>
        <li>
          <strong>_ga</strong>: distinguishes visitors. Lasts 2 years.
        </li>
        <li>
          <strong>_ga_&lt;container id&gt;</strong>: keeps session state.
          Lasts 2 years.
        </li>
      </ul>
      <p>
        Google acts as a provider of this service and may process data in the
        United States. See{" "}
        <a
          href="https://policies.google.com/technologies/cookies"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google&apos;s cookie information
        </a>
        .
      </p>

      <h2>Cookie-free analytics</h2>
      <p>
        The site also uses Umami, which does not set cookies and does not
        track you across sites.
      </p>

      <h2>Change your choice</h2>
      <p>
        You can accept or reject analytics cookies at any time. Rejecting
        removes the Google Analytics cookies from this site.
      </p>
      <p>
        <CookieSettingsButton className="rounded-md border border-input px-4 py-2 text-sm text-foreground" />
      </p>
      <p>
        You can also delete cookies from your browser settings. Contact:{" "}
        <a href={`mailto:${config.email}`}>{config.email}</a>.
      </p>
    </LegalPage>
  );
}
