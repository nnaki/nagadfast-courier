export function formatNumber(num: number): string {
  if (num >= 10000000) {
    return (num / 10000000).toFixed(1).replace(/\.0$/, '') + 'Cr+';
  }
  if (num >= 100000) {
    return (num / 1000).toFixed(0) + 'K+';
  }
  if (num >= 1000) {
    return num.toLocaleString('en-IN');
  }
  return num.toString();
}

export function formatBDT(amount: number): string {
  return '৳' + amount.toLocaleString('en-IN');
}

export function formatSalary(min: number, max: number): string {
  const format = (n: number) => {
    if (n >= 100000) return (n / 1000) + 'K';
    return n.toString();
  };
  return `৳${format(min)} - ৳${format(max)}/mo`;
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}