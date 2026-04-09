""import Image from "next/image";
import Link from "next/link";

const features = [
  {
    icon: "📥",
    title: "Import Any File",
    desc: "Upload CSV or Excel files directly from your device. Automatic column detection — no setup required.",
  },
  {
    icon: "🔧",
    title: "Auto Phone Cleaning",
    desc: "Strips spaces, brackets, dashes. Standardises every number to Local, International (+), or International (no +) format.",
  },
  {
    icon: "🌍",
    title: "Country Detection",
    desc: "Matches every number to its country using international dial codes. Covers 50+ countries including Ghana, Nigeria, Kenya, UK, USA.",
  },
  {
    icon: "🚫",
    title: "Duplicate Removal",
    desc: "Automatically detects and removes duplicate phone numbers across all imported files.",
  },
  {
    icon: "🔍",
    title: "Filter & Segment",
    desc: "Filter contacts by country or status. Split large lists into equal campaign-sized batches instantly.",
  },
  {
    icon: "📤",
    title: "Export Anywhere",
    desc: "Export as CSV or Excel — ready for any SMS platform, WhatsApp bulk sender, CRM, or marketing tool.",
  },
];

const freeFeatures = [
  "Up to 500 contacts per session",
  "Phone number cleaning & formatting",
  "Duplicate removal",
  "Country detection & filtering",
  "CSV export",
  "No account required",
];

const proFeatures = [
  "Up to 500,000 contacts per session",
  "Unlimited file imports & merging",
  "Excel export",
  "Bulk split export (campaign batches)",
  "Session history with one-tap share",
  "One-time purchase — no subscription",
];

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.marketingcontact.contact_manager";

export default function Home() {
  return (
    <main className="bg-white text-gray-900">
      {/* NAV */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="Contact Formatter Pro" width={36} height={36} className="rounded-lg" />
            <span className="font-bold text-gray-900 text-sm sm:text-base">Contact Formatter Pro</span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <a href="#features" className="text-gray-600 hover:text-gray-900 hidden sm:block">Features</a>
            <a href="#pricing" className="text-gray-600 hover:text-gray-900 hidden sm:block">Pricing</a>
            <Link href="/privacy-policy" className="text-gray-600 hover:text-gray-900 hidden sm:block">Privacy</Link>
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Get App
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="bg-gradient-to-br from-green-50 to-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <Image src="/logo.png" alt="Contact Formatter Pro" width={96} height={96} className="rounded-2xl shadow-lg" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            Turn messy contact lists into<br />
            <span className="text-green-600">campaign-ready data</span> — in seconds.
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Import raw CSV or Excel files, automatically clean every phone number,
            remove duplicates, filter by country, and export polished lists — all on your Android device.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-md transition-colors">
              <PlayStoreIcon />
              Download on Google Play
            </a>
            <a href="#features"
              className="inline-flex items-center justify-center gap-2 border-2 border-green-600 text-green-700 hover:bg-green-50 px-8 py-4 rounded-xl font-semibold text-lg transition-colors">
              See Features
            </a>
          </div>
          <p className="text-sm text-gray-400 mt-4">Free to download · Android · No account required</p>
        </div>
      </section>

      {/* PROBLEM STRIP */}
      <section className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-gray-400 text-sm font-semibold uppercase tracking-wider mb-6">The problem every marketer knows</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {[
              { before: "+233 (024) 123-4567", after: "+233241234567", label: "Inconsistent formats" },
              { before: "0241234567 × 3", after: "0241234567 × 1", label: "Duplicate numbers" },
              { before: "Unknown country", after: "🇬🇭 Ghana — 1,204 contacts", label: "No country breakdown" },
            ].map((item) => (
              <div key={item.label} className="bg-gray-800 rounded-xl p-5">
                <p className="text-red-400 font-mono text-sm mb-2 line-through">{item.before}</p>
                <p className="text-green-400 font-mono text-sm mb-3">{item.after}</p>
                <p className="text-gray-400 text-xs font-medium uppercase tracking-wide">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">Everything you need to clean your lists</h2>
          <p className="text-center text-gray-500 mb-12 max-w-xl mx-auto">
            Built for business owners, marketers, NGOs, and anyone who works with large contact datasets.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-shadow">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-green-50 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">How it works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 text-center">
            {[
              { step: "1", title: "Import", desc: "Upload your CSV or Excel file from device storage" },
              { step: "2", title: "Configure", desc: "Choose output format and processing options" },
              { step: "3", title: "Process", desc: "App cleans, deduplicates, and detects countries instantly" },
              { step: "4", title: "Export", desc: "Download your clean list or share it directly" },
            ].map((item) => (
              <div key={item.step} className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-green-600 text-white text-xl font-bold flex items-center justify-center mb-3 shadow">
                  {item.step}
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRIVACY STRIP */}
      <section className="bg-gray-900 text-white py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-4xl mb-3">🔒</div>
          <h3 className="text-xl font-bold mb-2">100% On-Device Processing</h3>
          <p className="text-gray-400 text-sm">
            Your contact data never leaves your phone. No servers, no accounts, no uploads.
          </p>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">Simple, honest pricing</h2>
          <p className="text-center text-gray-500 mb-12">No subscription. No recurring fees. Pay once, own it forever.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="border-2 border-gray-200 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-1">Free</h3>
              <p className="text-4xl font-extrabold text-gray-900 mb-1">$0</p>
              <p className="text-gray-400 text-sm mb-6">Always free</p>
              <ul className="space-y-3 mb-8">
                {freeFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-green-500 mt-0.5">✓</span>{f}
                  </li>
                ))}
              </ul>
              <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer"
                className="block text-center border-2 border-green-600 text-green-700 hover:bg-green-50 px-6 py-3 rounded-xl font-semibold transition-colors">
                Download Free
              </a>
            </div>
            <div className="border-2 border-green-600 rounded-2xl p-8 bg-green-50 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                MOST POPULAR
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">Pro</h3>
              <p className="text-4xl font-extrabold text-gray-900 mb-1">One-time</p>
              <p className="text-gray-400 text-sm mb-6">In-app purchase · Pay once</p>
              <ul className="space-y-3 mb-8">
                {proFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-green-600 mt-0.5 font-bold">✓</span>{f}
                  </li>
                ))}
              </ul>
              <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer"
                className="block text-center bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors shadow-md">
                Get Pro on Play Store
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-green-600 text-white py-16 px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to clean your first list?</h2>
        <p className="text-green-100 mb-8 text-lg">Free to download. Works offline. No account needed.</p>
        <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-white text-green-700 hover:bg-green-50 px-8 py-4 rounded-xl font-bold text-lg shadow-lg transition-colors">
          <PlayStoreIcon className="text-green-700" />
          Download on Google Play
        </a>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-10 px-4">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="Logo" width={28} height={28} className="rounded-md" />
            <span className="text-white font-semibold">Contact Formatter Pro</span>
            <span className="text-gray-500">by Banditor</span>
          </div>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <a href="mailto:benardgomashie@gmail.com" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p>&copy; 2026 Banditor. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}

function PlayStoreIcon({ className = "text-white" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`w-6 h-6 fill-current ${className}`} xmlns="http://www.w3.org/2000/svg">
      <path d="M3.18 23.76c.33.18.7.22 1.06.13l12.04-6.95-2.76-2.76-10.34 9.58zm16.4-10.98L16.9 11.1 3.87.65C3.52.44 3.1.4 2.73.6L14.81 12.7l4.77.08zm1.4.8l-2.12-1.22-2.35 2.35 2.35 2.35 2.14-1.23c.6-.35.6-1.9-.02-2.25zM4.24.24C3.88.13 3.51.17 3.18.35L14.03 11.2 16.79 8.44 4.24.24z" />
    </svg>
  );
}
