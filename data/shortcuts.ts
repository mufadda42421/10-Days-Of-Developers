export interface Shortcut {
  id: string;
  title: string;
  /** Keys for Windows and Linux. Each item is one key cap. */
  keys: string[];
  /** Keys for macOS, when they differ. */
  mac?: string[];
}

export interface ShortcutGroup {
  id: string;
  label: string;
  note: string;
  shortcuts: Shortcut[];
}

export const SHORTCUT_GROUPS: ShortcutGroup[] = [
  {
    id: 'editor',
    label: 'Editor (VS Code)',
    note: 'The ten keys that cover most of a day in VS Code.',
    shortcuts: [
      { id: 'command-palette', title: 'Command palette', keys: ['Ctrl', 'Shift', 'P'], mac: ['⌘', 'Shift', 'P'] },
      { id: 'quick-open', title: 'Quick open a file', keys: ['Ctrl', 'P'], mac: ['⌘', 'P'] },
      { id: 'find-in-files', title: 'Find in all files', keys: ['Ctrl', 'Shift', 'F'], mac: ['⌘', 'Shift', 'F'] },
      { id: 'toggle-terminal', title: 'Toggle the integrated terminal', keys: ['Ctrl', '`'], mac: ['⌃', '`'] },
      { id: 'rename-symbol', title: 'Rename a symbol everywhere', keys: ['F2'] },
      { id: 'multi-cursor', title: 'Add a cursor with the mouse', keys: ['Alt', 'Click'], mac: ['⌥', 'Click'] },
      { id: 'move-line', title: 'Move the current line up or down', keys: ['Alt', '↑ / ↓'], mac: ['⌥', '↑ / ↓'] },
      { id: 'duplicate-line', title: 'Duplicate the current line', keys: ['Shift', 'Alt', '↓'], mac: ['Shift', '⌥', '↓'] },
      { id: 'toggle-comment', title: 'Comment or uncomment the line', keys: ['Ctrl', '/'], mac: ['⌘', '/'] },
      { id: 'format-file', title: 'Format the whole file', keys: ['Shift', 'Alt', 'F'], mac: ['Shift', '⌥', 'F'] },
    ],
  },
  {
    id: 'terminal',
    label: 'Terminal',
    note: 'Readline keys that work in bash, zsh and most terminal apps.',
    shortcuts: [
      { id: 'reverse-search', title: 'Search your command history', keys: ['Ctrl', 'R'] },
      { id: 'clear-screen', title: 'Clear the screen', keys: ['Ctrl', 'L'] },
      { id: 'line-start', title: 'Jump to the start of the line', keys: ['Ctrl', 'A'] },
      { id: 'line-end', title: 'Jump to the end of the line', keys: ['Ctrl', 'E'] },
      { id: 'cut-to-start', title: 'Delete from the cursor to the start', keys: ['Ctrl', 'U'] },
      { id: 'cut-to-end', title: 'Delete from the cursor to the end', keys: ['Ctrl', 'K'] },
      { id: 'stop-command', title: 'Stop the running command', keys: ['Ctrl', 'C'] },
      { id: 'autocomplete', title: 'Autocomplete a path or command', keys: ['Tab'] },
      { id: 'history-back', title: 'Go back in history', keys: ['↑'] },
      { id: 'new-tab', title: 'Open a new terminal tab (most terminals)', keys: ['Ctrl', 'Shift', 'T'] },
    ],
  },
  {
    id: 'browser',
    label: 'Browser',
    note: 'Chrome, Edge and Firefox on Windows and Linux, with macOS keys where they differ.',
    shortcuts: [
      { id: 'open-devtools', title: 'Open DevTools', keys: ['F12'], mac: ['⌘', '⌥', 'I'] },
      { id: 'address-bar', title: 'Focus the address bar', keys: ['Ctrl', 'L'], mac: ['⌘', 'L'] },
      { id: 'hard-refresh', title: 'Hard refresh and ignore the cache', keys: ['Ctrl', 'Shift', 'R'], mac: ['⌘', 'Shift', 'R'] },
      { id: 'open-console', title: 'Open the console directly', keys: ['Ctrl', 'Shift', 'J'], mac: ['⌘', '⌥', 'J'] },
      { id: 'inspect-element', title: 'Inspect an element on the page', keys: ['Ctrl', 'Shift', 'C'], mac: ['⌘', 'Shift', 'C'] },
      { id: 'close-tab', title: 'Close the current tab', keys: ['Ctrl', 'W'], mac: ['⌘', 'W'] },
      { id: 'reopen-tab', title: 'Reopen the last closed tab', keys: ['Ctrl', 'Shift', 'T'], mac: ['⌘', 'Shift', 'T'] },
      { id: 'new-tab', title: 'Open a new tab', keys: ['Ctrl', 'T'], mac: ['⌘', 'T'] },
      { id: 'next-tab', title: 'Switch to the next tab', keys: ['Ctrl', 'Tab'], mac: ['⌃', 'Tab'] },
      { id: 'search-tabs', title: 'Search all open tabs (Chrome, Edge)', keys: ['Ctrl', 'Shift', 'A'], mac: ['⌘', 'Shift', 'A'] },
    ],
  },
];
