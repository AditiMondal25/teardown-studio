import { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Lock,
  MapPin,
  Search,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { type JourneyStageId } from '../data/teardownData';

interface RedesignCanvasProps {
  highlightedFixId: string;
}

export function RedesignCanvas({ highlightedFixId }: RedesignCanvasProps) {
  const [mode, setMode] = useState<'after' | 'before'>('after');
  const [activeScreen, setActiveScreen] = useState<JourneyStageId>('onboarding');
  const [inStockOnly, setInStockOnly] = useState(true);
  const [cartAdded, setCartAdded] = useState(true);
  const [slot, setSlot] = useState<'15 min' | '30 min'>('15 min');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const isAfter = mode === 'after';

  return (
    <section aria-labelledby="prototype-heading" className="py-12 border-t border-[var(--border-hairline)]">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-6">
        <div>
          <h2 id="prototype-heading" className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--ink-primary)]">
            Clickable prototype: Redesign.fig
          </h2>
          <p className="text-[var(--ink-secondary)] mt-1 max-w-2xl">
            Three connected mobile screens (<span className="font-medium text-[var(--ink-primary)]">Onboarding → Search → Checkout</span>). Toggle Before vs. After or click through the live hotspots inside each phone.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-hairline)] self-start">
          <button
            type="button"
            onClick={() => {
              setMode('before');
              setOrderPlaced(false);
            }}
            className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
              !isAfter
                ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            Before (Current)
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('after');
              setOrderPlaced(false);
            }}
            className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
              isAfter
                ? 'bg-[var(--signal-accent)] text-white shadow-xs'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            After (Redesign)
          </button>
        </div>
      </div>

      {/* Figma-style canvas */}
      <div className="figma-canvas-bg border border-[var(--border-strong)] rounded-2xl overflow-hidden">
        {/* Figma file top bar */}
        <div className="bg-[var(--bg-surface)] border-b border-[var(--border-hairline)] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-[var(--ink-primary)] text-white text-xs font-mono-num">
              F
            </span>
            <span className="font-mono-num text-sm font-semibold text-[var(--ink-primary)]">
              Redesign.fig
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[var(--ink-secondary)]">
              {isAfter ? 'Prototype v2 (Fixes 1–3)' : 'Baseline audit'}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-[var(--ink-secondary)]">
            <span>Active flow:</span>
            <span className="font-medium text-[var(--ink-primary)] capitalize">{activeScreen}</span>
          </div>
        </div>

        {/* 3 connected screens */}
        <div className="p-6 md:p-10 overflow-x-auto">
          <div className="min-w-[820px] grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-3">
            {/* Screen 1: Onboarding */}
            <div
              onClick={() => setActiveScreen('onboarding')}
              className={`rounded-2xl p-3 transition-transform cursor-pointer ${
                activeScreen === 'onboarding' ? 'ring-2 ring-[var(--signal-accent)] bg-[var(--bg-surface)]/60' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-2.5 px-1">
                <span className="text-xs font-semibold text-[var(--ink-primary)]">01 Onboarding</span>
                <span
                  className={`text-[11px] font-mono-num px-2 py-0.5 rounded ${
                    highlightedFixId === 'fix-2'
                      ? 'bg-[var(--signal-accent)] text-white'
                      : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border border-[var(--border-hairline)]'
                  }`}
                >
                  Fix 2 · 61
                </span>
              </div>

              <div className="bg-[var(--bg-surface)] border-2 border-[var(--ink-primary)] rounded-[26px] p-4 h-[370px] flex flex-col justify-between shadow-sm">
                <div>
                  <div className="w-12 h-1 rounded-full bg-[var(--border-strong)] mx-auto mb-4" />
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--signal-teal)] mb-2">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>FreshCart</span>
                  </div>

                  {isAfter ? (
                    <>
                      <h3 className="text-base font-bold text-[var(--ink-primary)] leading-snug">
                        Check 15-min delivery in your zip
                      </h3>
                      <p className="text-xs text-[var(--ink-secondary)] mt-1">
                        Browse full inventory first. Add your apartment details only at checkout.
                      </p>
                      <div className="mt-4 p-2.5 rounded-lg bg-[var(--bg-paper)] border border-[var(--border-hairline)] flex items-center justify-between">
                        <span className="font-mono-num text-sm font-semibold text-[var(--ink-primary)]">94107</span>
                        <span className="text-[11px] font-medium text-[var(--signal-teal)]">In 15-min zone</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <h3 className="text-base font-bold text-[var(--ink-primary)] leading-snug">
                        Create account to continue
                      </h3>
                      <p className="text-xs text-[var(--ink-secondary)] mt-1">
                        Step 2 of 4: Enter phone, street address, buzzer code, and delivery notes.
                      </p>
                      <div className="mt-3 space-y-2">
                        <div className="h-7 rounded bg-[var(--bg-canvas)] border border-[var(--border-hairline)] px-2 flex items-center text-[11px] text-[var(--ink-muted)]">
                          Phone number *
                        </div>
                        <div className="h-7 rounded bg-[var(--bg-canvas)] border border-[var(--border-hairline)] px-2 flex items-center text-[11px] text-[var(--ink-muted)]">
                          Street + Apt / Buzzer *
                        </div>
                        <div className="h-7 rounded bg-[var(--bg-canvas)] border border-[var(--border-hairline)] px-2 flex items-center text-[11px] text-[var(--ink-muted)]">
                          Email verification *
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {isAfter ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveScreen('search');
                    }}
                    className="w-full py-2.5 rounded-xl bg-[var(--ink-primary)] text-white text-xs font-semibold hover:opacity-90 cursor-pointer"
                  >
                    Browse catalog now →
                  </button>
                ) : (
                  <div className="w-full py-2.5 rounded-xl bg-[var(--bg-canvas)] text-[var(--ink-muted)] text-xs font-semibold text-center">
                    Verify phone to unlock
                  </div>
                )}
              </div>
            </div>

            {/* Arrow 1 -> 2 */}
            <div className="flex flex-col items-center justify-center text-[var(--ink-secondary)]" aria-hidden="true">
              <ArrowRight className="w-6 h-6 text-[var(--signal-accent)]" />
              <span className="text-[10px] font-mono-num mt-1">tap</span>
            </div>

            {/* Screen 2: Search */}
            <div
              onClick={() => setActiveScreen('search')}
              className={`rounded-2xl p-3 transition-transform cursor-pointer ${
                activeScreen === 'search' ? 'ring-2 ring-[var(--signal-accent)] bg-[var(--bg-surface)]/60' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-2.5 px-1">
                <span className="text-xs font-semibold text-[var(--ink-primary)]">02 Search</span>
                <span
                  className={`text-[11px] font-mono-num px-2 py-0.5 rounded ${
                    highlightedFixId === 'fix-1'
                      ? 'bg-[var(--signal-accent)] text-white'
                      : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border border-[var(--border-hairline)]'
                  }`}
                >
                  Fix 1 · 84
                </span>
              </div>

              <div className="bg-[var(--bg-surface)] border-2 border-[var(--ink-primary)] rounded-[26px] p-4 h-[370px] flex flex-col justify-between shadow-sm">
                <div>
                  <div className="w-12 h-1 rounded-full bg-[var(--border-strong)] mx-auto mb-4" />
                  <div className="flex items-center gap-2 px-2.5 py-2 rounded-lg bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-xs text-[var(--ink-primary)]">
                    <Search className="w-3.5 h-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                    <span className="font-medium">oat milk</span>
                  </div>

                  {isAfter ? (
                    <>
                      <div className="flex items-center gap-1.5 mt-2.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setInStockOnly((v) => !v);
                          }}
                          className={`text-[11px] px-2 py-1 rounded-full border cursor-pointer ${
                            inStockOnly
                              ? 'bg-[var(--signal-teal-soft)] border-[var(--signal-teal)] text-[var(--signal-teal)] font-medium'
                              : 'bg-[var(--bg-paper)] border-[var(--border-hairline)] text-[var(--ink-secondary)]'
                          }`}
                        >
                          {inStockOnly ? '✓ In stock' : 'In stock'}
                        </button>
                        <span className="text-[11px] px-2 py-1 rounded-full bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[var(--ink-secondary)]">
                          Buy again
                        </span>
                      </div>

                      <div className="mt-3 space-y-2">
                        <div className="p-2.5 rounded-lg border border-[var(--signal-teal)] bg-[var(--signal-teal-soft)]/50 flex items-center justify-between">
                          <div>
                            <div className="text-xs font-semibold text-[var(--ink-primary)]">Barista Oat Milk 1L</div>
                            <div className="text-[11px] font-mono-num text-[var(--ink-secondary)]">$4.49 · Exact match</div>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setCartAdded(true);
                            }}
                            className="px-2 py-1 rounded bg-[var(--ink-primary)] text-white text-[11px] font-medium cursor-pointer"
                          >
                            {cartAdded ? 'Added ✓' : '+ Add'}
                          </button>
                        </div>

                        <div className="p-2.5 rounded-lg border border-[var(--border-hairline)] flex items-center justify-between">
                          <div>
                            <div className="text-xs font-semibold text-[var(--ink-primary)]">Organic Sourdough</div>
                            <div className="text-[11px] font-mono-num text-[var(--ink-secondary)]">$5.99 · Buy again</div>
                          </div>
                          <span className="text-[11px] text-[var(--signal-teal)] font-medium">In cart</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="mt-3 space-y-2">
                      <div className="p-2 rounded-lg bg-[var(--signal-amber-soft)] border border-[var(--border-hairline)]">
                        <div className="text-[10px] font-medium text-[var(--signal-amber)]">Sponsored</div>
                        <div className="text-xs font-semibold text-[var(--ink-primary)]">Crunchy Oat Cookies</div>
                      </div>
                      <div className="p-2 rounded-lg bg-[var(--signal-amber-soft)] border border-[var(--border-hairline)]">
                        <div className="text-[10px] font-medium text-[var(--signal-amber)]">Sponsored</div>
                        <div className="text-xs font-semibold text-[var(--ink-primary)]">Almond Snack Pack</div>
                      </div>
                      <div className="p-2 rounded-lg border border-[var(--border-hairline)] opacity-60">
                        <div className="text-xs text-[var(--ink-muted)]">Scroll for exact match…</div>
                      </div>
                    </div>
                  )}
                </div>

                {isAfter ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveScreen('checkout');
                    }}
                    className="w-full py-2.5 rounded-xl bg-[var(--signal-accent)] text-white text-xs font-semibold flex items-center justify-center gap-1.5 hover:opacity-90 cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Review cart · $18.40 →</span>
                  </button>
                ) : (
                  <div className="w-full py-2.5 rounded-xl bg-[var(--bg-canvas)] text-[var(--ink-muted)] text-xs font-semibold text-center">
                    Cart (fees calculated later)
                  </div>
                )}
              </div>
            </div>

            {/* Arrow 2 -> 3 */}
            <div className="flex flex-col items-center justify-center text-[var(--ink-secondary)]" aria-hidden="true">
              <ArrowRight className="w-6 h-6 text-[var(--signal-accent)]" />
              <span className="text-[10px] font-mono-num mt-1">tap</span>
            </div>

            {/* Screen 3: Checkout */}
            <div
              onClick={() => setActiveScreen('checkout')}
              className={`rounded-2xl p-3 transition-transform cursor-pointer ${
                activeScreen === 'checkout' ? 'ring-2 ring-[var(--signal-accent)] bg-[var(--bg-surface)]/60' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-2.5 px-1">
                <span className="text-xs font-semibold text-[var(--ink-primary)]">03 Checkout</span>
                <span
                  className={`text-[11px] font-mono-num px-2 py-0.5 rounded ${
                    highlightedFixId === 'fix-3'
                      ? 'bg-[var(--signal-accent)] text-white'
                      : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border border-[var(--border-hairline)]'
                  }`}
                >
                  Fix 3 · 37
                </span>
              </div>

              <div className="bg-[var(--bg-surface)] border-2 border-[var(--ink-primary)] rounded-[26px] p-4 h-[370px] flex flex-col justify-between shadow-sm">
                <div>
                  <div className="w-12 h-1 rounded-full bg-[var(--border-strong)] mx-auto mb-4" />
                  <h3 className="text-base font-bold text-[var(--ink-primary)]">Checkout</h3>

                  {isAfter ? (
                    <div className="mt-3 space-y-2.5">
                      <div className="flex gap-1.5">
                        {(['15 min', '30 min'] as const).map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSlot(option);
                            }}
                            className={`flex-1 py-1.5 rounded-lg text-xs font-medium border flex items-center justify-center gap-1 cursor-pointer ${
                              slot === option
                                ? 'bg-[var(--ink-primary)] text-white border-[var(--ink-primary)]'
                                : 'bg-[var(--bg-paper)] text-[var(--ink-secondary)] border-[var(--border-hairline)]'
                            }`}
                          >
                            <Clock className="w-3 h-3" aria-hidden="true" />
                            <span>{option}</span>
                          </button>
                        ))}
                      </div>

                      <div className="p-2.5 rounded-lg bg-[var(--bg-paper)] border border-[var(--border-hairline)] space-y-1 text-xs">
                        <div className="flex justify-between text-[var(--ink-secondary)]">
                          <span>Items (2)</span>
                          <span className="font-mono-num">$15.45</span>
                        </div>
                        <div className="flex justify-between text-[var(--ink-secondary)]">
                          <span>Delivery + service</span>
                          <span className="font-mono-num">$2.95</span>
                        </div>
                        <div className="flex justify-between font-semibold text-[var(--ink-primary)] pt-1 border-t border-[var(--border-hairline)]">
                          <span>Total</span>
                          <span className="font-mono-num">$18.40</span>
                        </div>
                      </div>

                      <div className="p-2 rounded-lg border border-[var(--signal-teal)] bg-[var(--signal-teal-soft)]/50 flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1 font-medium text-[var(--ink-primary)]">
                          <Lock className="w-3 h-3 text-[var(--signal-teal)]" aria-hidden="true" />
                          Apple Pay preserved
                        </span>
                        <Check className="w-3.5 h-3.5 text-[var(--signal-teal)]" aria-hidden="true" />
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3 space-y-2 text-xs">
                      <div className="p-2 rounded-lg bg-[var(--bg-paper)] border border-[var(--border-hairline)] flex justify-between">
                        <span>Items subtotal</span>
                        <span className="font-mono-num">$15.45</span>
                      </div>
                      <div className="p-2 rounded-lg bg-[var(--signal-accent-soft)] border border-[var(--signal-accent)]/30 flex justify-between text-[var(--signal-accent)] font-medium">
                        <span>Surprise fee + tip</span>
                        <span className="font-mono-num">+$8.95</span>
                      </div>
                      <div className="p-2 rounded-lg bg-[var(--bg-canvas)] text-[var(--ink-muted)]">
                        Payment method reset — re-enter card
                      </div>
                    </div>
                  )}
                </div>

                {isAfter ? (
                  orderPlaced ? (
                    <div className="w-full py-2.5 rounded-xl bg-[var(--signal-teal)] text-white text-xs font-semibold flex items-center justify-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>Order confirmed ({slot})</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOrderPlaced(true);
                      }}
                      className="w-full py-2.5 rounded-xl bg-[var(--ink-primary)] text-white text-xs font-semibold flex items-center justify-center gap-1.5 hover:opacity-90 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pay $18.40 with Apple Pay</span>
                    </button>
                  )
                ) : (
                  <div className="w-full py-2.5 rounded-xl bg-[var(--bg-canvas)] text-[var(--ink-muted)] text-xs font-semibold text-center">
                    Re-enter card ($24.40)
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
