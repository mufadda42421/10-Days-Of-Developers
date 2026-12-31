export interface TerminalTrick {
  id: string;
  title: string;
  command: string;
  note: string;
  /** True when the command is text to practice, not a real one-click command. */
  isShortcut?: boolean;
}

export const TERMINAL_TRICKS: TerminalTrick[] = [
  {
    id: 'history-search',
    title: 'Search your command history',
    command: 'Ctrl + R',
    note: 'Start typing to search past commands. Press Ctrl + R again for older matches.',
    isShortcut: true,
  },
  {
    id: 'bang-bang',
    title: 'Rerun the last command',
    command: '!!',
    note: 'Forgot sudo? Type "sudo !!" to rerun the last command with sudo.',
  },
  {
    id: 'last-arg',
    title: 'Reuse the last argument',
    command: '!$',
    note: 'mkdir app && cd !$ creates a folder and steps into it.',
    isShortcut: true,
  },
  {
    id: 'cd-dash',
    title: 'Jump back to the previous folder',
    command: 'cd -',
    note: 'Flips between two folders without typing long paths.',
  },
  {
    id: 'grep-project',
    title: 'Find text in a project',
    command: 'grep -rn "TODO" . --include="*.ts"',
    note: 'Prints file names and line numbers. Change the pattern and file type as needed.',
  },
  {
    id: 'free-port',
    title: 'Free a busy port (macOS / Linux)',
    command: 'lsof -ti :3000 | xargs kill -9',
    note: 'Kills whatever process is holding port 3000. Change the port number to match.',
  },
  {
    id: 'tee',
    title: 'See output and save it at once',
    command: 'npm run build 2>&1 | tee build.log',
    note: 'The log shows on screen and lands in build.log.',
  },
  {
    id: 'line-edit',
    title: 'Edit the start of a long command',
    command: 'Ctrl + A',
    note: 'Jump to the start. Ctrl + K cuts to the end, Ctrl + U cuts to the start, Ctrl + E jumps to the end.',
    isShortcut: true,
  },
  {
    id: 'tar-pack',
    title: 'Pack a folder into an archive',
    command: 'tar -czf backup.tar.gz ./my-folder',
    note: 'Unpack it later with: tar -xzf backup.tar.gz',
  },
  {
    id: 'mkdir-p',
    title: 'Create a deep folder path in one go',
    command: 'mkdir -p src/components/ui',
    note: 'Creates every missing folder on the way, and never complains if it exists.',
  },
];
