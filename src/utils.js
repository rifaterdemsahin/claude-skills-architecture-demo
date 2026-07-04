export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function formatTokens(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(2) + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'K';
  return String(n);
}

export function formatPercent(n) {
  return (n * 100).toFixed(1) + '%';
}

export function formatMs(ms) {
  return ms.toFixed(1) + 'ms';
}

export function bar(value, max, width = 20) {
  const filled = Math.round((value / max) * width);
  return '█'.repeat(filled) + '░'.repeat(width - filled);
}

export function mean(arr) {
  if (arr.length === 0) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

export function stddev(arr) {
  if (arr.length < 2) return 0;
  const m = mean(arr);
  const sq = arr.reduce((a, b) => a + (b - m) ** 2, 0);
  return Math.sqrt(sq / (arr.length - 1));
}
