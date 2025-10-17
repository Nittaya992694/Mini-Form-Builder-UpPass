export function generateId(prefix = 'id'): string {
  const ts = Date.now().toString(36);
  const rand = Math.floor(Math.random() * 0xffff)
    .toString(16)
    .padStart(4, '0');
  return `${prefix}-${ts}-${rand}`;
}
