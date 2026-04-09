import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Contact Formatter Pro",
};

export default function PrivacyPolicy() {
  return (
    <main className="bg-white min-h-screen">
      <nav className="border-b border-gray-100 py-4 px-4">
        <div className="max-w-3xl mx-auto">
          <Link href="/" className="text-green-600 hover:text-green-700 text-sm font-medium">
            ← Back to home
          </Link>
        </div>
      </nav>

      <article className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-8">
          <strong>App:</strong> Contact Formatter Pro &nbsp;|&nbsp;
          <strong>Developer:</strong> Banditor &nbsp;|&nbsp;
          <strong>Effective date:</strong> April 9, 2026
        </p>

        <p className="text-gray-700 leading-relaxed mb-6">
          This Privacy Policy explains how Contact Formatter Pro (&ldquo;the App&rdquo;) handles your data.
          We are committed to protecting your privacy.
        </p>

        <Section title="1. Data We Access">
          <p>The App requests the following device permissions:</p>
          <ul>
            <li><strong>READ_CONTACTS</strong> — to allow you to import contacts directly from your device address book. This data is processed entirely on your device and is never transmitted to any server.</li>
            <li><strong>Storage / File access</strong> — to read CSV/Excel files you choose to import and to write exported files to your device.</li>
            <li><strong>Internet</strong> — required to display advertisements (see below).</li>
          </ul>
        </Section>

        <Section title="2. Data We Collect">
          <p>We do <strong>not</strong> collect, store, or transmit any personal contact data. All contact processing happens locally on your device.</p>
          <p>The App stores the following data locally on your device only:</p>
          <ul>
            <li>App settings and preferences (via Android SharedPreferences)</li>
            <li>Session history (list of past import sessions, stored locally)</li>
          </ul>
          <p>None of this data is shared with us or any third party.</p>
        </Section>

        <Section title="3. Advertising (Free Users)">
          <p>
            The free version of the App displays advertisements served by <strong>Google AdMob</strong>.
            AdMob may collect and use data to serve personalised ads, including:
          </p>
          <ul>
            <li>Device identifiers (Android Advertising ID)</li>
            <li>IP address and approximate location</li>
            <li>App usage information</li>
          </ul>
          <p>
            This data is governed by{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer"
              className="text-green-600 hover:underline">
              Google&apos;s Privacy Policy
            </a>. You can opt out of personalised ads in your device settings under{" "}
            <em>Google → Ads → Opt out of Ads Personalisation</em>.
          </p>
          <p>
            <strong>Pro users</strong> who have purchased the upgrade do not see ads and are not subject
            to AdMob data collection.
          </p>
        </Section>

        <Section title="4. Children's Privacy">
          <p>
            The App is not directed at children under 13. We do not knowingly collect personal
            information from children.
          </p>
        </Section>

        <Section title="5. Third-Party Services">
          <p>The App uses the following third-party SDK:</p>
          <ul>
            <li>
              <a href="https://admob.google.com" target="_blank" rel="noopener noreferrer"
                className="text-green-600 hover:underline">
                Google AdMob
              </a>{" "}
              — advertising (free users only)
            </li>
          </ul>
        </Section>

        <Section title="6. Data Security">
          <p>
            All contact data remains on your device at all times. We do not operate any servers or
            databases linked to this App.
          </p>
        </Section>

        <Section title="7. Changes to This Policy">
          <p>
            We may update this policy occasionally. Any changes will be reflected by updating the
            effective date above. Continued use of the App after changes constitutes acceptance of
            the updated policy.
          </p>
        </Section>

        <Section title="8. Contact Us">
          <p>
            If you have any questions about this Privacy Policy, please contact us at:{" "}
            <a href="mailto:benardgomashie@gmail.com" className="text-green-600 hover:underline">
              benardgomashie@gmail.com
            </a>
          </p>
        </Section>

        <p className="text-gray-400 text-sm mt-12 pt-6 border-t border-gray-100">
          &copy; 2026 Banditor. All rights reserved.
        </p>
      </article>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-3">{title}</h2>
      <div className="text-gray-700 leading-relaxed space-y-3">{children}</div>
    </div>
  );
}
