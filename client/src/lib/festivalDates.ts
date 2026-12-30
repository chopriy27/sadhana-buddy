import { getZone, type Zone } from './calendarZone';
import { getEventDateForTimezone } from './gaurabdaCalendar';

interface DatedFestival {
  name: string;
  date: string;
  zoneDates?: Partial<Record<Zone, string>>;
}

/** A location picked by hand wins over the device's timezone. */
export const getUserTimezone = () =>
  localStorage.getItem('chosenTimezone') ?? Intl.DateTimeFormat().resolvedOptions().timeZone;

/** The festival's date where the user is, or null if it is not observed there. */
export function getFestivalDate(festival: DatedFestival, timezone: string): string | null {
  if (festival.zoneDates) return festival.zoneDates[getZone(timezone)] ?? null;

  // The 2026 table is keyed by name only, so ignore matches that belong to another occurrence
  const local = getEventDateForTimezone(festival.name, timezone);
  const isSameOccurrence = local && Math.abs(Date.parse(local) - Date.parse(festival.date)) <= 3 * 86_400_000;
  return isSameOccurrence ? local : festival.date;
}
