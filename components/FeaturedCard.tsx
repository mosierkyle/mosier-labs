import { Project } from '@/types/project'
import styles from './FeaturedCard.module.css'

interface Props {
  project: Project
}

const TYPE_LABELS: Record<string, string> = {
  'web-app': 'Web App',
  'script': 'Script',
  'tool': 'Tool',
  'ios-app': 'iOS App',
  'cli': 'CLI',
}

const STATUS_COLORS: Record<string, string> = {
  active: '#22C55E',
  beta: '#F59E0B',
  wip: '#EAB308',
  archived: '#71717A',
  deprecated: '#EF4444',
}

export default function FeaturedCard({ project }: Props) {
  const cta = project.url
    ? { href: project.url, label: 'Open App' }
    : project.repo
    ? { href: project.repo, label: 'View Repo' }
    : null

  return (
    <div
      className={styles.card}
      style={{ '--accent': project.accentColor ?? '#F4845F' } as React.CSSProperties}
    >
      <div className={styles.icon}>
        <span className={styles.initial}>{project.name[0]}</span>
      </div>

      <h3 className={styles.name}>{project.name}</h3>
      <p className={styles.tagline}>{project.tagline}</p>

      <div className={styles.meta}>
        <span
          className={styles.statusDot}
          style={{ background: STATUS_COLORS[project.status] }}
        />
        <span className={styles.type}>{TYPE_LABELS[project.type]}</span>
      </div>

      <div className={styles.spacer} />

      {cta && (
        <a
          href={cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cta}
        >
          {cta.label}
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17L17 7M17 7H7M17 7v10" />
          </svg>
        </a>
      )}
    </div>
  )
}
