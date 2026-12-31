import { TERMINAL_TRICKS } from '@/data/terminal';
import { CopyButton } from '@/components/CopyButton';

export function TerminalGift() {
  return (
    <div className="overflow-hidden rounded-2xl border border-emerald-400/20 bg-[#0a0f0d] shadow-card">
      <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.03] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-xs text-emerald-100/50">
          terminal — 10 tricks
        </span>
      </div>

      <ul>
        {TERMINAL_TRICKS.map((trick, index) => (
          <li
            key={trick.id}
            className="border-b border-white/5 px-4 py-4 last:border-b-0 sm:px-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-50">
                  <span className="font-mono text-xs text-emerald-400/70">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {trick.title}
                </div>
                <div className="mt-2 flex items-center gap-2 rounded-lg border border-emerald-400/15 bg-black/40 px-3 py-2 font-mono text-[13px] text-emerald-200">
                  <span className="select-none text-emerald-500" aria-hidden="true">
                    {trick.isShortcut ? '⌨' : '$'}
                  </span>
                  <code className="min-w-0 break-words">{trick.command}</code>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-emerald-100/50 sm:text-sm">
                  {trick.note}
                </p>
              </div>
              <CopyButton
                text={trick.command}
                variant="icon"
                ariaLabel={`Copy terminal trick ${index + 1}: ${trick.command}`}
                testId={`copy-terminal-${trick.id}`}
                className="!border-emerald-400/25 !bg-black/40 !text-emerald-200 hover:!bg-emerald-400/15"
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
