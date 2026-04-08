"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CalculatorIcon,
  ScaleIcon,
  ChartBarIcon,
  ArrowRightIcon,
  CheckIcon,
  ChevronLeftIcon,
  ShieldCheckIcon,
} from "@/components/icons";

type ServiceType = "tax" | "legal" | "financial" | null;

interface TaxDetails {
  aiTool: string;
  situations: string[];
}

interface LegalDetails {
  aiTool: string;
  documentType: string;
  pageCount: string;
}

interface FinancialDetails {
  aiTool: string;
  topics: string[];
}

const AI_TOOLS = [
  "TurboTax AI",
  "H&R Block AI",
  "ChatGPT",
  "Claude",
  "Other",
];

const TAX_SITUATIONS = [
  "W2 employment income only",
  "Self-employment / freelance income",
  "Rental property income",
  "Investment income (stocks, crypto)",
  "Multiple states",
  "Business ownership",
];

const LEGAL_DOC_TYPES = [
  "Contract",
  "NDA",
  "Operating Agreement",
  "Employment Agreement",
  "Other",
];

const LEGAL_PAGE_COUNTS = ["Under 5", "5-15", "15-30", "30+"];

const FINANCIAL_TOPICS = [
  "Retirement planning",
  "Investment allocation",
  "Tax optimization",
  "Estate planning",
  "Insurance review",
];

function calculatePrice(
  service: ServiceType,
  details: TaxDetails | LegalDetails | FinancialDetails
): number {
  if (service === "tax") {
    const d = details as TaxDetails;
    let price = 49;
    const extras = [
      "Self-employment / freelance income",
      "Rental property income",
      "Investment income (stocks, crypto)",
      "Multiple states",
      "Business ownership",
    ];
    for (const s of d.situations) {
      if (extras.includes(s)) price += 30;
    }
    return price;
  }
  if (service === "legal") {
    const d = details as LegalDetails;
    switch (d.pageCount) {
      case "Under 5":
        return 79;
      case "5-15":
        return 129;
      case "15-30":
        return 199;
      case "30+":
        return 299;
      default:
        return 79;
    }
  }
  if (service === "financial") {
    const d = details as FinancialDetails;
    const price = 99 + Math.max(0, d.topics.length - 1) * 25;
    return price;
  }
  return 0;
}

function getIncluded(service: ServiceType): string[] {
  if (service === "tax") {
    return [
      "Line-by-line review of your AI-generated return",
      "Correction of all errors found",
      "Deduction and credit optimization check",
      "Compliance verification against IRS guidelines",
      "Written summary of every change made",
    ];
  }
  if (service === "legal") {
    return [
      "Full legal review of your AI-drafted document",
      "Correction of errors and ambiguities",
      "Enforceability assessment",
      "Jurisdictional compliance check",
      "Written summary of changes and risks identified",
    ];
  }
  return [
    "Comprehensive audit of your AI financial plan",
    "Correction of flawed projections or assumptions",
    "Risk assessment and gap analysis",
    "Personalized recommendations based on your situation",
    "Written summary of findings and changes",
  ];
}

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-2 mb-8">
      {Array.from({ length: total }, (_, i) => (
        <div key={i} className="flex items-center gap-2">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
              i + 1 < current
                ? "bg-amber text-white"
                : i + 1 === current
                ? "bg-navy text-white"
                : "bg-gray-200 text-gray-400"
            }`}
          >
            {i + 1 < current ? (
              <CheckIcon className="w-4 h-4" />
            ) : (
              i + 1
            )}
          </div>
          {i < total - 1 && (
            <div
              className={`w-8 md:w-12 h-0.5 ${
                i + 1 < current ? "bg-amber" : "bg-gray-200"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function Step1({
  onSelect,
}: {
  onSelect: (service: ServiceType) => void;
}) {
  const services = [
    {
      type: "tax" as const,
      icon: <CalculatorIcon className="w-8 h-8" />,
      title: "Tax Return",
      description: "AI-generated tax return review by a licensed CPA",
    },
    {
      type: "legal" as const,
      icon: <ScaleIcon className="w-8 h-8" />,
      title: "Legal Document",
      description: "AI-drafted legal document review by a licensed attorney",
    },
    {
      type: "financial" as const,
      icon: <ChartBarIcon className="w-8 h-8" />,
      title: "Financial Plan",
      description: "AI financial plan audit by a certified financial planner",
    },
  ];

  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-bold text-navy mb-2">
        What do you need reviewed?
      </h2>
      <p className="text-slate mb-8">
        Select the type of AI-generated work you want professionally verified.
      </p>
      <div className="grid md:grid-cols-3 gap-4">
        {services.map((s) => (
          <button
            key={s.type}
            onClick={() => onSelect(s.type)}
            className="group text-left border-2 border-gray-200 rounded-xl p-6 hover:border-amber hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber focus:ring-offset-2"
          >
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-amber/10 text-amber mb-4 group-hover:bg-amber group-hover:text-white transition-colors">
              {s.icon}
            </div>
            <h3 className="text-lg font-semibold text-navy mb-1">
              {s.title}
            </h3>
            <p className="text-slate text-sm">{s.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

function Step2Tax({
  details,
  onChange,
}: {
  details: TaxDetails;
  onChange: (d: TaxDetails) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-navy mb-2">
          Which AI tool did you use?
        </label>
        <select
          value={details.aiTool}
          onChange={(e) => onChange({ ...details, aiTool: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-navy bg-white focus:outline-none focus:ring-2 focus:ring-amber focus:border-transparent"
        >
          <option value="">Select an AI tool</option>
          {AI_TOOLS.map((tool) => (
            <option key={tool} value={tool}>
              {tool}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-navy mb-3">
          What&apos;s your situation?
        </label>
        <div className="space-y-3">
          {TAX_SITUATIONS.map((situation) => (
            <label
              key={situation}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="relative">
                <input
                  type="checkbox"
                  checked={details.situations.includes(situation)}
                  onChange={(e) => {
                    const next = e.target.checked
                      ? [...details.situations, situation]
                      : details.situations.filter((s) => s !== situation);
                    onChange({ ...details, situations: next });
                  }}
                  className="sr-only peer"
                />
                <div className="w-5 h-5 border-2 border-gray-300 rounded peer-checked:bg-amber peer-checked:border-amber transition-colors flex items-center justify-center">
                  {details.situations.includes(situation) && (
                    <CheckIcon className="w-3 h-3 text-white" />
                  )}
                </div>
              </div>
              <span className="text-navy group-hover:text-amber transition-colors">
                {situation}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

function Step2Legal({
  details,
  onChange,
}: {
  details: LegalDetails;
  onChange: (d: LegalDetails) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-navy mb-2">
          Which AI tool did you use?
        </label>
        <select
          value={details.aiTool}
          onChange={(e) => onChange({ ...details, aiTool: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-navy bg-white focus:outline-none focus:ring-2 focus:ring-amber focus:border-transparent"
        >
          <option value="">Select an AI tool</option>
          {AI_TOOLS.map((tool) => (
            <option key={tool} value={tool}>
              {tool}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-navy mb-2">
          Document type?
        </label>
        <select
          value={details.documentType}
          onChange={(e) =>
            onChange({ ...details, documentType: e.target.value })
          }
          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-navy bg-white focus:outline-none focus:ring-2 focus:ring-amber focus:border-transparent"
        >
          <option value="">Select document type</option>
          {LEGAL_DOC_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-navy mb-3">
          Roughly how many pages?
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {LEGAL_PAGE_COUNTS.map((count) => (
            <button
              key={count}
              onClick={() => onChange({ ...details, pageCount: count })}
              className={`border-2 rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                details.pageCount === count
                  ? "border-amber bg-amber/10 text-amber"
                  : "border-gray-200 text-navy hover:border-amber/40"
              }`}
            >
              {count} pages
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Step2Financial({
  details,
  onChange,
}: {
  details: FinancialDetails;
  onChange: (d: FinancialDetails) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-navy mb-2">
          Which AI tool did you use?
        </label>
        <select
          value={details.aiTool}
          onChange={(e) => onChange({ ...details, aiTool: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-navy bg-white focus:outline-none focus:ring-2 focus:ring-amber focus:border-transparent"
        >
          <option value="">Select an AI tool</option>
          {AI_TOOLS.map((tool) => (
            <option key={tool} value={tool}>
              {tool}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-navy mb-3">
          What did you get help with?
        </label>
        <div className="space-y-3">
          {FINANCIAL_TOPICS.map((topic) => (
            <label
              key={topic}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="relative">
                <input
                  type="checkbox"
                  checked={details.topics.includes(topic)}
                  onChange={(e) => {
                    const next = e.target.checked
                      ? [...details.topics, topic]
                      : details.topics.filter((t) => t !== topic);
                    onChange({ ...details, topics: next });
                  }}
                  className="sr-only peer"
                />
                <div className="w-5 h-5 border-2 border-gray-300 rounded peer-checked:bg-amber peer-checked:border-amber transition-colors flex items-center justify-center">
                  {details.topics.includes(topic) && (
                    <CheckIcon className="w-3 h-3 text-white" />
                  )}
                </div>
              </div>
              <span className="text-navy group-hover:text-amber transition-colors">
                {topic}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

function Step3Quote({
  service,
  details,
}: {
  service: ServiceType;
  details: TaxDetails | LegalDetails | FinancialDetails;
}) {
  const price = calculatePrice(service, details);
  const included = getIncluded(service);
  const serviceLabel =
    service === "tax"
      ? "Tax Return Review"
      : service === "legal"
      ? "Legal Document Review"
      : "Financial Plan Audit";

  const complexitySummary = (() => {
    if (service === "tax") {
      const d = details as TaxDetails;
      if (d.situations.length === 0) return "Standard review";
      return d.situations.join(", ");
    }
    if (service === "legal") {
      const d = details as LegalDetails;
      return `${d.documentType || "Document"} — ${d.pageCount || "TBD"} pages`;
    }
    const d = details as FinancialDetails;
    if (d.topics.length === 0) return "Standard audit";
    return d.topics.join(", ");
  })();

  return (
    <div className="max-w-lg mx-auto">
      <div className="border-2 border-amber/30 rounded-2xl overflow-hidden">
        <div className="bg-navy p-6 text-white text-center">
          <p className="text-amber text-sm font-medium mb-1">Your quote</p>
          <p className="text-4xl font-bold">${price}</p>
          <p className="text-white/60 text-sm mt-1">One-time, fixed price</p>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <p className="text-sm text-slate">Service</p>
            <p className="font-semibold text-navy">{serviceLabel}</p>
          </div>
          <div>
            <p className="text-sm text-slate">Complexity</p>
            <p className="font-medium text-navy text-sm">{complexitySummary}</p>
          </div>
          <hr className="border-gray-200" />
          <div>
            <p className="text-sm font-medium text-navy mb-3">
              What&apos;s included:
            </p>
            <ul className="space-y-2">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate">
                  <CheckIcon className="w-4 h-4 text-amber mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function Step4Contact({
  email,
  note,
  onEmailChange,
  onNoteChange,
}: {
  email: string;
  note: string;
  onEmailChange: (v: string) => void;
  onNoteChange: (v: string) => void;
}) {
  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-navy mb-2"
        >
          Email address
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => onEmailChange(e.target.value)}
          placeholder="you@example.com"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-navy bg-white focus:outline-none focus:ring-2 focus:ring-amber focus:border-transparent placeholder:text-gray-400"
        />
      </div>
      <div>
        <label
          htmlFor="note"
          className="block text-sm font-medium text-navy mb-2"
        >
          Anything specific you&apos;re worried about?{" "}
          <span className="text-slate font-normal">(optional)</span>
        </label>
        <textarea
          id="note"
          value={note}
          onChange={(e) => onNoteChange(e.target.value)}
          rows={4}
          placeholder="e.g., I'm not sure if my crypto trades were reported correctly..."
          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-navy bg-white focus:outline-none focus:ring-2 focus:ring-amber focus:border-transparent placeholder:text-gray-400 resize-none"
        />
      </div>
    </div>
  );
}

export default function ReviewPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [service, setService] = useState<ServiceType>(null);

  const [taxDetails, setTaxDetails] = useState<TaxDetails>({
    aiTool: "",
    situations: [],
  });
  const [legalDetails, setLegalDetails] = useState<LegalDetails>({
    aiTool: "",
    documentType: "",
    pageCount: "",
  });
  const [financialDetails, setFinancialDetails] = useState<FinancialDetails>({
    aiTool: "",
    topics: [],
  });

  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");

  const currentDetails =
    service === "tax"
      ? taxDetails
      : service === "legal"
      ? legalDetails
      : financialDetails;

  const canProceedStep2 = (() => {
    if (service === "tax") return taxDetails.aiTool !== "";
    if (service === "legal")
      return (
        legalDetails.aiTool !== "" &&
        legalDetails.documentType !== "" &&
        legalDetails.pageCount !== ""
      );
    if (service === "financial")
      return financialDetails.aiTool !== "" && financialDetails.topics.length > 0;
    return false;
  })();

  const canProceedStep4 = email.includes("@") && email.includes(".");

  function handleNext() {
    if (step === 3) {
      setStep(4);
    } else if (step === 4) {
      router.push("/confirmed");
    } else if (step < 4) {
      setStep(step + 1);
    }
  }

  function handleBack() {
    if (step > 1) setStep(step - 1);
  }

  const stepTitles = [
    "Select service",
    "Your details",
    "Your quote",
    "Contact info",
  ];

  return (
    <div className="min-h-screen bg-cream">
      <header className="bg-navy py-4 px-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="text-white font-bold text-lg tracking-tight"
          >
            AI Cleanup Insurance
          </Link>
          <span className="text-white/40 text-sm hidden sm:block">
            {stepTitles[step - 1]}
          </span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-10 md:py-16">
        <StepIndicator current={step} total={4} />

        {step === 1 && (
          <Step1
            onSelect={(s) => {
              setService(s);
              setStep(2);
            }}
          />
        )}

        {step === 2 && (
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-navy mb-2">
              Tell us about your work
            </h2>
            <p className="text-slate mb-8">
              These details help us assess complexity and give you an accurate
              quote.
            </p>
            {service === "tax" && (
              <Step2Tax details={taxDetails} onChange={setTaxDetails} />
            )}
            {service === "legal" && (
              <Step2Legal details={legalDetails} onChange={setLegalDetails} />
            )}
            {service === "financial" && (
              <Step2Financial
                details={financialDetails}
                onChange={setFinancialDetails}
              />
            )}
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-navy mb-2 text-center">
              Your instant quote
            </h2>
            <p className="text-slate mb-8 text-center">
              Fixed price. No hourly rates. No surprises.
            </p>
            <Step3Quote service={service} details={currentDetails} />
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-navy mb-2 text-center">
              Almost there
            </h2>
            <p className="text-slate mb-8 text-center">
              We&apos;ll match you with a verified professional and send details
              to your email.
            </p>
            <Step4Contact
              email={email}
              note={note}
              onEmailChange={setEmail}
              onNoteChange={setNote}
            />
          </div>
        )}

        {step > 1 && (
          <div className="mt-10 flex items-center justify-between max-w-lg mx-auto">
            <button
              onClick={handleBack}
              className="inline-flex items-center gap-1 text-slate hover:text-navy transition-colors font-medium"
            >
              <ChevronLeftIcon className="w-4 h-4" />
              Back
            </button>
            {step === 2 && (
              <button
                onClick={handleNext}
                disabled={!canProceedStep2}
                className="inline-flex items-center gap-2 bg-amber hover:bg-amber-hover disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                See my quote
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            )}
            {step === 3 && (
              <button
                onClick={handleNext}
                className="inline-flex items-center gap-2 bg-amber hover:bg-amber-hover text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                Book a professional
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            )}
            {step === 4 && (
              <button
                onClick={handleNext}
                disabled={!canProceedStep4}
                className="inline-flex items-center gap-2 bg-amber hover:bg-amber-hover disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                Submit and get matched
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
