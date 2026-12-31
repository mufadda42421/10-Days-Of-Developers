export interface AgentPrompt {
  id: string;
  title: string;
  prompt: string;
}

export const AGENT_PROMPTS: AgentPrompt[] = [
  {
    id: 'plan-first',
    title: 'Plan before code',
    prompt:
      'Before you change anything, read the relevant files and give me a short plan: the files you will touch, the approach, and the risks. Wait for my OK, then implement it.',
  },
  {
    id: 'fix-bug',
    title: 'Fix a bug from a report',
    prompt:
      'Here is the bug: [describe what happens and what you expected]. Reproduce it first. Find the root cause and explain it in two sentences. Then make the smallest fix and tell me how to verify it.',
  },
  {
    id: 'explain-code',
    title: 'Explain unfamiliar code',
    prompt:
      'Explain what [file or function] does, step by step, as if I am new to this codebase. Point out anything surprising, fragile or risky.',
  },
  {
    id: 'tests-first',
    title: 'Write failing tests first',
    prompt:
      'Write failing tests for [behavior]. Run them and show me that they fail. Then implement the code until they pass. Do not change the tests to make them pass.',
  },
  {
    id: 'review-diff',
    title: 'Review my changes like a strict reviewer',
    prompt:
      'Review my current git diff like a strict senior engineer. List bugs, edge cases and simpler alternatives. Order them by severity. Do not edit any files yet.',
  },
  {
    id: 'refactor',
    title: 'Refactor without changing behavior',
    prompt:
      'Refactor [file] for readability without changing its behavior. Keep the public API the same. Run the existing tests after each step and stop if anything breaks.',
  },
  {
    id: 'add-feature',
    title: 'Add a small feature in the existing style',
    prompt:
      'Add [feature] to [screen or endpoint]. Follow the patterns already used in this codebase. Keep the change small. At the end, list every file you changed and why.',
  },
  {
    id: 'error-messages',
    title: 'Rewrite unclear error messages',
    prompt:
      'Find error messages in [file] that a user or a new developer would not understand. Rewrite each one so it says what went wrong and what to do next. Show me a before and after.',
  },
  {
    id: 'cut-scope',
    title: 'Cut scope to the smallest useful version',
    prompt:
      'I want to build [idea]. Propose the smallest version that is still useful. List what you would leave out, and break the work into numbered steps I can ship one by one.',
  },
  {
    id: 'commit-message',
    title: 'Write a clean commit message',
    prompt:
      'Look at my staged changes and write a commit message. Use one short subject line in the imperative mood, then two or three bullets that explain why the change exists.',
  },
];
