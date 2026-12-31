import { AI_TOOLS } from '@/data/aiTools';
import { Icon } from '@/components/icons';

function prettyUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

export function AiToolsGift() {
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3 rounded-2xl border border-rose-400/20 bg-rose-400/[0.06] px-4 py-3 text-sm leading-relaxed text-rose-100/80">
        <Icon name="sparkles" className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
        <p>
          This is a hand-written list. Nothing runs an AI model on this site. Links open the tool
          in a new tab.
        </p>
      </div>

      <ul className="grid gap-3 md:grid-cols-2">
        {AI_TOOLS.map((tool, index) => (
          <li
            key={tool.id}
            className="panel flex flex-col gap-2 p-4 animate-fade-up"
            style={{ animationDelay: `${index * 40}ms` }}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-ember-50">{tool.name}</h3>
              <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ember-200/70">
                {tool.tag}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-ember-100/70">{tool.note}</p>
            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex w-fit items-center gap-1.5 break-all text-sm font-semibold text-ember-300 underline-offset-4 transition hover:text-gold-300 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-400/70"
            >
              {prettyUrl(tool.url)}
              <Icon name="external" className="h-3.5 w-3.5 shrink-0" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
