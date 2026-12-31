import { META_PACKS } from '@/data/metaPacks';
import { CopyButton } from '@/components/CopyButton';

export function MetaGift() {
  return (
    <div className="space-y-4">
      <p className="max-w-3xl text-sm leading-relaxed text-ember-100/65">
        Pick a pack, copy the code and paste it in your page. Replace{' '}
        <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-ember-100">
          your-site.com
        </code>{' '}
        with your real domain.
      </p>

      {META_PACKS.map((pack, index) => (
        <article
          key={pack.id}
          className="panel overflow-hidden animate-fade-up"
          style={{ animationDelay: `${index * 40}ms` }}
          data-testid={`meta-pack-${pack.id}`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3 px-4 pt-4 sm:px-5">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-ember-400">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-base font-bold text-ember-50">{pack.title}</h3>
                <span className="rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] uppercase text-ember-200/60">
                  {pack.language}
                </span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-ember-100/60">{pack.description}</p>
            </div>
            <CopyButton
              text={pack.code}
              label="Copy block"
              copiedLabel="Copied!"
              variant="soft"
              ariaLabel={`Copy ${pack.title} block`}
              testId={`copy-meta-${pack.id}`}
            />
          </div>
          <p className="mt-3 px-4 text-xs text-ember-200/45 sm:px-5">{pack.where}</p>
          <pre className="mt-2 overflow-x-auto border-t border-white/5 bg-ink-950/70 px-4 py-4 font-mono text-[12.5px] leading-relaxed text-ember-100/90 sm:px-5">
            <code>{pack.code}</code>
          </pre>
        </article>
      ))}
    </div>
  );
}
