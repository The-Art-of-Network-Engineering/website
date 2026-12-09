const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// A bare "YYYY-MM-DD" (every blog post's publishedAt) already IS the calendar date to
// show -- it isn't an instant to convert into ET. Routing it through `new Date(iso)`
// parses it as UTC midnight, and displaying that in America/New_York rolls it back to
// the evening before (a Dec 9 post showed as Dec 8). Render date-only strings directly;
// a full ISO timestamp (episodes' publishedAt) still converts to ET as before.
export const formatDate = (iso: string): string => {
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    const [y, m, d] = iso.split('-').map(Number);
    return `${MONTHS[m - 1]} ${d}, ${y}`;
  }
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'America/New_York',
  });
};

export const formatDuration = (seconds: number): string => {
  if (!seconds || seconds <= 0) return '';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
};
