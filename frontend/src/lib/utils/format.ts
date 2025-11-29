export function formatNumber(value: number) {
  const abs = Math.abs(value);

  if (abs < 1000) return value.toString();

  let formatted = (abs / 1000).toFixed(1);

  if (formatted.endsWith(".0")) {
    formatted = formatted.slice(0, -2);
  }

  formatted += "K";

  return value < 0 ? `-${formatted}` : formatted;
}

export function formatMetric(s: string) {
  return s
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function formatDate(date: Date) {
  const options: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "numeric",
    year: "numeric",
  };
  return date.toLocaleDateString("en-US", options);
}
