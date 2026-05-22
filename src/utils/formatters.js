export const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit'
});

export function formatUnixTime(unixSeconds) {
  if (!unixSeconds) return 'Unknown date';
  return dateFormatter.format(new Date(unixSeconds * 1000));
}
