import type { Job } from '../types'

/**
 * Narrow the feed by city and role search. Both filters apply together.
 * `city === ''` means all cities; the query is trimmed and case-insensitive.
 * Uses Array.filter, so the Python feed order is preserved.
 */
export function filterJobs(jobs: Job[], city: string, query: string): Job[] {
  const q = query.trim().toLowerCase()
  return jobs.filter(
    (job) =>
      (city === '' || job.city === city) &&
      (q === '' || job.title.toLowerCase().includes(q)),
  )
}
