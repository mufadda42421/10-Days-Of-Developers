import { AGENT_PROMPTS } from '@/data/prompts';
import { CopyButton } from '@/components/CopyButton';

export function PromptsGift() {
  return (
    <div className="space-y-4">
      {AGENT_PROMPTS.map((item, index) => (
        <article
          key={item.id}
          className="panel p-4 sm:p-5 animate-fade-up"
          style={{ animationDelay: `${index * 40}ms` }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-semibold text-fuchsia-300">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-base font-bold text-ember-50">{item.title}</h3>
            </div>
            <CopyButton
              text={item.prompt}
              label="Copy prompt"
              copiedLabel="Prompt copied!"
              variant="soft"
              ariaLabel={`Copy prompt: ${item.title}`}
              testId={`copy-prompt-${item.id}`}
              className="!border-fuchsia-400/30 !bg-fuchsia-400/10 !text-fuchsia-100 hover:!bg-fuchsia-400/20"
            />
          </div>
          <blockquote className="mt-3 rounded-xl border-l-2 border-fuchsia-400/60 bg-ink-950/60 px-4 py-3 text-sm leading-relaxed text-ember-50/90">
            {item.prompt}
          </blockquote>
        </article>
      ))}
    </div>
  );
}
