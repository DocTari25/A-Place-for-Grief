import React, {useEffect, useState} from 'react';
import {ArrowLeft, Pause, Play, RotateCcw} from 'lucide-react';
import {GROUNDING_STEPS} from '../data/groundingAndResources';
import type {EducationTopicId} from '../types/grief';
import {buildPath, type AppPage} from '../utils/routing';

type BreathPhase = 'idle' | 'inhale' | 'exhale';

interface GroundingSectionProps {
  onNavigate: (page: AppPage, topicId?: EducationTopicId) => void;
}

export function GroundingSection({onNavigate}: GroundingSectionProps) {
  const [phase, setPhase] = useState<BreathPhase>('idle');
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [cyclesCompleted, setCyclesCompleted] = useState(0);

  useEffect(() => {
    if (phase === 'idle') {
      return;
    }

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) {
          return prev - 1;
        }
        if (phase === 'inhale') {
          setPhase('exhale');
          return 6;
        }
        setCyclesCompleted((c) => c + 1);
        setPhase('inhale');
        return 4;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [phase]);

  function startOrPause() {
    if (phase === 'idle') {
      setPhase('inhale');
      setSecondsLeft(4);
    } else {
      setPhase('idle');
    }
  }

  function resetBreathing() {
    setPhase('idle');
    setSecondsLeft(4);
    setCyclesCompleted(0);
  }

  function handleNav(event: React.MouseEvent<HTMLAnchorElement>, page: AppPage) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onNavigate(page);
  }

  const phaseInstruction =
    phase === 'idle'
      ? 'Ready when you are'
      : phase === 'inhale'
        ? 'Breathe in gently'
        : 'Breathe out slowly';

  return (
    <section
      id="grounding"
      aria-labelledby="grounding-title"
      className="bg-[#e7ede3] py-10 sm:py-16"
    >
      <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-8">
        <div className="mb-6">
          <a
            href={buildPath('home')}
            onClick={(e) => handleNav(e, 'home')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#275c4d] no-underline hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Home
          </a>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-3 text-[0.74rem] font-bold uppercase tracking-[0.16em] text-[#275c4d]">
              A moment to pause
            </p>
            <h1
              id="grounding-title"
              className="text-balance m-0 mb-5 text-[clamp(2.1rem,3.8vw,3.4rem)] leading-[1.1] tracking-[-0.03em] text-[#263e37]"
            >
              You can begin small.
            </h1>
            <p className="mb-4 max-w-[510px] text-[#405b4b]">
              When a wave of grief feels intense, there is no need to solve it immediately. A short
              pause may help you notice what you need next.
            </p>
            <p className="mb-7 max-w-[510px] text-[#405b4b]">
              Bring any part of your experience—including anger, relief, uncertainty, or no words at
              all—to a trusted conversation.
            </p>

            {/* Optional Gentle 4-6 Breathing Pacer */}
            <div className="rounded-2xl border border-[#c7d7c7] bg-[#fffefa] p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="m-0 font-sans text-sm font-bold text-[#263e37]">
                    Optional 4–6 breath pacer
                  </h2>
                  <p className="m-0 mt-0.5 text-xs text-[#52675d]">
                    Inhale for 4 seconds, exhale for 6. Stop anytime if this feels uncomfortable.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={startOrPause}
                    className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[#275c4d] bg-[#275c4d] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#1d493d]"
                  >
                    {phase === 'idle' ? (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        Begin pace
                      </>
                    ) : (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        Pause
                      </>
                    )}
                  </button>
                  {(phase !== 'idle' || cyclesCompleted > 0) && (
                    <button
                      type="button"
                      onClick={resetBreathing}
                      aria-label="Reset breathing pacer"
                      className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-[#c7d3c6] bg-[#fbfcf8] px-3 py-2 text-xs font-semibold text-[#263e37] hover:bg-[#e9f0e9]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center gap-4 rounded-xl bg-[#f3f6ef] px-4 py-3">
                <div
                  aria-hidden="true"
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-[#275c4d] bg-[#dce8dd] font-bold text-[#1d493d] transition-transform duration-1000 ${
                    phase === 'inhale'
                      ? 'scale-110'
                      : phase === 'exhale'
                        ? 'scale-90'
                        : 'scale-100'
                  }`}
                >
                  <span className="tabular-nums text-sm">
                    {phase === 'idle' ? '4·6' : `${secondsLeft}s`}
                  </span>
                </div>
                <div role="status" aria-live="polite" className="min-w-0">
                  <div className="text-sm font-bold text-[#263e37]">{phaseInstruction}</div>
                  <div className="tabular-nums text-xs text-[#52675d]">
                    {cyclesCompleted > 0
                      ? `${cyclesCompleted} ${cyclesCompleted === 1 ? 'breath cycle' : 'breath cycles'} completed`
                      : 'No rush—one gentle breath is enough.'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-3">
            {GROUNDING_STEPS.map((step) => (
              <div
                key={step.number}
                className="flex items-start gap-4 rounded-[13px] border border-[#d1dfd1] bg-[#fbfcf8] p-5"
              >
                <span className="font-editorial tabular-nums text-[1.6rem] leading-none text-[#275c4d]">
                  {step.number}
                </span>
                <div>
                  <strong className="mb-1 block text-[0.95rem] font-bold text-[#263e37]">
                    {step.title}
                  </strong>
                  <span className="text-[0.88rem] text-[#52675d]">{step.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
