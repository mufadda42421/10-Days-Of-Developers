export interface Tip {
  id: string;
  text: string;
  note: string;
}

export const TIPS: Tip[] = [
  {
    id: 'names',
    text: 'Name things for what they mean, not what they are.',
    note: 'getUserById tells the next reader more than getData.',
  },
  {
    id: 'small-commits',
    text: 'Commit small and often.',
    note: 'A small commit is easy to review, easy to revert and easy to explain.',
  },
  {
    id: 'read-errors',
    text: 'Read the error message twice before you touch the code.',
    note: 'It usually names the file, the line and the reason.',
  },
  {
    id: 'git-diff',
    text: 'Run git diff before every commit.',
    note: 'You will catch debug logs and stray edits before they land.',
  },
  {
    id: 'order',
    text: 'Make it work, make it right, then make it fast. In that order.',
    note: 'Clean code that does the wrong thing helps no one.',
  },
  {
    id: 'failing-test',
    text: 'Write the failing test first.',
    note: 'A red test proves the bug is real and the fix is correct.',
  },
  {
    id: 'boring',
    text: 'Prefer boring technology.',
    note: 'Choose the tool you can debug at 2 a.m. on a bad day.',
  },
  {
    id: 'delete',
    text: 'Delete code without fear.',
    note: 'Git keeps the history. Dead code costs more than missing code.',
  },
  {
    id: 'short-functions',
    text: 'Keep functions short enough to read on one screen.',
    note: 'If you need to scroll to understand it, split it.',
  },
  {
    id: 'automate',
    text: 'When you do something by hand a third time, automate it.',
    note: 'A small script pays for itself within a week.',
  },
];
