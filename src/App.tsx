import { useState } from 'react';
import { ArrowDownRight, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import {
  BASELINE_FIXES,
  CASE_STUDY_META,
  JOURNEY_STAGES,
  VALIDATION_LEARNINGS,
  VALIDATION_METRICS,
  type RiceFix,
} from './data/teardownData';
import { InterviewSynthesis } from './components/InterviewSynthesis';
import { RicePanel } from './components/RicePanel';
import { RedesignCanvas } from './components/RedesignCanvas';

export function App() {
  const [fixes, setFixes] = useState<RiceFix[]>(BASELINE_FIXES);
  const [selectedFixId, setSelectedFixId] = useState<string>('fix-1');

  const handleUpdateFix = (
    id: string,
    field: 'reach' | 'impact' | 'confidence' | 'effort',
    value: number
  ) => {
    setFixes((prev) =>
      prev.map((fix) => (fix.id === id ? { ...fix, [field]: value } : fix))
    );
  };

  const handleResetFixes = () => {
    setFixes(BASELINE_FIXES);
    setSelectedFixId('fix-1');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 bg-[var(--bg-paper)]/90 backdrop-blur-sm border-b border-[var(--border-hairline)]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="inline-flex items-center gap-2 font-semibold text-[var(--ink-primary)]">
            <Layers className="w-5 h-5 text-[var(--signal-accent)]" aria-hidden="true" />
            <span>{CASE_STUDY_META.brandName}</span>
          </a>

          <nav aria-label="Case study sections" className="hidden md:flex items-center gap-6 text-sm text-[var(--ink-secondary)]">
            <a href="#interviews-heading" className="hover:text-[var(--ink-primary)]">Interviews</a>
            <a href="#journey-heading" className="hover:text-[var(--ink-primary)]">Journey Map</a>
            <a href="#rice-heading" className="hover:text-[var(--ink-primary)]">RICE Panel</a>
            <a href="#prototype-heading" className="hover:text-[var(--ink-primary)]">Redesign.fig</a>
            <a href="#validation-heading" className="hover:text-[var(--ink-primary)]">Validation</a>
          </nav>

          <a
            href="#prototype-heading"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--ink-primary)] text-white text-sm font-medium hover:opacity-90"
          >
            <span>Open prototype</span>
            <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main id="top" className="flex-1 max-w-[1160px] w-full mx-auto px-5 sm:px-8">
        {/* Hero & Hiring Manager Signal Bar */}
        <section className="py-12 md:py-16">
          <div className="flex flex-wrap items-center gap-2 mb-5">
            {CASE_STUDY_META.skills.map((skill) => (
              <span
                key={skill}
                className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--ink-secondary)]"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.08] tracking-tight text-[var(--ink-primary)]">
                {CASE_STUDY_META.projectTitle}: {CASE_STUDY_META.appName}
              </h1>
              <p className="text-lg text-[var(--ink-secondary)] mt-4 max-w-2xl">
                Interviewed 5 daily {CASE_STUDY_META.appName} shoppers, mapped friction across Onboarding → Search → Checkout, ranked fixes with RICE, and validated a clickable redesign.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <a
                href="#rice-heading"
                className="px-4 py-2.5 rounded-lg bg-[var(--signal-accent)] text-white text-sm font-semibold hover:opacity-90"
              >
                Inspect RICE scores
              </a>
              <a
                href="#interviews-heading"
                className="px-4 py-2.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-strong)] text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-canvas)]"
              >
                Read 5 interviews
              </a>
            </div>
          </div>

          {/* Hiring Manager Signal Bar */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 border-t border-[var(--border-hairline)]">
            {CASE_STUDY_META.hiringSignals.map((signal) => (
              <div key={signal.title} className="space-y-1">
                <h2 className="text-sm font-semibold text-[var(--ink-primary)]">{signal.title}</h2>
                <p className="text-sm text-[var(--ink-secondary)]">{signal.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5 User Interviews */}
        <InterviewSynthesis />

        {/* End-to-End Journey Map */}
        <section aria-labelledby="journey-heading" className="py-12 border-t border-[var(--border-hairline)]">
          <div className="mb-8">
            <h2 id="journey-heading" className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--ink-primary)]">
              End-to-end user journey map
            </h2>
            <p className="text-[var(--ink-secondary)] mt-1 max-w-2xl">
              Mapping the core flow from app open to order confirmation isolates where users abandon and which fix targets each stage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {JOURNEY_STAGES.map((stage, index) => (
              <div key={stage.id} className="relative flex flex-col">
                <article className="flex-1 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-5 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono-num text-xs font-semibold text-[var(--ink-muted)]">
                        Stage {stage.stepNumber}
                      </span>
                      <span className="text-xs font-mono-num font-semibold px-2.5 py-1 rounded-full bg-[var(--signal-accent-soft)] text-[var(--signal-accent)]">
                        {stage.dropOffRate}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-[var(--ink-primary)]">{stage.title}</h3>
                      {index < JOURNEY_STAGES.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-[var(--ink-muted)] hidden md:inline" aria-hidden="true" />
                      )}
                    </div>

                    <p className="text-sm text-[var(--ink-secondary)] mb-3">{stage.userAction}</p>
                    <p className="text-xs text-[var(--ink-primary)] bg-[var(--bg-paper)] p-3 rounded-lg border border-[var(--border-hairline)]">
                      <span className="font-semibold">Friction: </span>
                      {stage.friction}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-2 border-t border-[var(--border-hairline)]">
                    <span className="text-[var(--ink-muted)]">Sentiment: {stage.emotionLabel}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFixId(stage.linkedFixId);
                        document.getElementById('rice-heading')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="font-semibold text-[var(--signal-accent)] hover:underline cursor-pointer"
                    >
                      Inspect linked fix →
                    </button>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </section>

        {/* RICE Prioritization Panel */}
        <RicePanel
          fixes={fixes}
          selectedFixId={selectedFixId}
          onSelectFix={setSelectedFixId}
          onUpdateFix={handleUpdateFix}
          onReset={handleResetFixes}
        />

        {/* Interactive Redesign.fig Canvas */}
        <RedesignCanvas highlightedFixId={selectedFixId} />

        {/* Usability Validation & Learnings */}
        <section aria-labelledby="validation-heading" className="py-12 border-t border-[var(--border-hairline)]">
          <div className="mb-8">
            <h2 id="validation-heading" className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--ink-primary)]">
              Usability validation &amp; learnings
            </h2>
            <p className="text-[var(--ink-secondary)] mt-1 max-w-2xl">
              Tested the clickable Onboarding → Search → Checkout prototype with 5 real shoppers to verify whether the top fixes reduced friction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {VALIDATION_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-5"
              >
                <div className="text-sm text-[var(--ink-secondary)] mb-2">{metric.label}</div>
                <div className="flex items-baseline justify-between gap-2">
                  <div className="font-mono-num text-2xl font-bold text-[var(--ink-primary)]">
                    {metric.after}
                  </div>
                  <div className="text-xs font-mono-num font-semibold px-2 py-0.5 rounded bg-[var(--signal-teal-soft)] text-[var(--signal-teal)]">
                    {metric.delta}
                  </div>
                </div>
                <div className="text-xs text-[var(--ink-muted)] mt-1 font-mono-num">
                  Before: {metric.before}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-6">
            <h3 className="text-base font-semibold text-[var(--ink-primary)] mb-3">
              Key takeaways from prototype testing
            </h3>
            <ul className="space-y-2.5">
              {VALIDATION_LEARNINGS.map((learning) => (
                <li key={learning} className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]">
                  <CheckCircle2 className="w-4 h-4 text-[var(--signal-teal)] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{learning}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border-hairline)] py-8 mt-8">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[var(--ink-muted)]">
          <span>{CASE_STUDY_META.brandName} — {CASE_STUDY_META.projectTitle}</span>
          <span>User Research, Problem Framing, Wireframing &amp; RICE Prioritization</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
