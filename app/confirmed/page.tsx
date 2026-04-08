import Link from "next/link";
import { Footer } from "@/components/footer";
import {
  CheckCircleIcon,
  StarIcon,
  ClockIcon,
  DocumentCheckIcon,
  EnvelopeIcon,
  ShieldCheckIcon,
} from "@/components/icons";

function ProfessionalCard() {
  return (
    <div className="border border-gray-200 rounded-2xl p-6 md:p-8 max-w-lg mx-auto bg-white shadow-sm">
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-full bg-navy/10 flex items-center justify-center shrink-0">
          <span className="text-navy font-bold text-lg">SK</span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold text-navy">Sarah K., CPA</h3>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-sm text-slate">
            <span>12 years experience</span>
            <span className="text-gray-300">|</span>
            <span>847 verified reviews</span>
            <span className="text-gray-300">|</span>
            <span className="inline-flex items-center gap-1">
              4.9 <StarIcon className="w-3.5 h-3.5 text-amber" />
            </span>
          </div>
          <p className="mt-3 text-sm text-slate leading-relaxed">
            Specialty: AI-generated tax return cleanup, multi-state filings
          </p>
        </div>
      </div>
      <div className="mt-5 pt-5 border-t border-gray-100">
        <p className="text-sm text-navy leading-relaxed">
          Sarah will deliver your reviewed return within 24 hours with a full
          summary of every change made.
        </p>
      </div>
    </div>
  );
}

function WhatsNext() {
  const steps = [
    {
      icon: <MagnifyingGlassSmallIcon />,
      title: "Sarah reviews your submission",
      description: "Within 2 hours of receiving your files",
    },
    {
      icon: <DocumentCheckIcon className="w-6 h-6" />,
      title: "She corrects any errors and flags issues",
      description: "Every change annotated with a clear explanation",
    },
    {
      icon: <EnvelopeIcon className="w-6 h-6" />,
      title: "You receive the corrected version + full summary",
      description: "Delivered to your email within 24 hours",
    },
  ];

  return (
    <div className="max-w-lg mx-auto">
      <h3 className="text-lg font-semibold text-navy mb-6 text-center">
        What happens next
      </h3>
      <div className="space-y-6">
        {steps.map((step, i) => (
          <div key={i} className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-amber/10 text-amber flex items-center justify-center shrink-0">
              {step.icon}
            </div>
            <div>
              <p className="font-semibold text-navy">{step.title}</p>
              <p className="text-sm text-slate mt-0.5">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MagnifyingGlassSmallIcon() {
  return (
    <svg
      className="w-5 h-5"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
      />
    </svg>
  );
}

export default function ConfirmedPage() {
  return (
    <>
      <header className="bg-navy py-4 px-6">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="text-white font-bold text-lg tracking-tight"
          >
            AI Cleanup Insurance
          </Link>
        </div>
      </header>

      <main className="bg-cream py-16 md:py-24 px-6 flex-1">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-6">
            <CheckCircleIcon className="w-10 h-10" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-navy mb-3">
            You&apos;re all set.
          </h1>
          <p className="text-slate text-lg mb-12">
            We&apos;ve matched you with a verified professional.
          </p>

          <ProfessionalCard />

          <div className="mt-16">
            <WhatsNext />
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200 max-w-lg mx-auto">
            <p className="text-slate text-sm">
              Questions? Reply to your confirmation email or chat with us.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
