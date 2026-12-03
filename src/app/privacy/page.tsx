import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { config } from "@/data/config";

export const metadata: Metadata = {
  title: `Privacy Policy | ${config.author}`,
  description: `How personal data is handled on ${config.site}.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="3 December 2026">
      <p>
        This policy explains how personal data is handled on this website,
        in line with Regulation (EU) 2016/679 (GDPR).
      </p>

      <h2>Data controller</h2>
      <p>
        {config.author}, contactable at{" "}
        <a href={`mailto:${config.email}`}>{config.email}</a>.
      </p>

      <h2>Data collected and why</h2>
      <p>
        <strong>Contact form.</strong> If you write to me through the contact
        form, I receive the name, email address and message you type. I use
        them only to read and reply to your message. The legal basis is taking
        steps at your request before a possible agreement (Art. 6(1)(b) GDPR)
        or, for general enquiries, my legitimate interest in answering you
        (Art. 6(1)(f)).
      </p>
      <p>
        <strong>Abuse prevention.</strong> To stop spam, the contact form
        checks your IP address against a short-lived counter. The counter
        expires within 24 hours and is not linked to your message. The legal
        basis is my legitimate interest in keeping the form secure (Art.
        6(1)(f)).
      </p>
      <p>
        <strong>Analytics.</strong> The site uses Umami, which does not use
        cookies and reports only aggregate statistics. If you accept analytics
        cookies, it also uses Google Analytics. See the{" "}
        <Link href="/cookies">cookie policy</Link>. Google Analytics runs only with
        your consent (Art. 6(1)(a)), which you can withdraw at any time.
      </p>
      <p>
        <strong>Server logs.</strong> The hosting provider processes technical
        data such as IP address and request details to deliver the site and
        keep it secure.
      </p>

      <h2>Recipients</h2>
      <ul>
        <li>
          Resend, which delivers contact form messages to my mailbox.
        </li>
        <li>Vercel, which hosts the website.</li>
        <li>
          Google, only if you accept analytics cookies, for Google Analytics.
        </li>
      </ul>
      <p>
        Some of these providers are based in the United States. Transfers rely
        on the EU-US Data Privacy Framework or Standard Contractual Clauses.
        I do not sell your data.
      </p>

      <h2>Retention</h2>
      <p>
        Contact messages are kept for as long as needed to handle your request
        and for up to 12 months afterwards, then deleted. Analytics data is
        kept according to the retention settings of each analytics tool.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask me for access to your data, correction, deletion,
        restriction, portability, or object to processing based on legitimate
        interest. To withdraw cookie consent, use Cookie settings in the
        footer. Write to <a href={`mailto:${config.email}`}>{config.email}</a>{" "}
        and I will reply within one month. You also have the right to lodge a
        complaint with the Italian data protection authority, the{" "}
        <a
          href="https://www.garanteprivacy.it"
          target="_blank"
          rel="noopener noreferrer"
        >
          Garante per la protezione dei dati personali
        </a>
        .
      </p>

      <h2>Changes</h2>
      <p>
        I may update this policy. The date at the top shows the latest
        revision.
      </p>
    </LegalPage>
  );
}
