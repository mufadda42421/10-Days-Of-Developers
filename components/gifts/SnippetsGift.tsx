import { SNIPPETS } from '@/data/snippets';
import { CopyButton } from '@/components/CopyButton';

export function SnippetsGift() {
  return (
    <div className="space-y-4">
      {SNIPPETS.map((snippet, index) => (
        <article
          key={snippet.id}
          className="panel overflow-hidden animate-fade-up"
          style={{ animationDelay: `${index * 40}ms` }}
        >
          <div className="flex flex-wrap items-start justify-between gap-3 px-4 pt-4 sm:px-5">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-ember-400">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-base font-bold text-ember-50">{snippet.label}</h3>
                <span className="rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] uppercase text-ember-200/60">
                  {snippet.language}
                </span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-ember-100/60">{snippet.note}</p>
            </div>
            <CopyButton
              text={snippet.code}
              label="Copy code"
              copiedLabel="Code copied!"
              variant="soft"
              ariaLabel={`Copy ${snippet.label} snippet`}
              testId={`copy-snippet-${snippet.id}`}
            />
          </div>
          <pre className="mt-3 overflow-x-auto border-t border-white/5 bg-ink-950/70 px-4 py-4 font-mono text-[12.5px] leading-relaxed text-ember-100/90 sm:px-5">
            <code>{snippet.code}</code>
          </pre>
        </article>
      ))}
    </div>
  );
}
