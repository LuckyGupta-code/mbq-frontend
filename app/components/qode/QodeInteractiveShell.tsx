"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/app/components/cart/CartContext";
import { CATALOG, formatINR, type PlanKey } from "@/app/data/products";
import type { QodePageConfig } from "@/app/data/qodePages";
import { QODE_THEME_MAP } from "@/app/components/qode/qodeTheme";

/* ---------- 1. Hero Quick Tier Purchase Card ---------- */

export function QodeHeroPurchase({
  config,
}: {
  config: QodePageConfig;
}) {
  const product = CATALOG[config.catalogId];
  const theme = QODE_THEME_MAP[config.theme];
  const { addItem } = useCart();

  const [plan, setPlan] = useState<PlanKey>("pro");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = window.setTimeout(() => setAdded(false), 1800);
    return () => window.clearTimeout(t);
  }, [added]);

  const active = product.plans[plan];

  const handleAdd = () => {
    addItem(config.catalogId, plan);
    setAdded(true);
  };

  return (
    <div className="mt-6 rounded-[18px] border border-border bg-white p-4 shadow-sm sm:p-5">
      <div
        role="radiogroup"
        aria-label={`${product.title} packages`}
        className="grid gap-2.5 sm:grid-cols-2"
      >
        {(["lite", "pro"] as const).map((tier) => {
          const info = product.plans[tier];
          const selected = plan === tier;
          return (
            <button
              key={tier}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setPlan(tier)}
              className={`flex items-start justify-between gap-3 rounded-[12px] border-[1.5px] px-3.5 py-3 text-left transition-colors ${
                selected
                  ? theme.activeOption
                  : "border-border bg-mist hover:border-lavender-light"
              }`}
            >
              <span className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border transition-colors ${
                    selected ? theme.activeDot : "border-ink-muted/45 bg-white"
                  }`}
                >
                  {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                </span>
                <span>
                  <span className="block font-display text-[12px] font-bold uppercase tracking-[0.08em] text-ink-strong">
                    {tier}
                  </span>
                  <span className="mt-0.5 block font-plex text-[12.5px] leading-4 text-ink-body">
                    {info.genes}
                  </span>
                </span>
              </span>
              <span className="font-display text-[16px] font-bold text-ink-strong tabular-nums">
                {formatINR(info.price)}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-3 font-plex text-[13px] leading-5 text-ink-body">
        {active.desc}
      </p>

      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={handleAdd}
          className={`flex h-11 flex-1 items-center justify-center rounded-full px-5 font-display text-[14px] font-semibold text-white transition-colors ${
            added ? "bg-teal-deep" : theme.ctaBg
          }`}
        >
          {added
            ? "Added to cart ✓"
            : `Add ${plan === "lite" ? "Lite" : "Pro"} · ${formatINR(active.price)}`}
        </button>

        {added ? (
          <Link
            href="/cart"
            className="flex h-11 items-center justify-center rounded-full border-[1.5px] border-teal bg-teal/8 px-5 font-display text-[14px] font-semibold text-teal-deep transition-colors hover:bg-teal/15"
          >
            Go to cart →
          </Link>
        ) : (
          <a
            href="#category-quiz"
            className="flex h-11 items-center justify-center rounded-full border-[1.5px] border-border bg-white px-5 font-display text-[14px] font-medium text-ink-strong transition-colors hover:border-purple hover:text-purple"
          >
            Take quick quiz
          </a>
        )}
      </div>
    </div>
  );
}

/* ---------- 2. Traceable Category Mini-Quiz + Preliminary Discovery Card ---------- */

function resolveTraitPattern(
  answers: Record<string, string>,
  fallbackKey: string
): string {
  const counts: Record<string, number> = {};
  for (const val of Object.values(answers)) {
    counts[val] = (counts[val] ?? 0) + 1;
  }
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  if (entries.length === 0) return fallbackKey;
  if (entries.length > 1 && entries[0][1] === entries[1][1]) {
    return fallbackKey;
  }
  return entries[0][0];
}

export function QodeMiniQuiz({ config }: { config: QodePageConfig }) {
  const theme = QODE_THEME_MAP[config.theme];
  const { miniQuiz } = config;
  const total = miniQuiz.steps.length;

  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<
    Record<string, { optionId: string; traitTag: string }>
  >({});
  const [showCard, setShowCard] = useState(false);

  const currentStep = miniQuiz.steps[stepIdx];
  const selectedForStep = answers[currentStep.id]?.optionId;
  const completedCount = Object.keys(answers).length;
  const progressPct = showCard ? 100 : Math.round(((stepIdx + (selectedForStep ? 1 : 0)) / total) * 100);

  const mappedTraits = Object.fromEntries(
    Object.entries(answers).map(([k, v]) => [k, v.traitTag])
  );
  const profileKey = resolveTraitPattern(mappedTraits, miniQuiz.defaultProfileKey);
  const profile = miniQuiz.profiles[profileKey] ?? miniQuiz.profiles[miniQuiz.defaultProfileKey];

  const selectOption = (optionId: string, traitTag: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentStep.id]: { optionId, traitTag },
    }));
  };

  const handleNext = () => {
    if (!selectedForStep) return;
    if (stepIdx < total - 1) {
      setStepIdx((s) => s + 1);
    } else {
      setShowCard(true);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setStepIdx(0);
    setShowCard(false);
  };

  return (
    <div className="rounded-[24px] border-[1.5px] border-lavender-line bg-white p-6 shadow-sm md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex rounded-full px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.1em] ${theme.pillBg} ${theme.pillText}`}
        >
          {showCard
            ? "Preliminary Qode Card"
            : `Question ${stepIdx + 1} of ${total}`}
        </span>
        <span className="font-plex text-[12.5px] text-ink-muted">
          Questionnaire preview · Zero DNA claimed
        </span>
      </div>

      {/* Progress Track */}
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-mist">
        <div
          className={`h-full rounded-full transition-all duration-300 ${theme.progressBar}`}
          style={{ width: `${Math.max(12, progressPct)}%` }}
        />
      </div>

      {!showCard ? (
        <div className="mt-6">
          <h3 className="font-heading text-[21px] font-bold leading-7 text-ink-strong md:text-[24px] md:leading-8">
            {currentStep.question}
          </h3>
          <p className="mt-1.5 font-plex text-[14px] leading-5 text-ink-muted">
            {currentStep.whyWeAsk}
          </p>

          <div
            role="radiogroup"
            aria-label={currentStep.question}
            className="mt-5 grid gap-3"
          >
            {currentStep.options.map((opt) => {
              const chosen = selectedForStep === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={chosen}
                  onClick={() => selectOption(opt.id, opt.traitTag)}
                  className={`flex items-start gap-3 rounded-[14px] border-[1.5px] px-4 py-3.5 text-left transition-colors ${
                    chosen
                      ? theme.activeOption
                      : "border-border bg-mist hover:border-lavender-light"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full border ${
                      chosen ? theme.activeDot : "border-ink-muted/45 bg-white"
                    }`}
                  >
                    {chosen && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                  </span>
                  <span>
                    <span className="block font-display text-[15px] font-semibold text-ink-strong">
                      {opt.label}
                    </span>
                    <span className="mt-0.5 block font-plex text-[13px] leading-5 text-ink-body">
                      {opt.hint}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
              disabled={stepIdx === 0}
              className="rounded-full border border-border px-4 py-2 font-display text-[13px] font-medium text-ink-strong transition-colors hover:border-purple disabled:cursor-not-allowed disabled:opacity-40"
            >
              ← Back
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={!selectedForStep}
              className={`rounded-full px-6 py-2.5 font-display text-[14px] font-semibold text-white transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${theme.ctaBg}`}
            >
              {stepIdx < total - 1 ? "Next question →" : "Reveal preliminary card →"}
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-6">
          <div className={`rounded-[16px] border p-5 ${theme.borderAccent} ${theme.softBg}`}>
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-ink-muted">
              Questionnaire-based profile · {completedCount}/{total} answers recorded
            </p>
            <h3 className="mt-1.5 font-heading text-[24px] font-extrabold text-ink-strong">
              {profile.title}
            </h3>
            <p className="mt-2 font-plex text-[15px] leading-6 text-ink-body">
              {profile.summary}
            </p>

            <div className="mt-4 rounded-[12px] bg-white p-4">
              <p className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-ink-strong">
                Questions worth exploring next
              </p>
              <ul className="mt-2 space-y-1.5 font-plex text-[13.5px] leading-5 text-ink-body">
                {profile.questionsToExplore.map((q) => (
                  <li key={q} className="flex gap-2">
                    <span aria-hidden="true" className={theme.eyebrow}>•</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 border-t border-border pt-3 font-plex text-[13px] leading-5 text-ink-muted">
                {profile.whatGeneticsAdds}
              </p>
            </div>
          </div>

          <p className="mt-3 font-plex text-[12.5px] leading-5 text-ink-muted">
            {miniQuiz.disclaimer}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href="#compare-plans"
              className={`rounded-full px-6 py-2.5 font-display text-[14px] font-semibold text-white transition-colors ${theme.ctaBg}`}
            >
              Compare Lite &amp; Pro →
            </a>
            <button
              type="button"
              onClick={handleRestart}
              className="rounded-full border border-border bg-white px-5 py-2.5 font-display text-[13.5px] font-medium text-ink-strong transition-colors hover:border-purple"
            >
              Retake questions
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- 3. Transparent Lite vs Pro Comparison & Cart Action ---------- */

export function QodeComparisonSection({ config }: { config: QodePageConfig }) {
  const product = CATALOG[config.catalogId];
  const theme = QODE_THEME_MAP[config.theme];
  const { addItem } = useCart();
  const [addedTier, setAddedTier] = useState<PlanKey | null>(null);

  useEffect(() => {
    if (!addedTier) return;
    const t = window.setTimeout(() => setAddedTier(null), 1600);
    return () => window.clearTimeout(t);
  }, [addedTier]);

  const handleTierAdd = (tier: PlanKey) => {
    addItem(config.catalogId, tier);
    setAddedTier(tier);
  };

  return (
    <div className="mt-8 overflow-hidden rounded-[20px] border border-border bg-white shadow-sm">
      <div className="grid border-b border-border bg-mist md:grid-cols-[1.1fr_1fr_1fr]">
        <div className="p-5 md:border-r md:border-border">
          <p className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-ink-muted">
            Package comparison
          </p>
          <p className="mt-1 font-plex text-[13.5px] leading-5 text-ink-body">
            Same at-home cheek swab kit. Choose your marker scope.
          </p>
        </div>

        {(["lite", "pro"] as const).map((tier, idx) => {
          const p = product.plans[tier];
          const isPro = tier === "pro";
          return (
            <div
              key={tier}
              className={`border-t border-border p-5 md:border-t-0 ${
                idx === 0 ? "md:border-r md:border-border" : theme.softBg
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-heading text-[18px] font-bold text-ink-strong">
                  {product.title} {isPro ? "Pro" : "Lite"}
                </span>
                <span className="font-heading text-[20px] font-extrabold text-ink-strong tabular-nums">
                  {formatINR(p.price)}
                </span>
              </div>
              <p className="mt-1 font-display text-[12px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                {p.genes}
              </p>
              <p className="mt-2 font-plex text-[13px] leading-5 text-ink-body">
                {isPro ? config.comparison.proFit : config.comparison.liteFit}
              </p>
              <button
                type="button"
                onClick={() => handleTierAdd(tier)}
                className={`mt-4 flex h-10 w-full items-center justify-center rounded-full px-4 font-display text-[13.5px] font-semibold transition-colors ${
                  addedTier === tier
                    ? "bg-teal-deep text-white"
                    : isPro
                    ? `text-white ${theme.ctaBg}`
                    : "border-[1.5px] border-ink-strong bg-white text-ink-strong hover:bg-ink-strong hover:text-white"
                }`}
              >
                {addedTier === tier
                  ? "Added to cart ✓"
                  : `Select ${isPro ? "Pro" : "Lite"} · ${formatINR(p.price)}`}
              </button>
            </div>
          );
        })}
      </div>

      <div className="divide-y divide-border">
        {config.comparison.rows.map((row) => (
          <div
            key={row.feature}
            className="grid gap-1 px-5 py-3.5 text-[14px] md:grid-cols-[1.1fr_1fr_1fr] md:gap-4"
          >
            <div className="font-display font-semibold text-ink-strong">
              {row.feature}
            </div>
            <div className="font-plex text-ink-body md:px-2">
              <span className="mr-1.5 font-semibold text-ink-muted md:hidden">Lite:</span>
              {row.lite}
            </div>
            <div className="font-plex font-medium text-ink-strong md:px-2">
              <span className="mr-1.5 font-semibold text-ink-muted md:hidden">Pro:</span>
              {row.pro}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- 4. Accessible FAQ Accordion ---------- */

export function QodeFaqAccordion({ config }: { config: QodePageConfig }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const theme = QODE_THEME_MAP[config.theme];

  return (
    <div className="mt-8 space-y-3">
      {config.faqs.map((item, idx) => {
        const isOpen = openIdx === idx;
        const panelId = `faq-panel-${config.slug}-${idx}`;
        return (
          <div
            key={item.q}
            className={`rounded-[16px] border transition-colors ${
              isOpen ? `${theme.borderAccent} bg-white` : "border-border bg-white"
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="font-display text-[15.5px] font-semibold leading-6 text-ink-strong">
                {item.q}
              </span>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mist font-display text-[18px] text-ink-strong"
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && (
              <div
                id={panelId}
                className="border-t border-border px-5 pb-4 pt-3 font-plex text-[14.5px] leading-6 text-ink-body"
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ---------- 5. Unobtrusive Mobile Sticky Bar ---------- */

export function QodeMobileStickyBar({ config }: { config: QodePageConfig }) {
  const product = CATALOG[config.catalogId];
  const theme = QODE_THEME_MAP[config.theme];
  const { addItem } = useCart();
  const [visible, setVisible] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById("qode-hero");
    const footerEl = document.querySelector("footer");
    if (!heroEl) return;

    let heroGone = false;
    let footerShown = false;

    const sync = () => setVisible(heroGone && !footerShown);

    const obsHero = new IntersectionObserver(
      ([entry]) => {
        heroGone = !entry.isIntersecting;
        sync();
      },
      { threshold: 0.05 }
    );
    obsHero.observe(heroEl);

    let obsFooter: IntersectionObserver | null = null;
    if (footerEl) {
      obsFooter = new IntersectionObserver(
        ([entry]) => {
          footerShown = entry.isIntersecting;
          sync();
        },
        { threshold: 0.05 }
      );
      obsFooter.observe(footerEl);
    }

    return () => {
      obsHero.disconnect();
      obsFooter?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!added) return;
    const t = window.setTimeout(() => setAdded(false), 1500);
    return () => window.clearTimeout(t);
  }, [added]);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 px-4 py-3 backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-[480px] items-center justify-between gap-3">
        <div>
          <p className="font-heading text-[14px] font-bold text-ink-strong">
            {product.title}
          </p>
          <p className="font-plex text-[12px] text-ink-muted">
            From {formatINR(product.plans.lite.price)} · Lite or Pro
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            addItem(config.catalogId, "pro");
            setAdded(true);
          }}
          className={`h-10 shrink-0 rounded-full px-5 font-display text-[13.5px] font-semibold text-white transition-colors ${
            added ? "bg-teal-deep" : theme.ctaBg
          }`}
        >
          {added ? "Added ✓" : `Add Pro · ${formatINR(product.plans.pro.price)}`}
        </button>
      </div>
    </div>
  );
}
