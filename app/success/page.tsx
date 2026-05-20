import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-md text-center">
        <div className="w-20 h-20 rounded-full bg-green-100 mx-auto flex items-center justify-center text-4xl">
          ✓
        </div>
        <h1 className="mt-6 text-3xl font-bold text-gray-900">
          Payment successful!
        </h1>
        <p className="mt-4 text-gray-600">
          You now have 24-hour unlimited access. Go generate your perfect cover
          letter!
        </p>
        <Link
          href="/generate"
          className="mt-8 inline-block rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700"
        >
          Generate cover letter →
        </Link>
        <p className="mt-6 text-sm text-gray-500">
          Need help? Email support@yourdomain.com
        </p>
      </div>
    </main>
  );
}
