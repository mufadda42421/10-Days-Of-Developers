import { getDayMeta, TOTAL_DAYS } from '@/data/days';
import { TIPS } from '@/data/tips';
import { AI_TOOLS } from '@/data/aiTools';
import { SNIPPETS } from '@/data/snippets';
import { REPOS } from '@/data/repos';
import { TERMINAL_TRICKS } from '@/data/terminal';
import { DEVTOOLS_TRICKS } from '@/data/devtools';
import { AGENT_PROMPTS } from '@/data/prompts';
import { META_PACKS } from '@/data/metaPacks';
import { SHORTCUT_GROUPS } from '@/data/shortcuts';
import { WALLPAPERS, WALLPAPER_FORMATS } from '@/data/wallpapers';
import { formatLongDate, unlockDate } from '@/lib/time';

function fence(code: string, language: string): string[] {
  return ['```' + language, code, '```'];
}

/** Plain-text version of a whole gift, for the "Copy whole gift" button. */
export function giftToText(day: number, year: number): string {
  const meta = getDayMeta(day);
  const lines: string[] = [];

  lines.push(`DEV GIFTS — Day ${day} of ${TOTAL_DAYS}: ${meta.title}`);
  lines.push(`Unlocks ${formatLongDate(unlockDate(day, year))} at 12:00 AM (local time)`);
  lines.push(meta.tagline);
  lines.push('');

  switch (meta.kind) {
    case 'wallpapers': {
      lines.push('Original SVG wallpapers, drawn with code. Available sizes:');
      WALLPAPER_FORMATS.forEach((format) => {
        lines.push(`- ${format.label}: ${format.width}×${format.height}`);
      });
      lines.push('');
      WALLPAPERS.forEach((wallpaper, index) => {
        lines.push(`${index + 1}. ${wallpaper.name} — ${wallpaper.mood}`);
      });
      lines.push('');
      lines.push('Download them as SVG from the Day 1 page.');
      break;
    }
    case 'tips': {
      TIPS.forEach((tip, index) => {
        lines.push(`${index + 1}. ${tip.text}`);
        lines.push(`   ${tip.note}`);
      });
      break;
    }
    case 'ai-tools': {
      lines.push('A hand-written list. Nothing on the site runs an AI model.');
      lines.push('');
      AI_TOOLS.forEach((tool, index) => {
        lines.push(`${index + 1}. ${tool.name} (${tool.tag}) — ${tool.note}`);
        lines.push(`   ${tool.url}`);
      });
      break;
    }
    case 'snippets': {
      SNIPPETS.forEach((snippet, index) => {
        lines.push(`${index + 1}. ${snippet.label} — ${snippet.note}`);
        lines.push(...fence(snippet.code, snippet.language));
        lines.push('');
      });
      break;
    }
    case 'repos': {
      REPOS.forEach((repo, index) => {
        lines.push(`${index + 1}. ${repo.repo} — ${repo.reason}`);
        lines.push(`   ${repo.url}`);
      });
      break;
    }
    case 'terminal': {
      TERMINAL_TRICKS.forEach((trick, index) => {
        lines.push(`${index + 1}. ${trick.title}`);
        lines.push(`   ${trick.command}`);
        lines.push(`   ${trick.note}`);
      });
      break;
    }
    case 'devtools': {
      DEVTOOLS_TRICKS.forEach((trick, index) => {
        lines.push(`${index + 1}. ${trick.title}`);
        trick.steps.forEach((step, stepIndex) => {
          lines.push(`   ${stepIndex + 1}) ${step}`);
        });
        if (trick.command) {
          lines.push(...fence(trick.command, 'js').map((line) => `   ${line}`));
        }
        lines.push('');
      });
      break;
    }
    case 'prompts': {
      AGENT_PROMPTS.forEach((prompt, index) => {
        lines.push(`${index + 1}. ${prompt.title}`);
        lines.push(`   ${prompt.prompt}`);
        lines.push('');
      });
      break;
    }
    case 'meta': {
      META_PACKS.forEach((pack, index) => {
        lines.push(`${index + 1}. ${pack.title} — ${pack.description}`);
        lines.push(`   ${pack.where}`);
        lines.push(...fence(pack.code, pack.language));
        lines.push('');
      });
      break;
    }
    case 'shortcuts': {
      SHORTCUT_GROUPS.forEach((group) => {
        lines.push(`[${group.label}] ${group.note}`);
        group.shortcuts.forEach((shortcut, index) => {
          const mac = shortcut.mac ? ` (macOS: ${shortcut.mac.join(' + ')})` : '';
          lines.push(`${index + 1}. ${shortcut.title}: ${shortcut.keys.join(' + ')}${mac}`);
        });
        lines.push('');
      });
      break;
    }
  }

  lines.push('');
  lines.push('From Dev Gifts — ten small gifts for developers, one a day from January 1.');
  return lines.join('\n');
}
