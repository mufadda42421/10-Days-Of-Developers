export interface WorldRegion {
  id: string;
  /** Short label shown on the clock card. */
  label: string;
  /** Main city, for the tooltip. */
  city: string;
  /** IANA time zone name. Handles daylight saving time for that region. */
  timeZone: string;
}

/**
 * Regions shown in the world clock. Each gift unlocks at 12:00 AM in the
 * visitor's own time zone, so these cards show why two people see two
 * different local times (and sometimes two different dates) at once.
 */
export const WORLD_REGIONS: WorldRegion[] = [
  { id: 'india', label: 'India', city: 'New Delhi', timeZone: 'Asia/Kolkata' },
  { id: 'us-east', label: 'US East', city: 'New York', timeZone: 'America/New_York' },
  { id: 'us-west', label: 'US West', city: 'Los Angeles', timeZone: 'America/Los_Angeles' },
  { id: 'uk', label: 'UK', city: 'London', timeZone: 'Europe/London' },
  { id: 'europe', label: 'Europe', city: 'Berlin', timeZone: 'Europe/Berlin' },
  { id: 'japan', label: 'Japan', city: 'Tokyo', timeZone: 'Asia/Tokyo' },
  { id: 'australia', label: 'Australia', city: 'Sydney', timeZone: 'Australia/Sydney' },
  { id: 'brazil', label: 'Brazil', city: 'São Paulo', timeZone: 'America/Sao_Paulo' },
];
