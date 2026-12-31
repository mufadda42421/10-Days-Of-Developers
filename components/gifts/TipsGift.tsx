import { TIPS } from '@/data/tips';
import { CopyButton } from '@/components/CopyButton';

export function TipsGift() {
  return (
    <ol className="grid gap-3 md:grid-cols-2">
      {TIPS.map((tip, index) => (
        <li
          key={tip.id}
          className="panel flex items-start gap-3 p-4 animate-fade-up"
          style={{ animationDelay: `${index * 40}ms` }}
        >
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-amber-400/25 to-orange-500/15 font-mono text-sm font-bold text-gold-300">
            {index + 1}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-semibold leading-snug text-ember-50">{tip.text}</p>
            <p className="mt-1 text-sm leading-relaxed text-ember-100/60">{tip.note}</p>
          </div>
          <CopyButton
            text={`${tip.text} ${tip.note}`}
            variant="icon"
            ariaLabel={`Copy tip ${index + 1}`}
            testId={`copy-tip-${tip.id}`}
          />
        </li>
      ))}
    </ol>
  );
}
