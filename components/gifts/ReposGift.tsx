import { REPOS } from '@/data/repos';
import { Icon } from '@/components/icons';

export function ReposGift() {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {REPOS.map((repo, index) => (
        <li
          key={repo.id}
          className="panel flex flex-col gap-2 p-4 animate-fade-up"
          style={{ animationDelay: `${index * 40}ms` }}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-ember-100">
                <Icon name="github" className="h-5 w-5" />
              </span>
              <span className="min-w-0 break-words font-mono text-sm font-semibold text-ember-50">
                {repo.repo}
              </span>
            </div>
            {repo.stars ? (
              <span className="shrink-0 rounded-full border border-gold-400/25 bg-gold-400/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-gold-300">
                ★ {repo.stars}
              </span>
            ) : null}
          </div>
          <p className="text-sm leading-relaxed text-ember-100/70">{repo.reason}</p>
          <a
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-ember-300 underline-offset-4 transition hover:text-gold-300 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-400/70"
          >
            Open on GitHub
            <Icon name="external" className="h-3.5 w-3.5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
