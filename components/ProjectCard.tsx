import { Project } from '@/types/project'
import styles from './ProjectCard.module.css'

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

export default function ProjectCard({ project }: Props) {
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
      <div className={styles.header}>
        <div className={styles.icon}>
          <span className={styles.initial}>{project.name[0]}</span>
        </div>
        <span className={styles.name}>{project.name}</span>
        {cta && (
          <a
            href={cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cta}
          >
            {cta.label}
          </a>
        )}
      </div>

      <p className={styles.tagline}>{project.tagline}</p>

      <div className={styles.footer}>
        <div className={styles.tech}>
          {project.tech.slice(0, 3).map(t => (
            <span key={t} className={styles.pill}>{t}</span>
          ))}
        </div>
        <div className={styles.meta}>
          <span
            className={styles.statusDot}
            style={{ background: STATUS_COLORS[project.status] }}
          />
          <span className={styles.type}>{TYPE_LABELS[project.type]}</span>
        </div>
      </div>
    </div>
  )
}
