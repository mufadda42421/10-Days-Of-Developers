export interface RepoItem {
  id: string;
  repo: string;
  url: string;
  reason: string;
  stars?: string;
}

export const REPOS: RepoItem[] = [
  {
    id: 'freecodecamp',
    repo: 'freeCodeCamp/freeCodeCamp',
    url: 'https://github.com/freeCodeCamp/freeCodeCamp',
    reason: "Learn to code for free with thousands of hours of lessons and projects.",
    stars: '400k+',
  },
  {
    id: 'public-apis',
    repo: 'public-apis/public-apis',
    url: 'https://github.com/public-apis/public-apis',
    reason: 'A huge list of free APIs for side projects and practice.',
    stars: '330k+',
  },
  {
    id: 'developer-roadmap',
    repo: 'kamranahmedse/developer-roadmap',
    url: 'https://github.com/kamranahmedse/developer-roadmap',
    reason: 'Step-by-step roadmaps for frontend, backend, DevOps and more.',
    stars: '320k+',
  },
  {
    id: 'system-design-primer',
    repo: 'donnemartin/system-design-primer',
    url: 'https://github.com/donnemartin/system-design-primer',
    reason: 'Learn how to design large systems and prepare for interviews.',
    stars: '290k+',
  },
  {
    id: '30-seconds-of-code',
    repo: '30-seconds/30-seconds-of-code',
    url: 'https://github.com/30-seconds/30-seconds-of-code',
    reason: 'Short, copyable JavaScript snippets for everyday tasks.',
    stars: '125k+',
  },
  {
    id: 'javascript-algorithms',
    repo: 'trekhleb/javascript-algorithms',
    url: 'https://github.com/trekhleb/javascript-algorithms',
    reason: 'Algorithms and data structures explained with clear examples.',
    stars: '190k+',
  },
  {
    id: 'gitignore',
    repo: 'github/gitignore',
    url: 'https://github.com/github/gitignore',
    reason: 'Official .gitignore templates for almost every language and tool.',
    stars: '165k+',
  },
  {
    id: 'awesome',
    repo: 'sindresorhus/awesome',
    url: 'https://github.com/sindresorhus/awesome',
    reason: 'The master list of awesome lists on every programming topic.',
    stars: '350k+',
  },
  {
    id: 'json-server',
    repo: 'typicode/json-server',
    url: 'https://github.com/typicode/json-server',
    reason: 'Get a full fake REST API from a JSON file in seconds.',
    stars: '74k+',
  },
  {
    id: 'vscode',
    repo: 'microsoft/vscode',
    url: 'https://github.com/microsoft/vscode',
    reason: 'The open source editor millions use daily. A great place to learn TypeScript.',
    stars: '165k+',
  },
];
