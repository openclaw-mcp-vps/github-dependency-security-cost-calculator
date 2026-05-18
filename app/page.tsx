export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] font-medium tracking-wide uppercase">
          GitHub Security Intelligence
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Calculate the Real Cost of Your{" "}
          <span className="text-[#58a6ff]">Security Debt</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Connect your GitHub repos, scan for outdated dependencies with known CVEs, and get a dollar-value report of your security risk — in minutes.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Start Scanning — $15/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for free trial. Cancel anytime.</p>

        {/* Stats bar */}
        <div className="mt-14 grid grid-cols-3 gap-4 border border-[#30363d] rounded-xl bg-[#161b22] p-6">
          <div>
            <div className="text-2xl font-bold text-white">94%</div>
            <div className="text-xs text-[#8b949e] mt-1">of breaches involve known vulns</div>
          </div>
          <div className="border-x border-[#30363d]">
            <div className="text-2xl font-bold text-white">$4.45M</div>
            <div className="text-xs text-[#8b949e] mt-1">avg cost of a data breach</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">60 days</div>
            <div className="text-xs text-[#8b949e] mt-1">avg time to detect a breach</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff] rounded-xl bg-[#161b22] p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-wide mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited GitHub repo scans",
              "CVE & npm audit cross-reference",
              "Dollar-value security debt reports",
              "Severity scoring (Critical / High / Medium)",
              "Remediation priority recommendations",
              "PDF & CSV export",
              "Email alerts for new vulnerabilities",
              "Up to 5 team members"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
          <p className="mt-3 text-xs text-[#6e7681]">Secure checkout via Lemon Squeezy</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          <div className="border border-[#30363d] rounded-lg bg-[#161b22] p-5">
            <h3 className="font-semibold text-white mb-2">How does the cost calculation work?</h3>
            <p className="text-sm text-[#8b949e]">We cross-reference your outdated dependencies against the NVD CVE database and npm audit advisories. Each vulnerability is weighted by CVSS severity score and mapped to industry breach cost data (IBM Cost of a Data Breach Report) to produce a risk-adjusted dollar estimate for your specific stack.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg bg-[#161b22] p-5">
            <h3 className="font-semibold text-white mb-2">What GitHub permissions are required?</h3>
            <p className="text-sm text-[#8b949e]">We request read-only access to your repository contents and dependency manifests (package.json, requirements.txt, Gemfile, etc.). We never write to your repos or access private data beyond dependency files.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg bg-[#161b22] p-5">
            <h3 className="font-semibold text-white mb-2">Which package ecosystems are supported?</h3>
            <p className="text-sm text-[#8b949e]">Currently npm/Node.js, PyPI/Python, RubyGems, and Maven/Java. Go modules and Cargo/Rust are on the roadmap for Q2 2025.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#6e7681]">
        © {new Date().getFullYear()} DepSecCost. All rights reserved.
      </footer>
    </main>
  );
}
