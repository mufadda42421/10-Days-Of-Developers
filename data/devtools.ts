export interface DevtoolsTrick {
  id: string;
  title: string;
  steps: string[];
  /** Optional console command that can be copied. */
  command?: string;
}

export const DEVTOOLS_TRICKS: DevtoolsTrick[] = [
  {
    id: 'edit-live',
    title: 'Edit any page live',
    steps: [
      'Open DevTools and select the Elements panel.',
      'Double-click any text or attribute and type a new value.',
      'Refresh the page to undo the change.',
    ],
  },
  {
    id: 'dollar-zero',
    title: 'Grab the element you selected',
    steps: [
      'Click an element with the element picker in the Elements panel.',
      'Switch to the Console and type the command below.',
      'It returns the element you just selected.',
    ],
    command: '$0',
  },
  {
    id: 'copy-json',
    title: 'Copy a logged object as formatted JSON',
    steps: [
      'Log the object in the Console, then paste the command below.',
      'Replace data with your variable name.',
      'The JSON is now on your clipboard, ready to paste.',
    ],
    command: 'copy(JSON.stringify(data, null, 2))',
  },
  {
    id: 'query-all',
    title: 'Find every element that matches a selector',
    steps: [
      'Open the Console.',
      'Run the command below with any CSS selector.',
      'It returns a real array, so map, filter and forEach all work.',
    ],
    command: "$$('.card')",
  },
  {
    id: 'monitor-events',
    title: 'Log every event on an element',
    steps: [
      'Select an element, then run the command in the Console.',
      'Click or hover the element and watch the events stream in.',
      'Turn it off with: unmonitorEvents($0)',
    ],
    command: "monitorEvents($0, 'click')",
  },
  {
    id: 'debug-function',
    title: 'Pause when a function runs',
    steps: [
      'Run the command below in the Console with your function name.',
      'Call the function, and the debugger pauses inside it.',
      'Step through the code with the debugger controls.',
    ],
    command: 'debug(myFunction)',
  },
  {
    id: 'inspect-element',
    title: 'Jump to any element from the Console',
    steps: [
      'Open the Console and run the command with any selector.',
      'DevTools opens the Elements panel on that exact node.',
    ],
    command: "inspect(document.querySelector('header'))",
  },
  {
    id: 'time-code',
    title: 'Time a block of code',
    steps: [
      'Wrap the code in time() and timeEnd() with the same label.',
      'Run it and read the duration in the Console.',
    ],
    command: "console.time('run')\n// your code here\nconsole.timeEnd('run')",
  },
  {
    id: 'slow-network',
    title: 'Simulate a slow connection',
    steps: [
      'Open the Network panel.',
      'Open the Throttling dropdown and pick Slow 4G.',
      'Reload the page and see how it feels on a bad connection.',
    ],
  },
  {
    id: 'search-sources',
    title: 'Search across every source file',
    steps: [
      'Open the Sources panel.',
      'Press Ctrl + Shift + F (Cmd + Option + F on Mac).',
      'Type a word to search all loaded scripts and styles.',
    ],
  },
];
