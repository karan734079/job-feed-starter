import type { Job } from '../types'
import EmptyState from './EmptyState'
import JobCard from './JobCard'

interface JobListProps {
  jobs: Job[]
  onReset: () => void
}

export default function JobList({ jobs, onReset }: JobListProps) {
  if (jobs.length === 0) {
    return <EmptyState onReset={onReset} />
  }
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </ul>
  )
}
