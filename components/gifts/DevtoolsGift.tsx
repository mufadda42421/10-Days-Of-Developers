import { DEVTOOLS_TRICKS } from '@/data/devtools';
import { CopyButton } from '@/components/CopyButton';

export function DevtoolsGift() {
  return (
    <div className="space-y-4">
      {DEVTOOLS_TRICKS.map((trick, index) => (
        <article
          key={trick.id}
          className="panel p-4 sm:p-5 animate-fade-up"
          style={{ animationDelay: `${index * 40}ms` }}
        >
          <div className="flex items-start gap-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sky-400/25 to-indigo-500/15 font-mono text-sm font-bold text-sky-300">
              {index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-bold text-ember-50">{trick.title}</h3>
              <ol className="mt-2 space-y-1.5">
                {trick.steps.map((step, stepIndex) => (
                  <li
                    key={step}
                    className="flex items-start gap-2 text-sm leading-relaxed text-ember-100/70"
                  >
                    <span className="mt-0.5 font-mono text-xs font-semibold text-sky-300/80">
                      {stepIndex + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              {trick.command ? (
                <div className="mt-3 flex items-start gap-2 rounded-xl border border-sky-400/15 bg-ink-950/70 px-3 py-2.5">
                  <span className="select-none pt-0.5 font-mono text-xs text-sky-400" aria-hidden="true">
                    &gt;
                  </span>
                  <pre className="min-w-0 flex-1 overflow-x-auto whitespace-pre-wrap break-words font-mono text-[12.5px] leading-relaxed text-sky-100">
                    <code>{trick.command}</code>
                  </pre>
                  <CopyButton
                    text={trick.command}
                    variant="icon"
                    ariaLabel={`Copy command for ${trick.title}`}
                    testId={`copy-devtools-${trick.id}`}
                    className="!border-sky-400/25 !bg-ink-900/70 !text-sky-200 hover:!bg-sky-400/15"
                  />
                </div>
              ) : null}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
