export interface AiTool {
  id: string;
  name: string;
  note: string;
  url: string;
  tag: string;
}

/** Hand-written list. Nothing on this site calls an AI service. */
export const AI_TOOLS: AiTool[] = [
  {
    id: 'copilot',
    name: 'GitHub Copilot',
    note: 'Inline code completions and chat inside your editor. Great for boilerplate and tests.',
    url: 'https://github.com/features/copilot',
    tag: 'Editor extension',
  },
  {
    id: 'cursor',
    name: 'Cursor',
    note: 'AI-first editor with codebase-wide chat and multi-file edits built in.',
    url: 'https://cursor.com',
    tag: 'Editor',
  },
  {
    id: 'claude-code',
    name: 'Claude Code',
    note: 'Terminal agent that reads your repo, edits files and runs commands.',
    url: 'https://www.anthropic.com/claude-code',
    tag: 'Terminal agent',
  },
  {
    id: 'codex',
    name: 'OpenAI Codex',
    note: 'Cloud and terminal agent from OpenAI for handing off coding tasks in parallel.',
    url: 'https://openai.com/codex/',
    tag: 'Agent',
  },
  {
    id: 'windsurf',
    name: 'Windsurf',
    note: 'Agentic editor whose Cascade flow keeps track of project context while it works.',
    url: 'https://windsurf.com',
    tag: 'Editor',
  },
  {
    id: 'cline',
    name: 'Cline',
    note: 'Open source VS Code agent that plans, edits files and runs commands with your approval.',
    url: 'https://cline.bot',
    tag: 'Open source',
  },
  {
    id: 'aider',
    name: 'Aider',
    note: 'Open source pair programmer in the terminal that makes clean git commits.',
    url: 'https://aider.chat',
    tag: 'Open source',
  },
  {
    id: 'gemini-cli',
    name: 'Gemini CLI',
    note: 'Open source terminal agent from Google with a generous free tier.',
    url: 'https://github.com/google-gemini/gemini-cli',
    tag: 'Terminal agent',
  },
  {
    id: 'continue',
    name: 'Continue',
    note: 'Open source extension that plugs any model, including local ones, into VS Code and JetBrains.',
    url: 'https://www.continue.dev',
    tag: 'Open source',
  },
  {
    id: 'tabnine',
    name: 'Tabnine',
    note: 'Privacy-first completions that can run fully inside your own network.',
    url: 'https://www.tabnine.com',
    tag: 'Privacy focused',
  },
];
