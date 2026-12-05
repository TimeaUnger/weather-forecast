const weekdayFormatter = new Intl.DateTimeFormat("hu-HU", {
  weekday: "long",
  timeZone: "UTC",
});

export function formatWeekday(date: string): string {
  const weekday = weekdayFormatter.format(new Date(date));

  return weekday.charAt(0).toUpperCase() + weekday.slice(1);
}
