import { formatDate } from '../lib/formatDate'
import type { Job } from '../types'

const chipClass =
  'rounded-full bg-slate-100 px-2.5 py-1 text-sm font-medium text-slate-700'

export default function JobCard({ job }: { job: Job }) {
  return (
    <li>
      <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">{job.title}</h2>
        <p className="text-base text-slate-600">{job.company}</p>

        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Job details">
          <li className={chipClass}>{job.city}</li>
          <li className={chipClass}>{job.experience}</li>
        </ul>

        <div className="mt-4 flex items-center justify-between gap-3 pt-1">
          <p className="text-sm text-slate-600">
            Posted{' '}
            <time dateTime={job.posted_on}>{formatDate(job.posted_on)}</time>
          </p>
          <a
            href={job.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-lg bg-indigo-700 px-4 text-base font-medium text-white hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
          >
            View job
            <span className="sr-only">
              : {job.title} at {job.company} (opens in a new tab)
            </span>
          </a>
        </div>
      </article>
    </li>
  )
}
