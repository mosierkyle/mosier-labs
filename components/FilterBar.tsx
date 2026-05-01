'use client'

import styles from './FilterBar.module.css'

interface Props {
  tags: string[]
  activeFilters: string[]
  onToggle: (tag: string) => void
}

export default function FilterBar({ tags, activeFilters, onToggle }: Props) {
  return (
    <div className={styles.bar}>
      {tags.map(tag => (
        <button
          key={tag}
          onClick={() => onToggle(tag)}
          className={`${styles.pill} ${activeFilters.includes(tag) ? styles.active : ''}`}
        >
          {tag}
        </button>
      ))}
    </div>
  )
}
