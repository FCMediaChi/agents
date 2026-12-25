import { Link } from 'react-router-dom';
import {
  ClipboardCheck,
  Accessibility,
  Palette,
  TrendingUp,
  Smartphone,
  Compass,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../lib/auth';
import { AUDIT_PLANS } from '../lib/pricing';

const dimensions = [
  { icon: Accessibility, title: 'Accessibility', text: 'Catch issues that keep visitors — and assistive tech — from using your site.' },
  { icon: Palette, title: 'Branding', text: 'Check the consistency of your logo, colors, and messaging.' },
  { icon: TrendingUp, title: 'Conversion', text: 'Spot friction in the path from visitor to customer.' },
  { icon: Smartphone, title: 'Mobile', text: 'Verify the experience holds up on smaller screens.' },
  { icon: Compass, title: 'Navigation', text: 'Find broken links and confusing site structure.' },
  { icon: ShieldCheck, title: 'Trust', text: 'Identify missing trust signals like contact info and social proof.' },
];

export default function LandingPage() {
  const { user } = useAuth();
  // The free audit is anonymous-capable, so the primary CTA always routes to the
  // run-audit tool page (no login required for the first audit).
  const primaryCta = '/audit';
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white">
            <ClipboardCheck className="h-5 w-5" />
          </span>
          <span className="text-sm font-semibold">Nuria AI<span className="ml-1.5 font-normal text-slate-400">· Nuria Website Audit</span></span>
        </div>
        <nav className="flex items-center gap-2">
          <a href="#pricing" className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100">
            Pricing
          </a>
          {user ? (
            <Link to="/dashboard" className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand/90">
              Go to dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100">
                Log in
              </Link>
              <Link to="/signup" className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand/90">
                Sign up
              </Link>
            </>
          )}
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-4xl px-4 pb-16 pt-16 text-center sm:px-6 sm:pt-24">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          A clear, scored audit of your live website.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
          Nuria Website Audit analyzes your site across design, UX, accessibility, SEO, mobile, and
          conversion — and turns the results into an actionable report.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to={primaryCta}
            className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand/90"
          >
            Run a free audit
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#dimensions"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            See how it works
          </a>
        </div>
      </section>

      {/* Dimensions */}
      <section id="dimensions" className="border-t border-slate-100 bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-2xl font-semibold sm:text-3xl">
            One audit, every angle that matters
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm text-slate-600">
            Each audit is broken into scored dimensions so you know exactly where to focus.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {dimensions.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-light text-brand-secondary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-slate-900">{title}</h3>
                <p className="mt-1 text-sm text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-semibold sm:text-3xl">Simple Pricing</h2>
            <p className="mt-2 text-sm text-slate-600">
              Start with a free homepage audit, upgrade when you need more
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-4">
            {AUDIT_PLANS.map((plan) => {
              // The free plan's href points at the in-page form on /audit; on
              // this page there is no form, so it routes to the audit tool.
              const freeHref = plan.href === '#audit-form' ? '/audit' : plan.href;
              return (
                <div
                  key={plan.name}
                  className={`relative flex flex-col rounded-2xl border-2 p-6 text-center ${
                    plan.featured
                      ? 'border-[#1A9EF2] bg-white shadow-lg shadow-[#1A9EF2]/10'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  {plan.featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#1A9EF2] px-3 py-0.5 text-xs font-bold text-white">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                  <div className="my-3 text-3xl font-extrabold text-slate-900">{plan.price}</div>
                  <p className="mb-4 text-xs text-slate-500">{plan.desc}</p>
                  <ul className="mb-6 flex-1 space-y-2 text-left text-xs text-slate-600">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-green-500" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={freeHref}
                    target={freeHref.startsWith('http') ? '_blank' : undefined}
                    rel={freeHref.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className={`block w-full rounded-xl py-2.5 text-sm font-bold transition-all ${
                      plan.featured
                        ? 'bg-[#1A9EF2] text-white hover:bg-[#4551D3]'
                        : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                  {plan.secondaryCta && (
                    <Link
                      to={plan.secondaryHref ?? '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block w-full rounded-lg border border-[#C3E8FF] py-2 text-xs font-medium text-[#1A9EF2] transition-all hover:border-[#1A9EF2] hover:text-[#4551D3]"
                    >
                      {plan.secondaryCta}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-2xl font-semibold">Ready to see your website clearly?</h2>
          <p className="mt-2 text-sm text-slate-600">
            Run your first audit and get a scored, prioritized report.
          </p>
          <Link
            to={primaryCta}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand/90"
          >
            Run a free audit
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-100 py-8 text-center text-xs text-slate-400">
        <p>Nuria AI · Nuria Website Audit — by First Creation Media.</p>
        <p className="mt-1">An analytical aid, not a formal accessibility certification or legal compliance determination.</p>
      </footer>
    </div>
  );
}
