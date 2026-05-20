import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Cover Letter Generator | Land Your Dream Job in 30 Seconds",
  description:
    "Generate a professional, tailored cover letter using AI. Just paste the job description and your resume — get a perfect cover letter instantly. Only $3.99.",
  keywords: [
    "AI cover letter",
    "cover letter generator",
    "job application",
    "resume",
    "AI writer",
  ],
  openGraph: {
    title: "AI Cover Letter Generator",
    description: "Generate a professional cover letter in 30 seconds with AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-white to-brand-50">
        {children}
      </body>
    </html>
  );
}
