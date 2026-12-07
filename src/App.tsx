import { FormEvent, useRef, useState } from 'react';
import { ArrowRight, Check, Menu, X } from 'lucide-react';
import {
  COFFEE_LOTS,
  CRAFT_IMAGE,
  CRAFT_PILLARS,
  HERO_IMAGE,
  PARTNER_TESTIMONIAL,
  ROASTERY_METRICS,
  type ProcessMethod,
} from './data/roasteryData';
import { ResilientImage } from './components/ResilientImage';

type FilterOption = 'All Lots' | ProcessMethod;
type InquiryType = 'Sample Box ($18 Tasting Flight)' | 'Cafe Wholesale Program' | 'Weekly Home Subscription';

interface FormErrors {
  name?: string;
  email?: string;
}

const FILTER_OPTIONS: FilterOption[] = ['All Lots', 'Washed', 'Natural', 'Honey'];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All Lots');
  const [selectedLotIds, setSelectedLotIds] = useState<string[]>([COFFEE_LOTS[0].id]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>('Sample Box ($18 Tasting Flight)');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    email: string;
    inquiryType: InquiryType;
    lots: string[];
  } | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);

  const filteredLots =
    activeFilter === 'All Lots'
      ? COFFEE_LOTS
      : COFFEE_LOTS.filter((lot) => lot.process === activeFilter);

  const selectedLots = COFFEE_LOTS.filter((lot) => selectedLotIds.includes(lot.id));
  const selectedSubtotal = selectedLots.reduce((sum, lot) => sum + lot.priceUsd, 0);

  const toggleLotSelection = (lotId: string) => {
    setSelectedLotIds((prev) =>
      prev.includes(lotId) ? prev.filter((id) => id !== lotId) : [...prev, lotId]
    );
  };

  const jumpToOrderForm = () => {
    setMobileMenuOpen(false);
    const section = document.getElementById('wholesale');
    section?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name or cafe name.';
    }

    const emailTrimmed = email.trim();
    if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmittedSummary({
      name: name.trim(),
      email: emailTrimmed,
      inquiryType,
      lots: selectedLots.map((lot) => lot.name),
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
      {/* Keyboard Skip Link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Header — Strict 3-Zone Top Bar Contract using Flexbox */}
      <header className="sticky top-0 z-40 bg-[var(--color-canvas)]/95 backdrop-blur-sm border-b border-[var(--color-border)]">
        <div className="page-container py-4">
          <div className="flex-navbar">
            {/* Zone 1: Single-line Brand Wordmark */}
            <a
              href="#top"
              className="text-xl font-semibold tracking-tight text-[var(--color-ink)] no-underline whitespace-nowrap shrink-0"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Kestrel Roasters
            </a>

            {/* Zone 2: Concise Single-line Navigation Links */}
            <nav aria-label="Primary navigation" className="hidden md:block">
              <ul className="flex-nav-links list-none m-0 p-0 text-sm font-medium text-[var(--color-ink-secondary)]">
                <li>
                  <a
                    href="#origins"
                    className="hover:text-[var(--color-ink)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    Origins
                  </a>
                </li>
                <li>
                  <a
                    href="#craft"
                    className="hover:text-[var(--color-ink)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    Roast Craft
                  </a>
                </li>
                <li>
                  <a
                    href="#wholesale"
                    className="hover:text-[var(--color-ink)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    Wholesale
                  </a>
                </li>
                <li>
                  <a
                    href="#visit"
                    className="hover:text-[var(--color-ink)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    Visit
                  </a>
                </li>
              </ul>
            </nav>

            {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={jumpToOrderForm}
                className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold rounded-[var(--radius-control)] bg-[var(--color-accent)] text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Request Samples
              </button>

              <button
                type="button"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Drawer */}
          {mobileMenuOpen && (
            <nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              className="md:hidden pt-4 pb-2 mt-4 border-t border-[var(--color-border)]"
            >
              <ul className="flex flex-col gap-2 list-none m-0 p-0">
                <li>
                  <a
                    href="#origins"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2.5 text-base font-medium text-[var(--color-ink)]"
                  >
                    Origins
                  </a>
                </li>
                <li>
                  <a
                    href="#craft"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2.5 text-base font-medium text-[var(--color-ink)]"
                  >
                    Roast Craft
                  </a>
                </li>
                <li>
                  <a
                    href="#wholesale"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2.5 text-base font-medium text-[var(--color-ink)]"
                  >
                    Wholesale
                  </a>
                </li>
                <li>
                  <a
                    href="#visit"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2.5 text-base font-medium text-[var(--color-ink)]"
                  >
                    Visit
                  </a>
                </li>
                <li className="pt-2">
                  <button
                    type="button"
                    onClick={jumpToOrderForm}
                    className="w-full py-3 px-4 text-sm font-semibold rounded-[var(--radius-control)] bg-[var(--color-accent)] text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] cursor-pointer"
                  >
                    Request Samples
                  </button>
                </li>
              </ul>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content Landmark */}
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {/* Section 1: Hero & Quantitative Proof Strip */}
        <section
          id="top"
          aria-labelledby="hero-heading"
          className="py-12 md:py-16 lg:py-20 border-b border-[var(--color-border)]"
        >
          <div className="page-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Column: Proposition */}
              <div className="lg:col-span-6 flex flex-col justify-center gap-6">
                <p className="text-sm font-medium text-[var(--color-ink-muted)] m-0">
                  Portland, Oregon <span aria-hidden="true">·</span> Direct-Trade Micro-Roastery
                </p>

                <h1 id="hero-heading" className="type-hero m-0">
                  Single-origin coffee roasted for clarity and sweetness.
                </h1>

                <p className="type-lead prose-measure m-0">
                  We source traceable micro-lots from partner washing stations and roast twice weekly in small convective batches—shipped within twenty-four hours of leaving the cooling tray.
                </p>

                {/* Flexbox Button Group */}
                <div className="flex-button-group pt-2">
                  <a
                    href="#origins"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold rounded-[var(--radius-control)] bg-[var(--color-accent)] text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] transition-colors no-underline whitespace-nowrap shrink-0"
                  >
                    Explore Current Harvest
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#craft"
                    className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] text-sm font-semibold rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] transition-colors no-underline whitespace-nowrap shrink-0"
                  >
                    Our Roast Craft
                  </a>
                </div>
              </div>

              {/* Right Column: Dominant 16:9 Architectural Hero Image */}
              <div className="lg:col-span-6">
                <div className="h-full overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)]">
                  <ResilientImage
                    src={HERO_IMAGE.src}
                    alt={HERO_IMAGE.alt}
                    aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full"
                    fallbackLabel="Kestrel Roasters — Portland Roastery Floor"
                  />
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Proof Strip (CSS Grid auto-fit + minmax()) */}
            <div className="mt-10 lg:mt-12 grid-metrics" aria-label="Roastery quality benchmarks">
              {ROASTERY_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-[var(--color-surface)] p-5 md:p-6 flex flex-col gap-1.5"
                >
                  <span className="tabular-data text-2xl md:text-3xl font-medium text-[var(--color-ink)]">
                    {metric.value}
                  </span>
                  <span className="text-sm font-semibold text-[var(--color-ink)]">
                    {metric.label}
                  </span>
                  <p className="text-xs leading-relaxed text-[var(--color-ink-muted)] m-0 max-w-[34ch]">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Current Harvest Origins (CSS Grid auto-fit + minmax()) */}
        <section
          id="origins"
          aria-labelledby="origins-heading"
          className="py-14 md:py-20 border-b border-[var(--color-border)]"
        >
          <div className="page-container">
            <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
              <div className="flex flex-col gap-3">
                <h2 id="origins-heading" className="type-h2 m-0">
                  Spring Harvest Releases
                </h2>
                <p className="prose-measure text-[var(--color-ink-secondary)] m-0">
                  Three seasonal coffees cupped weekly at our Alder Street lab. Select individual 250g bags to assemble a custom tasting flight or wholesale sample box.
                </p>
              </div>

              {/* Interactive Process Filter Segmented Control (Flexbox) */}
              <div
                role="group"
                aria-label="Filter lots by processing method"
                className="flex flex-wrap items-center gap-1 p-1 rounded-[var(--radius-control)] bg-[var(--color-surface-subtle)] border border-[var(--color-border)]"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = activeFilter === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveFilter(option)}
                      className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-[0.375rem] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-xs border border-[var(--color-border)]'
                          : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Multi-Column Responsive Card Grid (repeat(auto-fit, minmax(min(100%, 310px), 1fr))) */}
            <div className="grid-origins">
              {filteredLots.map((lot) => {
                const isSelected = selectedLotIds.includes(lot.id);
                return (
                  <article
                    key={lot.id}
                    className="card-elevated overflow-hidden flex flex-col"
                  >
                    <div className="bg-[var(--color-surface-subtle)] border-b border-[var(--color-border)]">
                      <ResilientImage
                        src={lot.imageSrc}
                        alt={lot.imageAlt}
                        aspectClassName="aspect-[4/3]"
                        fallbackLabel={lot.name}
                      />
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div className="flex flex-col gap-2.5">
                        {/* Zero-pill unboxed metadata line */}
                        <p className="text-xs font-medium text-[var(--color-ink-muted)] m-0">
                          {lot.origin} <span aria-hidden="true">·</span> {lot.process}{' '}
                          <span aria-hidden="true">·</span>{' '}
                          <span className="tabular-data">{lot.elevationMasl}</span>
                        </p>

                        <h3 className="type-h3 m-0">{lot.name}</h3>

                        <p className="text-sm font-medium text-[var(--color-accent)] m-0">
                          {lot.tastingNotes}
                        </p>

                        <p className="prose-measure text-sm text-[var(--color-ink-secondary)] m-0">
                          {lot.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[var(--color-border)] flex items-center justify-between gap-4">
                        <div className="flex flex-col">
                          <span className="tabular-data text-base font-semibold text-[var(--color-ink)]">
                            ${lot.priceUsd.toFixed(2)}
                          </span>
                          <span className="tabular-data text-xs text-[var(--color-ink-muted)]">
                            {lot.weightGrams}g whole bean · {lot.cuppingScore}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleLotSelection(lot.id)}
                          aria-pressed={isSelected}
                          className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] text-xs font-semibold rounded-[var(--radius-control)] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isSelected
                              ? 'bg-[var(--color-accent-soft)] text-[var(--color-accent)] border border-[var(--color-accent)]'
                              : 'bg-[var(--color-ink)] text-[var(--color-surface)] hover:bg-[var(--color-accent)]'
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                          {isSelected ? 'In Sample Flight' : 'Add to Flight'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Flexbox Sample Flight CTA Bar */}
            <div
              aria-live="polite"
              className="mt-8 p-6 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] flex-cta-bar"
            >
              <div className="flex flex-col gap-1">
                <span className="text-sm font-semibold text-[var(--color-ink)]">
                  Your Custom Tasting Flight ({selectedLots.length}{' '}
                  {selectedLots.length === 1 ? 'lot' : 'lots'} selected)
                </span>
                <p className="text-sm text-[var(--color-ink-secondary)] m-0">
                  {selectedLots.length > 0 ? (
                    <>
                      Selected:{' '}
                      <span className="font-medium text-[var(--color-ink)]">
                        {selectedLots.map((lot) => lot.name).join(', ')}
                      </span>{' '}
                      <span aria-hidden="true">·</span>{' '}
                      <span className="tabular-data font-medium">
                        ${selectedSubtotal.toFixed(2)} retail
                      </span>{' '}
                      (complimentary 100g sample bags for qualified cafes)
                    </>
                  ) : (
                    'Select one or more seasonal lots above to include them in your tasting request.'
                  )}
                </p>
              </div>

              <button
                type="button"
                onClick={jumpToOrderForm}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold rounded-[var(--radius-control)] bg-[var(--color-accent)] text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Continue with Selection
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* Section 3: Roast Craft & Attributable Cafe Proof */}
        <section
          id="craft"
          aria-labelledby="craft-heading"
          className="py-14 md:py-20 border-b border-[var(--color-border)] bg-[var(--color-surface)]"
        >
          <div className="page-container">
            <div className="grid-craft">
              {/* Left Column: Documentary Cupping Photo + Partner Proof */}
              <div className="flex flex-col gap-8">
                <div className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)]">
                  <ResilientImage
                    src={CRAFT_IMAGE.src}
                    alt={CRAFT_IMAGE.alt}
                    aspectClassName="aspect-[4/3]"
                    fallbackLabel="Kestrel Quality Control Cupping Table"
                  />
                </div>

                {/* Attributable Testimonial — clean top/bottom hairline rules, no thick border-l-4 */}
                <figure className="m-0 py-6 border-y border-[var(--color-border)]">
                  <blockquote className="m-0 prose-measure text-base leading-relaxed text-[var(--color-ink)]">
                    “{PARTNER_TESTIMONIAL.quote}”
                  </blockquote>
                  <figcaption className="mt-4 text-sm text-[var(--color-ink-secondary)]">
                    <span className="font-semibold text-[var(--color-ink)]">
                      {PARTNER_TESTIMONIAL.author}
                    </span>{' '}
                    <span aria-hidden="true">·</span> {PARTNER_TESTIMONIAL.role},{' '}
                    {PARTNER_TESTIMONIAL.organization}
                  </figcaption>
                </figure>
              </div>

              {/* Right Column: Editorial Numbered Craft Pillars */}
              <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-3">
                  <h2 id="craft-heading" className="type-h2 m-0">
                    Roasting discipline built for repeatability.
                  </h2>
                  <p className="prose-measure text-[var(--color-ink-secondary)] m-0">
                    Great green coffee does not need heavy roast color to carry body. We log bean-probe rate of rise every second so every bag brews as cleanly in week three as it does on day four.
                  </p>
                </div>

                <div className="grid-pillars">
                  {CRAFT_PILLARS.map((pillar) => (
                    <article
                      key={pillar.index}
                      className="p-6 rounded-[var(--radius-card)] bg-[var(--color-canvas)] border border-[var(--color-border)] flex flex-col gap-2.5"
                    >
                      <span className="tabular-data text-xs font-medium text-[var(--color-accent)]">
                        {pillar.index}.
                      </span>
                      <h3 className="type-h3 m-0">{pillar.title}</h3>
                      <p className="prose-measure text-sm text-[var(--color-ink-secondary)] m-0">
                        {pillar.summary}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Wholesale & Sample Box Request Form */}
        <section
          id="wholesale"
          aria-labelledby="wholesale-heading"
          className="py-14 md:py-20"
        >
          <div className="page-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5 flex flex-col gap-4">
                <h2 id="wholesale-heading" className="type-h2 m-0">
                  Request a roast flight or wholesale cup.
                </h2>
                <p className="prose-measure text-[var(--color-ink-secondary)] m-0">
                  Whether you are stocking a home pour-over bar or dialing in a multi-group espresso program, tell us what you brew and we will prepare a fresh Tuesday roast parcel.
                </p>
                <dl className="m-0 pt-4 border-t border-[var(--color-border)] flex flex-col gap-3 text-sm">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[var(--color-ink-muted)]">Roast Schedule</dt>
                    <dd className="m-0 font-medium text-[var(--color-ink)]">
                      Tuesday &amp; Friday, 06:00 PST
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[var(--color-ink-muted)]">Wholesale Minimum</dt>
                    <dd className="m-0 tabular-data font-medium text-[var(--color-ink)]">
                      10 lb / week
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[var(--color-ink-muted)]">Portland Roastery</dt>
                    <dd className="m-0 font-medium text-[var(--color-ink)]">
                      814 SE Alder St, Suite B
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-7">
                {submittedSummary ? (
                  <div
                    role="status"
                    className="p-8 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] flex flex-col gap-4"
                  >
                    <h3 className="type-h3 m-0 text-[var(--color-accent)]">
                      Sample request confirmed
                    </h3>
                    <p className="prose-measure text-sm text-[var(--color-ink-secondary)] m-0">
                      Thank you, <strong className="text-[var(--color-ink)]">{submittedSummary.name}</strong>. We have queued your{' '}
                      <strong className="text-[var(--color-ink)]">{submittedSummary.inquiryType}</strong>{' '}
                      and sent roast-schedule details to{' '}
                      <span className="tabular-data text-[var(--color-ink)]">{submittedSummary.email}</span>.
                    </p>
                    {submittedSummary.lots.length > 0 && (
                      <p className="text-sm text-[var(--color-ink-secondary)] m-0">
                        Included lots: {submittedSummary.lots.join(', ')}
                      </p>
                    )}
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedSummary(null);
                          setName('');
                          setEmail('');
                          setNotes('');
                        }}
                        className="px-4 py-2.5 min-h-[44px] text-xs font-semibold rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] cursor-pointer"
                      >
                        Submit Another Request
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleFormSubmit}
                    noValidate
                    className="p-6 md:p-8 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] flex flex-col gap-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="requester-name"
                          className="text-sm font-medium text-[var(--color-ink)]"
                        >
                          Full Name or Cafe
                        </label>
                        <input
                          ref={nameInputRef}
                          id="requester-name"
                          name="name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'name-error' : undefined}
                          placeholder="e.g. Marcus Chen, Cedar Espresso"
                          className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-canvas)] text-[var(--color-ink)]"
                        />
                        {errors.name && (
                          <span id="name-error" role="alert" className="text-xs font-medium text-[#9b2226]">
                            {errors.name}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="requester-email"
                          className="text-sm font-medium text-[var(--color-ink)]"
                        >
                          Email Address
                        </label>
                        <input
                          id="requester-email"
                          name="email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          placeholder="you@cafe.com"
                          className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-canvas)] text-[var(--color-ink)]"
                        />
                        {errors.email && (
                          <span id="email-error" role="alert" className="text-xs font-medium text-[#9b2226]">
                            {errors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="inquiry-type"
                        className="text-sm font-medium text-[var(--color-ink)]"
                      >
                        Program Type
                      </label>
                      <select
                        id="inquiry-type"
                        name="inquiryType"
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value as InquiryType)}
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-canvas)] text-[var(--color-ink)]"
                      >
                        <option value="Sample Box ($18 Tasting Flight)">
                          Sample Box ($18 Tasting Flight)
                        </option>
                        <option value="Cafe Wholesale Program">Cafe Wholesale Program</option>
                        <option value="Weekly Home Subscription">Weekly Home Subscription</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="brew-notes"
                        className="text-sm font-medium text-[var(--color-ink)]"
                      >
                        Brew Equipment or Volume Notes (Optional)
                      </label>
                      <textarea
                        id="brew-notes"
                        name="notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share preferred roast profile, pour-over setup, or weekly bag volume."
                        className="w-full px-3.5 py-2.5 text-sm rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-canvas)] text-[var(--color-ink)] resize-y"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <span className="text-xs text-[var(--color-ink-muted)]">
                        Selected lots ({selectedLots.length}):{' '}
                        {selectedLots.length > 0
                          ? selectedLots.map((l) => l.name).join(', ')
                          : 'None'}
                      </span>

                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold rounded-[var(--radius-control)] bg-[var(--color-accent)] text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Submit Sample Request
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer — Flexbox Alignment */}
      <footer
        id="visit"
        className="border-t border-[var(--color-border)] bg-[var(--color-surface)] py-10"
      >
        <div className="page-container">
          <div className="flex-footer">
            <div className="flex flex-col gap-1">
              <span
                className="text-lg font-semibold text-[var(--color-ink)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Kestrel Roasters
              </span>
              <p className="text-xs text-[var(--color-ink-muted)] m-0">
                814 SE Alder St, Portland, OR <span aria-hidden="true">·</span> Open Cupping Fridays 10:00 AM
              </p>
            </div>

            <nav aria-label="Footer navigation">
              <ul className="flex-nav-links flex-wrap list-none m-0 p-0 text-sm text-[var(--color-ink-secondary)]">
                <li>
                  <a href="#origins" className="hover:text-[var(--color-ink)] hover:underline underline-offset-4">
                    Origins
                  </a>
                </li>
                <li>
                  <a href="#craft" className="hover:text-[var(--color-ink)] hover:underline underline-offset-4">
                    Roast Craft
                  </a>
                </li>
                <li>
                  <a href="#wholesale" className="hover:text-[var(--color-ink)] hover:underline underline-offset-4">
                    Wholesale
                  </a>
                </li>
                <li>
                  <a href="#top" className="hover:text-[var(--color-ink)] hover:underline underline-offset-4">
                    Back to top
                  </a>
                </li>
              </ul>
            </nav>

            <p className="text-xs text-[var(--color-ink-muted)] m-0">
              &copy; {new Date().getFullYear()} Kestrel Roasters. Direct-trade specialty coffee.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
