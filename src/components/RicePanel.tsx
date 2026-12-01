import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { type RiceFix } from '../data/teardownData';

interface RicePanelProps {
  fixes: RiceFix[];
  selectedFixId: string;
  onSelectFix: (id: string) => void;
  onUpdateFix: (id: string, field: 'reach' | 'impact' | 'confidence' | 'effort', value: number) => void;
  onReset: () => void;
}

export function computeRiceScore(fix: Pick<RiceFix, 'reach' | 'impact' | 'confidence' | 'effort'>): number {
  if (fix.effort <= 0) return 0;
  return Math.round((fix.reach * fix.impact * fix.confidence) / fix.effort);
}

export function RicePanel({
  fixes,
  selectedFixId,
  onSelectFix,
  onUpdateFix,
  onReset,
}: RicePanelProps) {
  const sortedFixes = [...fixes].sort((a, b) => computeRiceScore(b) - computeRiceScore(a));
  const activeFix = fixes.find((f) => f.id === selectedFixId) ?? fixes[0];
  const activeScore = computeRiceScore(activeFix);

  const isModified = fixes.some((f) => computeRiceScore(f) !== f.baselineScore);

  return (
    <section aria-labelledby="rice-heading" className="py-12 border-t border-[var(--border-hairline)]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
        <div>
          <h2 id="rice-heading" className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--ink-primary)]">
            RICE prioritization panel
          </h2>
          <p className="text-[var(--ink-secondary)] mt-1 max-w-2xl">
            Candidate fixes ranked using <span className="font-mono-num text-sm bg-[var(--bg-canvas)] px-1.5 py-0.5 rounded">(Reach × Impact × Confidence) / Effort</span>. Select a fix to inspect or stress-test its inputs.
          </p>
        </div>

        {isModified && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-canvas)] cursor-pointer self-start"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset baseline (84 / 61 / 37)</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Ranked fix list */}
        <div className="lg:col-span-5 space-y-3">
          {sortedFixes.map((fix, idx) => {
            const score = computeRiceScore(fix);
            const selected = fix.id === activeFix.id;
            return (
              <button
                key={fix.id}
                type="button"
                onClick={() => onSelectFix(fix.id)}
                className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[var(--bg-surface)] border-[var(--signal-accent)] shadow-xs'
                    : 'bg-[var(--bg-surface)] border-[var(--border-hairline)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono-num px-2 py-0.5 rounded bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[var(--ink-secondary)]">
                      #{idx + 1}
                    </span>
                    <span className="text-sm font-semibold text-[var(--signal-accent)] font-mono-num">
                      {fix.label} · {score}
                    </span>
                  </div>
                  <span className="text-xs text-[var(--ink-muted)] capitalize">
                    {fix.stage}
                  </span>
                </div>
                <p className="font-semibold text-[var(--ink-primary)] text-base">
                  {fix.title}
                </p>
                <p className="text-xs text-[var(--ink-secondary)] mt-1 line-clamp-2">
                  {fix.rationale}
                </p>
              </button>
            );
          })}
        </div>

        {/* Interactive RICE calculator */}
        <div className="lg:col-span-7 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--border-hairline)]">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)] mb-1">
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Interactive RICE breakdown</span>
              </div>
              <h3 className="text-lg font-semibold text-[var(--ink-primary)]">
                {activeFix.label}: {activeFix.title}
              </h3>
            </div>
            <div className="text-right">
              <div className="text-xs text-[var(--ink-muted)]">RICE score</div>
              <div className="text-3xl font-bold font-mono-num text-[var(--signal-accent)]">
                {activeScore}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 py-5">
            <label className="block">
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-medium text-[var(--ink-primary)]">Reach (users/week)</span>
                <span className="font-mono-num font-semibold text-[var(--ink-primary)]">{activeFix.reach}</span>
              </div>
              <input
                type="range"
                min={50}
                max={500}
                step={5}
                value={activeFix.reach}
                onChange={(e) => onUpdateFix(activeFix.id, 'reach', Number(e.target.value))}
                className="w-full accent-[var(--signal-accent)] cursor-pointer"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-medium text-[var(--ink-primary)]">Impact (0.5 – 3.0)</span>
                <span className="font-mono-num font-semibold text-[var(--ink-primary)]">{activeFix.impact}x</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={3}
                step={0.25}
                value={activeFix.impact}
                onChange={(e) => onUpdateFix(activeFix.id, 'impact', Number(e.target.value))}
                className="w-full accent-[var(--signal-accent)] cursor-pointer"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-medium text-[var(--ink-primary)]">Confidence (%)</span>
                <span className="font-mono-num font-semibold text-[var(--ink-primary)]">
                  {Math.round(activeFix.confidence * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0.5}
                max={1}
                step={0.05}
                value={activeFix.confidence}
                onChange={(e) => onUpdateFix(activeFix.id, 'confidence', Number(e.target.value))}
                className="w-full accent-[var(--signal-accent)] cursor-pointer"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-medium text-[var(--ink-primary)]">Effort (person-days)</span>
                <span className="font-mono-num font-semibold text-[var(--ink-primary)]">{activeFix.effort}d</span>
              </div>
              <input
                type="range"
                min={2}
                max={20}
                step={1}
                value={activeFix.effort}
                onChange={(e) => onUpdateFix(activeFix.id, 'effort', Number(e.target.value))}
                className="w-full accent-[var(--signal-accent)] cursor-pointer"
              />
            </label>
          </div>

          <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[var(--ink-secondary)]">
            <div className="font-mono-num">
              ({activeFix.reach} × {activeFix.impact} × {Math.round(activeFix.confidence * 100)}%) / {activeFix.effort} = <strong className="text-[var(--ink-primary)]">{activeScore}</strong>
            </div>
            <div>
              Baseline: <span className="font-mono-num font-semibold">{activeFix.baselineScore}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
