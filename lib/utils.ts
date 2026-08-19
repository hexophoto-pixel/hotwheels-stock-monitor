export function localTimestamp(date = new Date()) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}
export function displayDate(value: string) {
  if (!value) return '-';
  const [d, t] = value.split(' ');
  const [y,m,day] = d.split('-');
  return `${day}/${m}/${y} ${t || ''}`.trim();
}
export function stockStatus(stock: number) {
  if (stock <= 0) return { label: 'HABIS', tone: 'danger' as const };
  if (stock <= 5) return { label: 'STOCK RENDAH', tone: 'warning' as const };
  if (stock <= 20) return { label: 'TERSEDIA', tone: 'success' as const };
  return { label: 'STOCK BANYAK', tone: 'info' as const };
}
export function slugify(input: string) {
  return input.toLowerCase().trim().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 40);
}
