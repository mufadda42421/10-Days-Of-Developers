export interface Snippet {
  id: string;
  label: string;
  note: string;
  language: string;
  code: string;
}

export const SNIPPETS: Snippet[] = [
  {
    id: 'debounce',
    label: 'Debounce',
    note: 'Run a function only after the calls stop. Good for search inputs.',
    language: 'js',
    code: `function debounce(fn, wait = 300) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}`,
  },
  {
    id: 'throttle',
    label: 'Throttle',
    note: 'Run a function at most once every N milliseconds. Good for scroll and resize.',
    language: 'js',
    code: `function throttle(fn, limit = 200) {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last >= limit) {
      last = now;
      fn.apply(this, args);
    }
  };
}`,
  },
  {
    id: 'copy-to-clipboard',
    label: 'Copy to clipboard',
    note: 'Works on new browsers and falls back to a hidden textarea on old ones.',
    language: 'js',
    code: `async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const el = document.createElement('textarea');
    el.value = text;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand('copy');
    el.remove();
    return ok;
  }
}`,
  },
  {
    id: 'fetch-retry',
    label: 'Fetch with retry',
    note: 'Retries network errors and 5xx responses with a growing delay.',
    language: 'js',
    code: `async function fetchWithRetry(url, options = {}, retries = 3, delay = 500) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, options);
      if (!res.ok && res.status >= 500 && attempt <= retries) {
        throw new Error(\`Server error \${res.status}\`);
      }
      return res;
    } catch (err) {
      if (attempt > retries) throw err;
      await new Promise((r) => setTimeout(r, delay * attempt));
    }
  }
}`,
  },
  {
    id: 'deep-clone',
    label: 'Deep clone',
    note: 'structuredClone copies Dates, Maps and Sets. JSON is the fallback.',
    language: 'js',
    code: `function deepClone(value) {
  if (typeof structuredClone === 'function') {
    return structuredClone(value);
  }
  return JSON.parse(JSON.stringify(value));
}`,
  },
  {
    id: 'sleep',
    label: 'Sleep / delay',
    note: 'Pause an async function for a number of milliseconds.',
    language: 'js',
    code: `const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));`,
  },
  {
    id: 'unique-by',
    label: 'Unique array by key',
    note: 'Remove duplicate objects, keeping the first one with each key.',
    language: 'js',
    code: `function uniqueBy(items, key) {
  const seen = new Set();
  return items.filter((item) => {
    const id = typeof key === 'function' ? key(item) : item[key];
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

// uniqueBy(users, 'id')
// uniqueBy(users, (u) => u.email.toLowerCase())`,
  },
  {
    id: 'query-string',
    label: 'Query string from an object',
    note: 'Skips null and undefined values and encodes the rest.',
    language: 'js',
    code: `function toQuery(params) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null) {
      query.append(key, String(value));
    }
  }
  return query.toString();
}

// toQuery({ page: 2, q: 'dev gifts' }) -> "page=2&q=dev+gifts"`,
  },
  {
    id: 'safe-storage',
    label: 'Safe localStorage JSON',
    note: 'Never crashes when storage is blocked, full or holds bad data.',
    language: 'js',
    code: `const store = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage full or blocked
    }
  },
};`,
  },
  {
    id: 'format-bytes',
    label: 'Format bytes',
    note: 'Turn 1536 into "1.5 KB" for file sizes.',
    language: 'js',
    code: `function formatBytes(bytes, decimals = 1) {
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1
  );
  return \`\${(bytes / 1024 ** i).toFixed(i === 0 ? 0 : decimals)} \${units[i]}\`;
}`,
  },
];
