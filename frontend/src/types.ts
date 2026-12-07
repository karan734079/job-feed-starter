/** One post in data/feed.json, as produced by jobfeed.fresher_feed() in Python. */
export interface Job {
  id: string // e.g. "J001"; unique
  title: string
  company: string
  city: string // already canonical (e.g. "Bengaluru")
  experience: string // raw label from the post, e.g. "0-2 yrs", "Fresher"
  posted_on: string // ISO date, "YYYY-MM-DD"
  url: string
}
