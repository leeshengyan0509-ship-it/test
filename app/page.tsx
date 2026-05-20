import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-5 max-w-6xl mx-auto">
        <div className="text-xl font-bold text-brand-700">CoverAI</div>
        <Link
          href="/generate"
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Get Started
        </Link>
      </nav>

      {/* Hero */}
      <section className="px-6 py-20 text-center max-w-4xl mx-auto">
        <div className="inline-block rounded-full bg-brand-50 px-4 py-1 text-sm font-medium text-brand-700 mb-6">
          Trusted by 1,000+ job seekers
        </div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900">
          Land your dream job with an{" "}
          <span className="text-brand-600">AI-crafted cover letter</span>
        </h1>
        <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto">
          Paste the job description and your resume. Get a tailored,
          professional cover letter in 30 seconds. Only $3.99 per letter.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Link
            href="/generate"
            className="rounded-lg bg-brand-600 px-8 py-4 text-lg font-semibold text-white hover:bg-brand-700 shadow-lg"
          >
            Generate My Cover Letter →
          </Link>
        </div>
        <p className="mt-4 text-sm text-gray-500">
          No subscription. Pay only when you need one.
        </p>
      </section>

      {/* Features */}
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">How it works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            num="1"
            title="Paste job description"
            desc="Copy any job posting from LinkedIn, Indeed, or company websites."
          />
          <FeatureCard
            num="2"
            title="Add your resume"
            desc="Paste your resume text. Our AI matches your skills to the role."
          />
          <FeatureCard
            num="3"
            title="Get your letter"
            desc="Receive a tailored, professional cover letter you can send today."
          />
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 py-20 bg-gray-50" id="pricing">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Simple, fair pricing</h2>
          <p className="text-gray-600 mb-12">
            Pay only for what you need. No subscriptions.
          </p>
          <div className="rounded-2xl bg-white p-10 shadow-xl border border-gray-200 max-w-md mx-auto">
            <div className="text-sm font-semibold text-brand-600 uppercase tracking-wider">
              One-time payment
            </div>
            <div className="mt-4 flex items-baseline justify-center gap-2">
              <span className="text-6xl font-bold">$3.99</span>
              <span className="text-gray-500">/ letter</span>
            </div>
            <ul className="mt-8 space-y-3 text-left">
              <Bullet>Tailored to the specific job posting</Bullet>
              <Bullet>Professional tone, ATS-friendly</Bullet>
              <Bullet>Generated in under 30 seconds</Bullet>
              <Bullet>Unlimited regenerations within 24h</Bullet>
            </ul>
            <Link
              href="/generate"
              className="mt-8 block w-full rounded-lg bg-brand-600 px-6 py-3 text-center font-semibold text-white hover:bg-brand-700"
            >
              Generate Now
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-20 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">FAQ</h2>
        <div className="space-y-6">
          <FAQ
            q="Is the cover letter unique?"
            a="Yes. Each cover letter is generated based on your specific resume and the exact job description you paste. No two letters are the same."
          />
          <FAQ
            q="Can I edit the result?"
            a="Absolutely. You can copy the text and edit it however you like before sending."
          />
          <FAQ
            q="Will it pass ATS systems?"
            a="Yes. Our AI uses standard formatting and includes keywords from the job description, which helps with applicant tracking systems."
          />
          <FAQ
            q="Do you store my data?"
            a="No. We don't save your resume or job descriptions. Everything is processed in real-time and discarded."
          />
        </div>
      </section>

      <footer className="border-t border-gray-200 px-6 py-10 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} CoverAI. Built with AI for job seekers
        worldwide.
      </footer>
    </main>
  );
}

function FeatureCard({
  num,
  title,
  desc,
}: {
  num: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-xl bg-white p-6 border border-gray-200">
      <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-600 font-bold flex items-center justify-center bg-brand-50">
        {num}
      </div>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-gray-600">{desc}</p>
    </div>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <span className="text-brand-600 font-bold">✓</span>
      <span className="text-gray-700">{children}</span>
    </li>
  );
}

function FAQ({ q, a }: { q: string; a: string }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6">
      <h3 className="font-semibold text-gray-900">{q}</h3>
      <p className="mt-2 text-gray-600">{a}</p>
    </div>
  );
}
