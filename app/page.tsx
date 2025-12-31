/* eslint-disable react/no-unescaped-entities */
"use client";

import { useMemo, useState, useTransition } from "react";
import type { SeoAgentResponse } from "@/lib/seoAgent";

type FormState = {
  topic: string;
  primaryKeyword: string;
  secondaryKeywords: string;
  audience: string;
  tone: string;
  brandVoice: string;
  product: string;
  callToAction: string;
  positioning: string;
  wordCountGoal: number;
};

const DEFAULT_FORM: FormState = {
  topic: "AI-powered content strategy",
  primaryKeyword: "seo content strategy",
  secondaryKeywords: "ai seo, content optimization, search intent analysis",
  audience: "B2B marketing",
  tone: "Confident and advisory",
  brandVoice: "Trusted consultant",
  product: "Content intelligence platform",
  callToAction: "Request a tailored playbook",
  positioning: "Establish your brand as the trusted advisor for revenue teams",
  wordCountGoal: 1500
};

type StatusState = "idle" | "pending" | "error";

export default function Page() {
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [status, setStatus] = useState<StatusState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SeoAgentResponse | null>(null);
  const [isPending, startTransition] = useTransition();

  const secondaryKeywordList = useMemo(
    () =>
      form.secondaryKeywords
        .split(",")
        .map((token) => token.trim())
        .filter(Boolean),
    [form.secondaryKeywords]
  );

  const keywordDensity = useMemo(() => {
    const totalKeywords = secondaryKeywordList.length + 1;
    const density = (totalKeywords / (form.wordCountGoal || 1)) * 100;
    return density.toFixed(2);
  }, [secondaryKeywordList.length, form.wordCountGoal]);

  const handleSubmit = () => {
    setStatus("pending");
    setError(null);

    const payload = {
      topic: form.topic,
      primaryKeyword: form.primaryKeyword,
      secondaryKeywords: secondaryKeywordList,
      audience: form.audience,
      tone: form.tone,
      brandVoice: form.brandVoice,
      product: form.product,
      callToAction: form.callToAction,
      positioning: form.positioning,
      wordCountGoal: Number(form.wordCountGoal)
    };

    startTransition(async () => {
      try {
        const response = await fetch("/api/generate", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error ?? "Failed to generate content");
        }

        const data = (await response.json()) as SeoAgentResponse;
        setResult(data);
        setStatus("idle");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unexpected error");
        setStatus("error");
      }
    });
  };

  const handlePreset = (preset: Partial<FormState>) => {
    setForm((prev) => ({
      ...prev,
      ...preset
    }));
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 pb-24 text-white">
      <section className="mx-auto max-w-6xl px-6 pt-20">
        <header className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-sm font-medium text-white/80 ring-1 ring-white/20">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
            Agent online
          </span>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Agentic SEO Content Writer
          </h1>
          <p className="max-w-2xl text-base text-white/70 sm:text-lg">
            Deploy a fully autonomous brief-to-draft system. Feed it your growth
            priorities and it will assemble outlines, sections, keyword plans, and
            campaign-ready derivatives without leaving the browser.
          </p>
        </header>
        <div className="mt-10 grid gap-8 lg:grid-cols-[360px,1fr]">
          <aside className="flex h-fit flex-col gap-6 rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Strategy inputs</h2>
              <button
                type="button"
                className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80 transition hover:bg-white/15"
                onClick={() => setForm(DEFAULT_FORM)}
              >
                Reset
              </button>
            </div>

            <fieldset className="space-y-4">
              <Field
                label="Primary topic"
                value={form.topic}
                placeholder="AI-powered content strategy"
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, topic: value }))
                }
              />
              <Field
                label="Primary keyword"
                value={form.primaryKeyword}
                placeholder="seo content strategy"
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, primaryKeyword: value }))
                }
              />
              <Field
                label="Secondary keywords"
                hint="Comma separated"
                value={form.secondaryKeywords}
                placeholder="ai seo, content optimization"
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, secondaryKeywords: value }))
                }
              />
              <Field
                label="Audience"
                value={form.audience}
                placeholder="B2B marketing"
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, audience: value }))
                }
              />
              <Field
                label="Tone"
                value={form.tone}
                placeholder="Confident and advisory"
                onChange={(value) => setForm((prev) => ({ ...prev, tone: value }))}
              />
              <Field
                label="Brand voice"
                value={form.brandVoice}
                placeholder="Trusted consultant"
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, brandVoice: value }))
                }
              />
              <Field
                label="Product or offer"
                value={form.product}
                placeholder="Content intelligence platform"
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, product: value }))
                }
              />
              <Field
                label="Primary CTA"
                value={form.callToAction}
                placeholder="Request a tailored playbook"
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, callToAction: value }))
                }
              />
              <Field
                label="Positioning statement"
                value={form.positioning}
                placeholder="Establish your brand as the trusted advisor for revenue teams"
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, positioning: value }))
                }
              />
              <Field
                label="Word count goal"
                type="number"
                value={String(form.wordCountGoal)}
                onChange={(value) =>
                  setForm((prev) => ({
                    ...prev,
                    wordCountGoal: Number(value) || 1200
                  }))
                }
              />
            </fieldset>

            <InsightsPanel
              primaryKeyword={form.primaryKeyword}
              keywords={[form.primaryKeyword, ...secondaryKeywordList]}
              density={keywordDensity}
              wordCount={form.wordCountGoal}
            />

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() =>
                  handlePreset({
                    topic: "Product-led onboarding flow",
                    primaryKeyword: "product onboarding journey",
                    secondaryKeywords:
                      "user activation strategy, onboarding optimization, product walkthrough",
                    audience: "SaaS product marketing",
                    tone: "Practical and data-backed",
                    brandVoice: "Product-led growth partner",
                    product: "Interactive onboarding assistant",
                    callToAction: "Book a live walkthrough",
                    positioning:
                      "Own activation metrics by designing onboarding that adapts in real-time",
                    wordCountGoal: 1800
                  })
                }
                className="rounded-xl bg-white/90 px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white"
              >
                Use product-led preset
              </button>
              <button
                type="button"
                onClick={() =>
                  handlePreset({
                    topic: "Sustainable supply chain storytelling",
                    primaryKeyword: "sustainable supply chain narrative",
                    secondaryKeywords:
                      "esg storytelling, ethical sourcing content, sustainability reporting",
                    audience: "Enterprise communications",
                    tone: "Strategic and empathetic",
                    brandVoice: "Purpose-driven advisor",
                    product: "Enterprise sustainability platform",
                    callToAction: "Schedule a board-ready workshop",
                    positioning:
                      "Move beyond compliance and build trust with transparent supply chains",
                    wordCountGoal: 1400
                  })
                }
                className="rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Use sustainability preset
              </button>
            </div>

            <button
              type="button"
              disabled={isPending}
              onClick={handleSubmit}
              className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-primary/60"
            >
              {isPending ? (
                <>
                  <span className="h-2 w-2 animate-ping rounded-full bg-white" />
                  Generating…
                </>
              ) : (
                <>
                  <span className="text-lg">⚡</span>
                  Run agent
                </>
              )}
            </button>
            {status === "error" && error && (
              <p className="text-sm font-medium text-red-300">{error}</p>
            )}
          </aside>

          <section className="flex flex-col gap-6">
            {result ? (
              <OutputPanel result={result} />
            ) : (
              <EmptyState onGenerate={handleSubmit} />
            )}
          </section>
        </div>
      </section>
    </main>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  hint
}: {
  label: string;
  value: string;
  placeholder?: string;
  type?: "text" | "number";
  hint?: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-medium text-white/80">
        {label}
        {hint ? (
          <span className="ml-2 text-xs font-normal uppercase text-white/40">
            {hint}
          </span>
        ) : null}
      </span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/30 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/60"
      />
    </label>
  );
}

function EmptyState({ onGenerate }: { onGenerate: () => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-12 text-center">
      <div className="rounded-full bg-primary/10 p-3 text-2xl">🛠️</div>
      <div className="space-y-3">
        <h3 className="text-2xl font-semibold text-white">
          Build an SEO playbook instantly
        </h3>
        <p className="text-base text-white/70">
          Plug in your market, voice, and objective. The agent will stitch
          together outlines, talking points, optimization tasks, and derivative
          assets ready for campaign launch.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3 text-left text-sm text-white/60">
        <span className="rounded-full bg-white/10 px-3 py-1">Outline</span>
        <span className="rounded-full bg-white/10 px-3 py-1">Long-form draft</span>
        <span className="rounded-full bg-white/10 px-3 py-1">
          Internal link map
        </span>
        <span className="rounded-full bg-white/10 px-3 py-1">
          Social derivatives
        </span>
      </div>
      <button
        type="button"
        onClick={onGenerate}
        className="rounded-xl bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white/90"
      >
        Generate first strategy
      </button>
    </div>
  );
}

function OutputPanel({ result }: { result: SeoAgentResponse }) {
  return (
    <div className="space-y-6">
      <article className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-xl shadow-black/20">
        <header className="space-y-3">
          <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.25em] text-white/40">
            <span>{result.readingLevel}</span>
            <span>Slug · {result.slug}</span>
          </div>
          <h2 className="text-3xl font-semibold text-white">{result.title}</h2>
          <p className="text-base text-white/70">{result.subtitle}</p>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm text-white/70">
            <strong className="font-semibold text-white">Meta:</strong>{" "}
            {result.metaDescription}
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-white/60">
            {result.keywords.map((keyword) => (
              <span
                key={keyword}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1"
              >
                {keyword}
              </span>
            ))}
          </div>
        </header>
        <section className="mt-6 space-y-3 text-base text-white/75">
          {result.introduction.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      </article>

      <section className="grid gap-6 lg:grid-cols-2">
        {result.outline.map((node) => (
          <div
            key={node.heading}
            className="rounded-3xl border border-white/10 bg-white/[0.04] p-6"
          >
            <h3 className="text-xl font-semibold text-white">{node.heading}</h3>
            <p className="mt-2 text-sm text-white/60">{node.takeaway}</p>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {node.talkingPoints.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="space-y-6">
        {result.sections.map((section) => (
          <article
            key={section.heading}
            className="rounded-3xl border border-white/10 bg-white/[0.04] p-8"
          >
            <h3 className="text-2xl font-semibold text-white">{section.heading}</h3>
            <p className="mt-2 text-sm text-white/60">{section.summary}</p>
            <div className="mt-4 space-y-3 text-base text-white/75">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="mt-5 grid gap-2 text-sm text-white/70 sm:grid-cols-3">
              {section.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3"
                >
                  {bullet}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <ConclusionPanel result={result} />
    </div>
  );
}

function ConclusionPanel({ result }: { result: SeoAgentResponse }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <section className="space-y-4">
          <h3 className="text-xl font-semibold text-white">Wrap-up Insights</h3>
          <div className="space-y-3 text-base text-white/75">
            {result.conclusion.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/50">
              FAQ
            </h4>
            <ul className="mt-3 space-y-3 text-sm text-white/70">
              {result.faqs.map((faq) => (
                <li key={faq.question}>
                  <p className="font-semibold text-white">{faq.question}</p>
                  <p className="text-white/70">{faq.answer}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="space-y-6">
          <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/50">
              Internal link map
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              {result.internalLinkIdeas.map((idea) => (
                <li key={idea} className="flex items-start gap-2">
                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-primary" />
                  <span>{idea}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/50">
              External validation
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              {result.externalLinkIdeas.map((idea) => (
                <li key={idea} className="flex items-start gap-2">
                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-white/60" />
                  <span>{idea}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/50">
              Distribution snippets
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              {result.socialSnippets.map((snippet) => (
                <li key={snippet.channel}>
                  <p className="font-semibold text-white">{snippet.channel}</p>
                  <p className="text-white/70">{snippet.copy}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/50">
              Optimization checklist
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              {result.optimizationChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

function InsightsPanel({
  primaryKeyword,
  keywords,
  density,
  wordCount
}: {
  primaryKeyword: string;
  keywords: string[];
  density: string;
  wordCount: number;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-sm text-white/70">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50">
        Signal dashboard
      </h3>
      <dl className="mt-4 space-y-3">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-white/60">Primary keyword</dt>
          <dd className="font-semibold text-white">{primaryKeyword}</dd>
        </div>
        <div>
          <dt className="text-white/60">Secondary keywords</dt>
          <dd className="mt-1 flex flex-wrap gap-2 text-xs text-white/60">
            {keywords.slice(1).length ? (
              keywords.slice(1).map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-full border border-white/10 bg-white/[0.02] px-2 py-1"
                >
                  {keyword}
                </span>
              ))
            ) : (
              <span className="rounded-full border border-white/10 bg-white/[0.02] px-2 py-1">
                Add one to unlock semantic coverage
              </span>
            )}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-white/60">Target word count</dt>
          <dd className="font-semibold text-white">{wordCount}</dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-white/60">Estimated keyword density</dt>
          <dd className="font-semibold text-white">{density}%</dd>
        </div>
      </dl>
    </div>
  );
}
