const formatter = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC', // ISO dates are parsed as UTC; avoids off-by-one in other timezones
})

/** "2026-11-22" -> "22 Nov 2026". Falls back to the raw string if unparseable. */
export function formatDate(iso: string): string {
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? iso : formatter.format(date)
}
