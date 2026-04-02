export function truncateAddress(addr: string, left = 6, right = 4): string {
  const t = addr.trim();
  if (t.length <= left + right + 3) return t;
  return `${t.slice(0, left)}…${t.slice(-right)}`;
}
