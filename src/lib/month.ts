const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

/** "2026-08" → "Aug 2026", "2023" → "2023". String-based, so server and client always agree. */
export const formatMonth = (date: string) => {
  const [year, month] = date.split('-');
  const name = month ? MONTHS[Number(month) - 1]?.slice(0, 3) : undefined;
  return name ? `${name} ${year}` : year;
};

/** "2026-08" → "August 2026", "2023" → "2023". */
export const formatMonthLong = (date: string) => {
  const [year, month] = date.split('-');
  const name = month ? MONTHS[Number(month) - 1] : undefined;
  return name ? `${name} ${year}` : year;
};
