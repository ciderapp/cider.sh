// release days Rise cannot give, read from the app's repository; null hides a date Rise has wrong
export const knownReleaseDates: Record<string, string | null> = {
  // the commits that published these two
  '4.0.32': '2026-10-21',
  '4.0.31': '2026-10-19',
  // merge dates
  '4.0.0': '2026-06-13',
  '3.1.0': '2025-08-22',
  '3.0.0': '2025-05-09',
  // from the app's CHANGELOG.md, 2.3.1 from its tag
  '2.6.1': '2025-01-31',
  '2.6.0': '2024-12-19',
  '2.5.0': '2024-08-21',
  '2.4.1': '2024-05-30',
  '2.4.0': '2024-05-06',
  '2.3.2': '2024-03-15',
  '2.3.1': '2024-02-10',
}
