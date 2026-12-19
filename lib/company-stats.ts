import { cities } from '@/lib/cities'
import { getProjectsCompleted } from '@/lib/projects-completed'

export type CompanyStat = {
  value: string
  label: string
}

export function getCompanyStats(): CompanyStat[] {
  return [
    { value: `${getProjectsCompleted()}+`, label: 'Projects Completed' },
    { value: 'Local', label: 'Cedar Falls Crew' },
    { value: String(cities.length), label: 'Cities Served' },
    { value: '24-Hr', label: 'Typical Response' },
    { value: '5-Star', label: 'Google Rated' },
    { value: 'Licensed', label: '& Insured' },
    { value: 'Free', label: 'On-Site Estimates' },
    { value: 'Based in', label: 'Cedar Falls, Iowa' },
  ]
}
