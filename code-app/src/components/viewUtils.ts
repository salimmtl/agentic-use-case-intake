import { CreditBand } from '../domain';

export type FilterValue = number | 'all';

export function formatDate(value: string | null): string {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime())
    ? date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
    : '—';
}

export function formatNumber(value: number | null): string {
  return typeof value === 'number' ? value.toLocaleString() : '—';
}

function moneyFormat(currency: string | null | undefined, options: Intl.NumberFormatOptions) {
  if (currency) {
    try {
      return new Intl.NumberFormat(undefined, {
        ...options,
        style: 'currency',
        currency,
        currencyDisplay: 'code',
      });
    } catch {
      // Unknown currency code: fall back to a plain number.
    }
  }
  return new Intl.NumberFormat(undefined, options);
}

/** Compact money, e.g. "CAD 72K" or "1.2M" when the currency is unknown. */
export function formatMoney(value: number | null, currency?: string | null): string {
  return typeof value === 'number'
    ? moneyFormat(currency, { notation: 'compact', maximumFractionDigits: 1 }).format(value)
    : '—';
}

/** Full-precision money for tooltips, e.g. "CAD 72,000". */
export function formatMoneyFull(value: number | null, currency?: string | null): string {
  return typeof value === 'number' ? moneyFormat(currency, { maximumFractionDigits: 0 }).format(value) : '—';
}

export function creditWidth(credit: number | null) {
  if (credit === CreditBand.Included) return '18%';
  if (credit === CreditBand.Low) return '42%';
  if (credit === CreditBand.Medium) return '68%';
  if (credit === CreditBand.High) return '100%';
  return '8%';
}
