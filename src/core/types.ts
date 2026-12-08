export interface Activity {
  run_id: number;
  name: string;
  distance: number; // meters
  moving_time: string; // "H:MM:SS"
  type: 'Run' | string;
  subtype?: string;
  start_date: string;
  start_date_local: string;
  location_country: string | null;
  summary_polyline: string | null;
  average_heartrate: number | null;
  average_speed: number; // m/s
  elevation_gain: number | null;
  source: string;
  streak: number;
}

export type SportFilter = 'all' | 'Run' | 'Ride' | 'Hike' | 'Walk';

// i18n key per sport, used when an activity has no name of its own
const SPORT_LABEL_KEYS: Record<string, string> = {
  Run: 'run',
  Ride: 'ride',
  Hike: 'hike',
  Walk: 'walk',
  Training: 'training',
  Workout: 'workout',
  WeightTraining: 'weightTraining',
};

/** Translation key for a sport type, for name fallbacks and labels. */
export function sportLabelKey(type: string | null | undefined): string {
  return SPORT_LABEL_KEYS[type ?? ''] ?? 'run';
}

/** Heatmap/stat display buckets; anything else collapses to Training. */
export type DisplaySport = 'Run' | 'Ride' | 'Hike' | 'Training';

// Sport types arrive from many backends with inconsistent casing and
// vocabulary: Strava uses 'Run'/'Ride'/'Walk', COROS FIT files use
// 'cycling'/'hiking'/'training', and the Python normalizer lowercases
// 'Ride' to 'cycling'. Components compare against canonical names, so
// every activity is canonicalized once at load time.
const SPORT_ALIASES: Record<string, string> = {
  running: 'Run',
  run: 'Run',
  virtualrun: 'Run',
  trailrun: 'Run',
  treadmill: 'Run',
  cycling: 'Ride',
  ride: 'Ride',
  biking: 'Ride',
  ebikeride: 'Ride',
  virtualride: 'Ride',
  hiking: 'Hike',
  hike: 'Hike',
  walking: 'Walk',
  walk: 'Walk',
  training: 'Training',
  workout: 'Training',
  strength_training: 'WeightTraining',
  weighttraining: 'WeightTraining',
  weights: 'WeightTraining',
};

/** Map any backend sport vocabulary onto the canonical display names. */
export function normalizeSportType(type: string | null | undefined): string {
  if (!type) return 'Training';
  const key = type.trim();
  return SPORT_ALIASES[key.toLowerCase()] ?? SPORT_ALIASES[key] ?? key;
}
