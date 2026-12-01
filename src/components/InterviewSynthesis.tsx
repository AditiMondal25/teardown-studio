import { useState } from 'react';
import { MessageSquareQuote, Users } from 'lucide-react';
import { INTERVIEWS, type JourneyStageId } from '../data/teardownData';

type FilterStage = 'all' | JourneyStageId;

const STAGE_LABELS: Record<FilterStage, string> = {
  all: 'All (5)',
  onboarding: 'Onboarding',
  search: 'Search',
  checkout: 'Checkout',
};

export function InterviewSynthesis() {
  const [filter, setFilter] = useState<FilterStage>('all');

  const visibleInterviews =
    filter === 'all'
      ? INTERVIEWS
      : INTERVIEWS.filter((item) => item.stage === filter);

  return (
    <section aria-labelledby="interviews-heading" className="py-12 border-t border-[var(--border-hairline)]">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--signal-accent-soft)] text-[var(--signal-accent)] text-sm font-semibold mb-3">
            <Users className="w-4 h-4" aria-hidden="true" />
            <span>5 user interviews</span>
          </div>
          <h2 id="interviews-heading" className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--ink-primary)]">
            Pain points captured from daily FreshCart shoppers
          </h2>
          <p className="text-[var(--ink-secondary)] mt-1 max-w-2xl">
            Moderated 20-minute sessions with 5 recurring users uncovered three high-friction drop-off moments across the core flow.
          </p>
        </div>

        <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-hairline)] self-start">
          {(Object.keys(STAGE_LABELS) as FilterStage[]).map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {STAGE_LABELS[key]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleInterviews.map((item) => (
          <article
            key={item.id}
            className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-5 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <h3 className="font-semibold text-[var(--ink-primary)]">{item.participant}</h3>
                  <p className="text-xs text-[var(--ink-muted)]">{item.role}</p>
                </div>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[var(--ink-secondary)] capitalize">
                  {item.stage}
                </span>
              </div>

              <blockquote className="text-sm text-[var(--ink-primary)] leading-relaxed flex gap-2">
                <MessageSquareQuote className="w-4 h-4 shrink-0 text-[var(--signal-accent)] mt-0.5" aria-hidden="true" />
                <span>“{item.quote}”</span>
              </blockquote>
            </div>

            <div className="pt-3 border-t border-[var(--border-hairline)] space-y-1.5 text-xs">
              <p className="text-[var(--ink-secondary)]">
                <span className="font-semibold text-[var(--ink-primary)]">Friction: </span>
                {item.painPoint}
              </p>
              <p className="text-[var(--signal-teal)] font-medium">
                <span className="font-semibold">Opportunity: </span>
                {item.insight}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
