"use client";

import { useState } from "react";
import Link from "next/link";

export default function GeneratePage() {
  const [resume, setResume] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [tone, setTone] = useState("professional");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  // For demo: free preview generates a SHORT letter
  // Full unlimited 24h access requires payment
  const handleGenerate = async (preview = true) => {
    setError("");
    setResult("");
    if (!resume.trim() || !jobDesc.trim()) {
      setError("Please fill in both your resume and the job description.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume, jobDesc, tone, preview }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.letter);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "Checkout failed");
      }
    } catch (err) {
      setError("Checkout error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      <Link href="/" className="text-brand-600 text-sm font-medium">
        ← Back to home
      </Link>
      <h1 className="mt-4 text-4xl font-bold">Generate your cover letter</h1>
      <p className="mt-2 text-gray-600">
        Free preview available. Unlock unlimited full letters for $3.99.
      </p>

      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Your resume (paste full text)
          </label>
          <textarea
            value={resume}
            onChange={(e) => setResume(e.target.value)}
            rows={10}
            placeholder="Paste your resume here..."
            className="w-full rounded-lg border border-gray-300 p-3 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Job description
          </label>
          <textarea
            value={jobDesc}
            onChange={(e) => setJobDesc(e.target.value)}
            rows={10}
            placeholder="Paste the job posting here..."
            className="w-full rounded-lg border border-gray-300 p-3 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none"
          />
        </div>
      </div>

      <div className="mt-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Tone
        </label>
        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          className="rounded-lg border border-gray-300 p-2"
        >
          <option value="professional">Professional</option>
          <option value="friendly">Friendly</option>
          <option value="enthusiastic">Enthusiastic</option>
          <option value="confident">Confident</option>
        </select>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          onClick={() => handleGenerate(true)}
          disabled={loading}
          className="rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white hover:bg-gray-800 disabled:opacity-50"
        >
          {loading ? "Generating..." : "Free Preview (short)"}
        </button>
        <button
          onClick={handleCheckout}
          disabled={loading}
          className="rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700 disabled:opacity-50 shadow-lg"
        >
          Unlock full letter — $3.99
        </button>
      </div>

      {error && (
        <div className="mt-6 rounded-lg bg-red-50 border border-red-200 p-4 text-red-700">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-8 rounded-xl bg-white border border-gray-200 p-6 shadow">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Your cover letter</h2>
            <button
              onClick={() => navigator.clipboard.writeText(result)}
              className="rounded-md bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200"
            >
              Copy
            </button>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-gray-800">
            {result}
          </pre>
        </div>
      )}
    </main>
  );
}
