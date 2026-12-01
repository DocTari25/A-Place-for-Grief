import React, {useState} from 'react';
import {ArrowLeft, ArrowRight, Check, Copy, Download, Printer, Trash2} from 'lucide-react';
import {EDUCATION_TOPICS} from '../data/educationTopics';
import {ALL_CONCERNS} from '../data/griefConcerns';
import {LOW_ENERGY_MESSAGE_TEMPLATES} from '../data/groundingAndResources';
import type {CarePlanState, EducationTopicId} from '../types/grief';
import {buildCarePlanTextExport} from '../utils/concernSearch';
import {buildPath, type AppPage} from '../utils/routing';

interface CarePlanPageProps {
  carePlan: CarePlanState;
  onNavigate: (page: AppPage, topicId?: EducationTopicId) => void;
  onRemoveConcern: (concernId: string) => void;
  onRemoveTopic: (topicId: EducationTopicId) => void;
  onClearAll: () => void;
}

export function CarePlanPage({
  carePlan,
  onNavigate,
  onRemoveConcern,
  onRemoveTopic,
  onClearAll,
}: CarePlanPageProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const savedConcerns = ALL_CONCERNS.filter((c) => carePlan.savedConcernIds.includes(c.id));
  const savedTopics = EDUCATION_TOPICS.filter((t) => carePlan.savedTopicIds.includes(t.id));
  const reflectionEntries = Object.entries(carePlan.reflections).filter(
    ([, text]) => text.trim().length > 0,
  );

  const topicTitleMap = Object.fromEntries(EDUCATION_TOPICS.map((t) => [t.id, t.tabLabel]));

  function handleNav(
    event: React.MouseEvent<HTMLAnchorElement>,
    page: AppPage,
    topicId?: EducationTopicId,
  ) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onNavigate(page, topicId);
  }

  async function copyTemplate(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2000);
    } catch {
      setCopiedId(id);
    }
  }

  function downloadCarePlan() {
    const content = buildCarePlanTextExport(carePlan, ALL_CONCERNS, topicTitleMap);
    const blob = new Blob([content], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'my-grief-care-plan.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <section
      id="care-plan"
      aria-labelledby="care-plan-title"
      className="mx-auto w-full max-w-[1180px] px-4 py-10 sm:px-8 sm:py-14"
    >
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

      <div className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <p className="mb-2 text-[0.74rem] font-bold uppercase tracking-[0.16em] text-[#275c4d]">
            Private to this device
          </p>
          <h1
            id="care-plan-title"
            className="text-balance m-0 text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.1] tracking-[-0.03em] text-[#263e37]"
          >
            My Care Plan for Today
          </h1>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={downloadCarePlan}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#275c4d] bg-[#275c4d] px-4 py-2 text-xs font-bold text-white hover:bg-[#1d493d]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download (.txt)
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#c7d3c6] bg-[#fffefa] px-4 py-2 text-xs font-bold text-[#263e37] hover:bg-[#e9f0e9]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            Print
          </button>
          {(savedConcerns.length > 0 || savedTopics.length > 0 || reflectionEntries.length > 0) && (
            <button
              type="button"
              onClick={onClearAll}
              className="min-h-[40px] px-2 text-xs font-semibold text-[#52675d] underline underline-offset-4 hover:text-[#263e37]"
            >
              Clear saved items
            </button>
          )}
        </div>
      </div>

      <p className="mb-8 max-w-[780px] rounded-xl border border-[#d6ded5] bg-[#eef3e9] px-4 py-3 text-sm leading-relaxed text-[#355044]">
        Anything you save or write here stays only in your browser on this device. Nothing is sent
        to a server.
      </p>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Left Column: Saved Concerns, Topics & Private Notes */}
        <div className="space-y-7">
          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="m-0 text-xl text-[#263e37]">
                Saved concerns (<span className="tabular-nums">{savedConcerns.length}</span>)
              </h2>
              <a
                href={buildPath('concerns')}
                onClick={(e) => handleNav(e, 'concerns')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#275c4d] no-underline hover:underline"
              >
                Browse concerns <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {savedConcerns.length === 0 ? (
              <p className="m-0 rounded-xl border border-dashed border-[#c7d3c6] bg-[#fffefa] p-5 text-sm text-[#52675d]">
                Open any concern on the Explore concerns page and choose “Save for today” to keep
                its immediate steps here.
              </p>
            ) : (
              <ul className="m-0 list-none space-y-3 p-0">
                {savedConcerns.map((concern) => (
                  <li
                    key={concern.id}
                    className="rounded-xl border border-[#d6ded5] bg-[#fffefa] p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-xs font-medium text-[#52675d]">{concern.category}</div>
                        <div className="text-base font-bold text-[#263e37]">{concern.title}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveConcern(concern.id)}
                        aria-label={`Remove "${concern.title}" from care plan`}
                        className="rounded-md p-1.5 text-[#52675d] hover:bg-[#f7ede5] hover:text-[#263e37]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-2.5 mb-0 text-sm leading-relaxed text-[#435a4e]">
                      <strong className="text-[#263e37]">Today: </strong>
                      {concern.immediateCare}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="m-0 text-xl text-[#263e37]">
                Saved learning topics (<span className="tabular-nums">{savedTopics.length}</span>)
              </h2>
              <a
                href={buildPath('learn', 'understanding')}
                onClick={(e) => handleNav(e, 'learn', 'understanding')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#275c4d] no-underline hover:underline"
              >
                Open topics <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {savedTopics.length === 0 ? (
              <p className="m-0 rounded-xl border border-dashed border-[#c7d3c6] bg-[#fffefa] p-5 text-sm text-[#52675d]">
                Save any learning topic page to revisit it quickly here.
              </p>
            ) : (
              <ul className="m-0 list-none space-y-2 p-0">
                {savedTopics.map((topic) => (
                  <li
                    key={topic.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#d6ded5] bg-[#fffefa] px-4 py-3"
                  >
                    <a
                      href={buildPath('learn', topic.id)}
                      onClick={(e) => handleNav(e, 'learn', topic.id)}
                      className="text-sm font-semibold text-[#263e37] hover:underline"
                    >
                      {topic.tabLabel}
                    </a>
                    <button
                      type="button"
                      onClick={() => onRemoveTopic(topic.id)}
                      aria-label={`Remove "${topic.tabLabel}" from care plan`}
                      className="rounded-md p-1.5 text-[#52675d] hover:bg-[#f7ede5] hover:text-[#263e37]"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {reflectionEntries.length > 0 && (
            <div>
              <h2 className="m-0 mb-3 text-xl text-[#263e37]">Private notes</h2>
              <ul className="m-0 list-none space-y-2.5 p-0">
                {reflectionEntries.map(([concernId, noteText]) => {
                  const concern = ALL_CONCERNS.find((c) => c.id === concernId);
                  return (
                    <li
                      key={concernId}
                      className="rounded-xl border border-[#d6ded5] bg-[#fffefa] p-4"
                    >
                      <div className="text-xs font-bold text-[#275c4d]">
                        {concern ? concern.title : concernId}
                      </div>
                      <p className="mt-1 mb-0 whitespace-pre-wrap text-sm text-[#263e37]">
                        {noteText}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {/* Right Column: Low-Energy Message Templates */}
        <div>
          <h2 className="m-0 mb-1.5 text-xl text-[#263e37]">Low-energy messages to send</h2>
          <p className="m-0 mb-4 text-sm text-[#52675d]">
            When finding words feels exhausting, copy one of these to text a safe person.
          </p>
          <div className="space-y-3">
            {LOW_ENERGY_MESSAGE_TEMPLATES.map((tpl) => {
              const isCopied = copiedId === tpl.id;
              return (
                <div
                  key={tpl.id}
                  className="rounded-xl border border-[#d6ded5] bg-[#fffefa] p-4"
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#275c4d]">{tpl.label}</span>
                    <button
                      type="button"
                      onClick={() => copyTemplate(tpl.id, tpl.message)}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#c7d3c6] bg-[#fbfcf8] px-3 py-1 text-xs font-semibold text-[#263e37] hover:bg-[#e9f0e9]"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#275c4d]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#52675d]" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <p className="m-0 text-sm text-[#355044]">“{tpl.message}”</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
