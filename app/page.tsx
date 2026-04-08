import Link from "next/link";
import { Footer } from "@/components/footer";
import {
  ShieldCheckIcon,
  ScaleIcon,
  ChartBarIcon,
  ArrowRightIcon,
  UserGroupIcon,
  ClockIcon,
  StarIcon,
  CalculatorIcon,
  MagnifyingGlassIcon,
  CurrencyDollarIcon,
} from "@/components/icons";

function HeroSection() {
  return (
    <section className="bg-navy text-white py-20 md:py-28 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-amber font-medium tracking-wide uppercase text-sm mb-6">
          AI Cleanup Insurance
        </p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-6">
          Did your AI tax software{" "}
          <span className="text-amber">get it wrong?</span>
        </h1>
        <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
          This tax season, thousands of AI-generated returns had errors — missed
          deductions, wrong credits, compliance issues. Get yours verified by a
          CPA before it costs you.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <Link
            href="/review"
            className="inline-flex items-center gap-2 bg-amber hover:bg-amber-hover text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Check my return
            <ArrowRightIcon className="w-5 h-5" />
          </Link>
          <a
            href="#services"
            className="text-white/60 hover:text-white transition-colors font-medium"
          >
            See all services
          </a>
        </div>
        <p className="text-white/50 text-sm">
          1,300+ accountants flagged AI tax errors this season alone.
        </p>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      icon: <MagnifyingGlassIcon className="w-7 h-7" />,
      title: "Tell us what you need reviewed",
      description:
        "Select your service and describe what AI tool you used.",
    },
    {
      number: "02",
      icon: <CurrencyDollarIcon className="w-7 h-7" />,
      title: "Get an instant quote",
      description:
        "Fixed flat fee based on complexity. No hourly rates, no surprises.",
    },
    {
      number: "03",
      icon: <ShieldCheckIcon className="w-7 h-7" />,
      title: "A verified professional reviews and fixes it",
      description:
        "Delivered within 24 hours with a full explanation of changes made.",
    },
  ];

  return (
    <section className="bg-cream py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-amber font-medium tracking-wide uppercase text-sm mb-3">
            How it works
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy tracking-tight">
            Three steps to peace of mind
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center md:text-left">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-navy/5 text-navy mb-5">
                {step.icon}
              </div>
              <p className="text-amber font-bold text-sm mb-2">
                Step {step.number}
              </p>
              <h3 className="text-xl font-semibold text-navy mb-3">
                {step.title}
              </h3>
              <p className="text-slate leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      icon: <CalculatorIcon className="w-8 h-8" />,
      title: "Tax Returns",
      description:
        "W2s, self-employment, investments, multi-state. Whatever your situation, a CPA reviews and corrects your AI-generated return.",
      price: "$49",
      href: "/review",
    },
    {
      icon: <ScaleIcon className="w-8 h-8" />,
      title: "Legal Documents",
      description:
        "Contracts, NDAs, operating agreements. A licensed attorney reviews your AI-drafted document for errors and enforceability.",
      price: "$79",
      href: "/review",
    },
    {
      icon: <ChartBarIcon className="w-8 h-8" />,
      title: "Financial Plans",
      description:
        "Retirement projections, investment allocations, tax strategies. A CFP audits your AI financial plan against your actual situation.",
      price: "$99",
      href: "/review",
    },
  ];

  return (
    <section id="services" className="bg-white py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-amber font-medium tracking-wide uppercase text-sm mb-3">
            Services
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy tracking-tight">
            Professional verification for AI-generated work
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group block border border-gray-200 rounded-2xl p-8 hover:border-amber/40 hover:shadow-lg transition-all duration-200"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-amber/10 text-amber mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-navy mb-3 group-hover:text-amber transition-colors">
                {service.title}
              </h3>
              <p className="text-slate leading-relaxed mb-6">
                {service.description}
              </p>
              <p className="text-navy font-bold text-lg">
                Starting from{" "}
                <span className="text-amber">{service.price}</span>
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function SocialProofSection() {
  const stats = [
    {
      icon: <UserGroupIcon className="w-6 h-6" />,
      value: "2,400+",
      label: "People who trusted us with their AI work",
    },
    {
      icon: <ClockIcon className="w-6 h-6" />,
      value: "18 hrs",
      label: "Average fix turnaround",
    },
    {
      icon: <StarIcon className="w-5 h-5" />,
      value: "4.9",
      label: "Stars from 1,800+ verified reviews",
    },
  ];

  return (
    <section className="bg-cream py-16 px-6 border-y border-gray-200">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.value} className="flex flex-col items-center gap-2">
              <div className="text-amber mb-1">{stat.icon}</div>
              <p className="text-3xl font-bold text-navy">{stat.value}</p>
              <p className="text-slate text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTASection() {
  return (
    <section className="bg-navy text-white py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
          Stop wondering if your AI got it right.
        </h2>
        <p className="text-white/60 text-lg mb-10">
          Get verified — fixed price, delivered in 24 hours.
        </p>
        <Link
          href="/review"
          className="inline-flex items-center gap-2 bg-amber hover:bg-amber-hover text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Start now
          <ArrowRightIcon className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HowItWorksSection />
      <ServicesSection />
      <SocialProofSection />
      <FinalCTASection />
      <Footer />
    </>
  );
}
