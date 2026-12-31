import { getDayMeta } from '@/data/days';
import { WallpapersGift } from '@/components/gifts/WallpapersGift';
import { TipsGift } from '@/components/gifts/TipsGift';
import { AiToolsGift } from '@/components/gifts/AiToolsGift';
import { SnippetsGift } from '@/components/gifts/SnippetsGift';
import { ReposGift } from '@/components/gifts/ReposGift';
import { TerminalGift } from '@/components/gifts/TerminalGift';
import { DevtoolsGift } from '@/components/gifts/DevtoolsGift';
import { PromptsGift } from '@/components/gifts/PromptsGift';
import { MetaGift } from '@/components/gifts/MetaGift';
import { ShortcutsGift } from '@/components/gifts/ShortcutsGift';

export function GiftContent({ day }: { day: number }) {
  const { kind } = getDayMeta(day);

  switch (kind) {
    case 'wallpapers':
      return <WallpapersGift />;
    case 'tips':
      return <TipsGift />;
    case 'ai-tools':
      return <AiToolsGift />;
    case 'snippets':
      return <SnippetsGift />;
    case 'repos':
      return <ReposGift />;
    case 'terminal':
      return <TerminalGift />;
    case 'devtools':
      return <DevtoolsGift />;
    case 'prompts':
      return <PromptsGift />;
    case 'meta':
      return <MetaGift />;
    case 'shortcuts':
      return <ShortcutsGift />;
    default:
      return null;
  }
}
