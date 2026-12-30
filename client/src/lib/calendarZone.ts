export type Zone = 'NYC' | 'Chicago' | 'Denver' | 'LA' | 'Anchorage' | 'Delhi' | 'London' | 'Melbourne';

const EXACT: Record<string, Zone> = {
  'America/Chicago': 'Chicago',
  'America/Winnipeg': 'Chicago',
  'America/Regina': 'Chicago',
  'America/Mexico_City': 'Chicago',
  'America/Matamoros': 'Chicago',
  'America/Menominee': 'Chicago',
  'America/Indiana/Knox': 'Chicago',
  'America/Indiana/Tell_City': 'Chicago',
  'America/Denver': 'Denver',
  'America/Boise': 'Denver',
  'America/Phoenix': 'Denver',
  'America/Edmonton': 'Denver',
  'America/Los_Angeles': 'LA',
  'America/Vancouver': 'LA',
  'America/Tijuana': 'LA',
  'America/Anchorage': 'Anchorage',
  'America/Juneau': 'Anchorage',
  'America/Sitka': 'Anchorage',
  'America/Yakutat': 'Anchorage',
  'America/Nome': 'Anchorage',
  'America/Metlakatla': 'Anchorage',
  'Pacific/Honolulu': 'Anchorage',
  'Pacific/Auckland': 'Melbourne',
};

export function getZone(timezone: string): Zone {
  if (EXACT[timezone]) return EXACT[timezone];
  if (timezone.startsWith('America/North_Dakota/')) return 'Chicago';
  if (timezone.startsWith('Asia/')) return 'Delhi';
  if (timezone.startsWith('Australia/')) return 'Melbourne';
  if (/^(Europe|Africa|Atlantic)\/|^(UTC|GMT|Etc\/UTC)$/.test(timezone)) return 'London';
  return 'NYC';
}
