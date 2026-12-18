import Image from "next/image";
import Link from "next/link";
import { CATALOG, formatINR } from "@/app/data/products";
import type { QodePageConfig } from "@/app/data/qodePages";
import { QODE_THEME_MAP } from "@/app/components/qode/qodeTheme";
import {
  QodeComparisonSection,
  QodeFaqAccordion,
  QodeHeroPurchase,
  QodeMiniQuiz,
  QodeMobileStickyBar,
} from "@/app/components/qode/QodeInteractiveShell";

function SectionWrap({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1200px] px-5 ${className}`}>
      {children}
    </div>
  );
}

export default function QodeProductTemplate({ config }: { config: QodePageConfig }) {
  const product = CATALOG[config.catalogId];
  const theme = QODE_THEME_MAP[config.theme];

  return (
    <div className="bg-white">
      {/* 1. Product Hero */}
      <section id="qode-hero" className="border-b border-border bg-mist py-12 md:py-16">
        <SectionWrap>
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div>
              <span
                className={`inline-flex rounded-full px-3.5 py-1 font-display text-[11.5px] font-bold uppercase tracking-[0.12em] ${theme.pillBg} ${theme.pillText}`}
              >
                {config.hero.eyebrow}
              </span>

              <p className="mt-4 font-plex text-[15px] font-medium leading-6 text-ink-deep">
                {config.hero.everydayQuestion}
              </p>

              <h1 className="mt-2 font-heading text-[32px] font-extrabold leading-[38px] tracking-[-0.02em] text-ink-strong text-balance md:text-[44px] md:leading-[50px]">
                {config.hero.headline}
              </h1>

              <p className="mt-4 max-w-[560px] font-plex text-[16px] leading-6 text-ink-body">
                {config.hero.subtitle}
              </p>

              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-plex text-[13.5px] text-ink-strong">
                {config.hero.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${theme.progressBar}`}
                    />
                    {h}
                  </li>
                ))}
              </ul>

              <QodeHeroPurchase config={config} />
            </div>

            <div className="overflow-hidden rounded-[24px] border border-border bg-white p-3 shadow-sm">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-mist">
                <Image
                  src={product.image}
                  alt={`${product.title} buccal swab DNA collection kit`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 font-plex text-[13px] text-ink-muted">
                <span>Includes white QR kit box, sterile swab &amp; MBQ tube</span>
                <span className="font-semibold text-ink-strong">
                  From {formatINR(product.plans.lite.price)}
                </span>
              </div>
            </div>
          </div>
        </SectionWrap>
      </section>

      {/* 2. What This Qode Explores */}
      <section className="py-14 md:py-20" aria-labelledby="explore-heading">
        <SectionWrap>
          <div className="max-w-[660px]">
            <h2
              id="explore-heading"
              className="font-heading text-[28px] font-extrabold leading-[34px] tracking-[-0.02em] text-ink-strong md:text-[36px] md:leading-[42px]"
            >
              {config.explorations.heading}
            </h2>
            <p className="mt-3 font-plex text-[16px] leading-6 text-ink-body">
              {config.explorations.intro}
            </p>
          </div>

          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {config.explorations.items.map((item) => (
              <article
                key={item.title}
                className="flex flex-col rounded-[20px] border border-border bg-white p-6"
              >
                <span
                  className={`self-start rounded-full px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.08em] ${theme.stepBadge}`}
                >
                  {item.markerContext}
                </span>
                <h3 className="mt-4 font-heading text-[20px] font-bold leading-7 text-ink-strong">
                  {item.title}
                </h3>
                <p className="mt-2 font-plex text-[14.5px] font-medium leading-6 text-ink-deep">
                  {item.everydayExample}
                </p>
                <p className="mt-2 flex-1 font-plex text-[14px] leading-6 text-ink-body">
                  {item.summary}
                </p>
              </article>
            ))}
          </div>
        </SectionWrap>
      </section>

      {/* 3 & 4. Category Phenotype Questionnaire -> Preliminary Discovery Card */}
      <section
        id="category-quiz"
        className="scroll-mt-20 border-y border-border bg-mist py-14 md:py-20 lg:scroll-mt-24"
        aria-labelledby="mini-quiz-heading"
      >
        <SectionWrap>
          <div className="mx-auto max-w-[780px]">
            <div className="text-center">
              <h2
                id="mini-quiz-heading"
                className="font-heading text-[28px] font-extrabold leading-[34px] tracking-[-0.02em] text-ink-strong md:text-[36px] md:leading-[42px]"
              >
                {config.miniQuiz.heading}
              </h2>
              <p className="mt-3 font-plex text-[16px] leading-6 text-ink-body">
                {config.miniQuiz.intro}
              </p>
            </div>

            <div className="mt-8">
              <QodeMiniQuiz config={config} />
            </div>
          </div>
        </SectionWrap>
      </section>

      {/* 5. How Genetic Testing Adds Another Layer */}
      <section className="py-14 md:py-20" aria-labelledby="layer-heading">
        <SectionWrap>
          <div className="max-w-[660px]">
            <h2
              id="layer-heading"
              className="font-heading text-[28px] font-extrabold leading-[34px] tracking-[-0.02em] text-ink-strong md:text-[36px] md:leading-[42px]"
            >
              {config.dnaLayer.heading}
            </h2>
            <p className="mt-3 font-plex text-[16px] leading-6 text-ink-body">
              {config.dnaLayer.intro}
            </p>
          </div>

          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {config.dnaLayer.pillars.map((pillar) => (
              <div
                key={pillar.label}
                className="rounded-[18px] border border-border bg-mist p-6"
              >
                <p className={`font-display text-[12px] font-bold uppercase tracking-[0.1em] ${theme.eyebrow}`}>
                  {pillar.label}
                </p>
                <h3 className="mt-2 font-heading text-[20px] font-bold text-ink-strong">
                  {pillar.title}
                </h3>
                <p className="mt-2 font-plex text-[14.5px] leading-6 text-ink-body">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </SectionWrap>
      </section>

      {/* 6. Lite vs Pro Comparison */}
      <section
        id="compare-plans"
        className="scroll-mt-20 border-t border-border bg-mist py-14 md:py-20 lg:scroll-mt-24"
        aria-labelledby="compare-heading"
      >
        <SectionWrap>
          <div className="max-w-[660px]">
            <h2
              id="compare-heading"
              className="font-heading text-[28px] font-extrabold leading-[34px] tracking-[-0.02em] text-ink-strong md:text-[36px] md:leading-[42px]"
            >
              {config.comparison.heading}
            </h2>
            <p className="mt-3 font-plex text-[16px] leading-6 text-ink-body">
              {config.comparison.intro}
            </p>
          </div>

          <QodeComparisonSection config={config} />

          <p className="mt-4 font-plex text-[13px] leading-5 text-ink-muted">
            {config.comparison.footnote}
          </p>
        </SectionWrap>
      </section>

      {/* 7. What Arrives in Your Kit */}
      <section className="py-14 md:py-20" aria-labelledby="inclusions-heading">
        <SectionWrap>
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="overflow-hidden rounded-[20px] border border-border bg-mist p-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px]">
                <Image
                  src={product.image}
                  alt="Contents of the buccal swab collection kit"
                  fill
                  sizes="(min-width: 1024px) 460px, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div>
              <h2
                id="inclusions-heading"
                className="font-heading text-[28px] font-extrabold leading-[34px] tracking-[-0.02em] text-ink-strong md:text-[36px] md:leading-[42px]"
              >
                {config.inclusions.heading}
              </h2>
              <p className="mt-3 font-plex text-[16px] leading-6 text-ink-body">
                {config.inclusions.intro}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {config.inclusions.items.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[16px] border border-border bg-white p-4"
                  >
                    <h3 className="font-heading text-[16px] font-bold text-ink-strong">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 font-plex text-[13.5px] leading-5 text-ink-body">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionWrap>
      </section>

      {/* 8. Simple Sample Collection & Report Process */}
      <section className="border-y border-border bg-mist py-14 md:py-20" aria-labelledby="process-heading">
        <SectionWrap>
          <div className="max-w-[660px]">
            <h2
              id="process-heading"
              className="font-heading text-[28px] font-extrabold leading-[34px] tracking-[-0.02em] text-ink-strong md:text-[36px] md:leading-[42px]"
            >
              {config.process.heading}
            </h2>
            <p className="mt-3 font-plex text-[16px] leading-6 text-ink-body">
              {config.process.intro}
            </p>
          </div>

          <ol className="mt-9 grid gap-4 md:grid-cols-5">
            {config.process.steps.map((s) => (
              <li
                key={s.step}
                className="rounded-[18px] border border-border bg-white p-5"
              >
                <span
                  className={`inline-flex rounded-full px-2.5 py-0.5 font-display text-[11px] font-bold ${theme.stepBadge}`}
                >
                  Step {s.step}
                </span>
                <h3 className="mt-3 font-heading text-[16px] font-bold leading-6 text-ink-strong">
                  {s.title}
                </h3>
                <p className="mt-1.5 font-plex text-[13.5px] leading-5 text-ink-body">
                  {s.detail}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-5 font-plex text-[13px] leading-5 text-ink-muted">
            {config.process.note}
          </p>
        </SectionWrap>
      </section>

      {/* 9. Scientific Context & Limitations */}
      <section className="py-14 md:py-20" aria-labelledby="science-limits-heading">
        <SectionWrap>
          <div className="max-w-[680px]">
            <h2
              id="science-limits-heading"
              className="font-heading text-[28px] font-extrabold leading-[34px] tracking-[-0.02em] text-ink-strong md:text-[36px] md:leading-[42px]"
            >
              {config.scienceLimits.heading}
            </h2>
            <p className="mt-3 font-plex text-[16px] leading-6 text-ink-body">
              {config.scienceLimits.intro}
            </p>
          </div>

          <div className="mt-9 grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              {config.scienceLimits.markers.map((m) => (
                <div
                  key={m.symbol}
                  className="rounded-[18px] border border-border bg-white p-6"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 font-display text-[12px] font-bold uppercase tracking-[0.08em] ${theme.pillBg} ${theme.pillText}`}
                    >
                      {m.symbol}
                    </span>
                    <h3 className="font-heading text-[17px] font-bold text-ink-strong">
                      {m.focus}
                    </h3>
                  </div>
                  <p className="mt-3 font-plex text-[14.5px] leading-6 text-ink-body">
                    {m.note}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-[18px] border border-border bg-mist p-6">
              <h3 className="font-heading text-[19px] font-bold text-ink-strong">
                {config.scienceLimits.cannotDoHeading}
              </h3>
              <ul className="mt-4 space-y-3 font-plex text-[14.5px] leading-6 text-ink-body">
                {config.scienceLimits.cannotDo.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-1 font-bold text-ink-strong">
                      ✕
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-border pt-4">
                <Link
                  href="/about"
                  className={`font-display text-[14px] font-semibold underline-offset-4 hover:underline ${theme.eyebrow}`}
                >
                  Learn about MyBodyQode’s philosophy →
                </Link>
              </div>
            </div>
          </div>
        </SectionWrap>
      </section>

      {/* 10. FAQs */}
      <section className="border-t border-border bg-mist py-14 md:py-20" aria-labelledby="faq-heading">
        <SectionWrap>
          <div className="mx-auto max-w-[820px]">
            <h2
              id="faq-heading"
              className="font-heading text-[28px] font-extrabold leading-[34px] tracking-[-0.02em] text-ink-strong md:text-[36px] md:leading-[42px]"
            >
              Common questions
            </h2>
            <QodeFaqAccordion config={config} />
          </div>
        </SectionWrap>
      </section>

      {/* 11. Closing CTA */}
      <section className="bg-night text-white" aria-labelledby="qode-closing-heading">
        <div className="gradient-rule" />
        <SectionWrap className="py-14 md:py-20">
          <h2
            id="qode-closing-heading"
            className="max-w-[680px] font-heading text-[30px] font-extrabold leading-[36px] tracking-[-0.02em] text-white text-balance md:text-[42px] md:leading-[48px]"
          >
            {config.closing.heading}
          </h2>
          <p className="mt-4 max-w-[560px] font-plex text-[16px] leading-6 text-white/80">
            {config.closing.text}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#compare-plans" className="btn btn-primary">
              Compare Lite &amp; Pro
            </a>
            <Link href="/cart" className="btn border-white/40 text-white hover:bg-white/10">
              View cart
            </Link>
          </div>
          <p className="mt-9 font-tagline text-[17px] font-medium italic text-white/70">
            {config.closing.tagline}
          </p>
        </SectionWrap>
      </section>

      <QodeMobileStickyBar config={config} />
    </div>
  );
}
