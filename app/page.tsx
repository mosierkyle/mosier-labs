'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import FeaturedCard from '@/components/FeaturedCard'
import ProjectCard from '@/components/ProjectCard'
import FilterBar from '@/components/FilterBar'
import { projects } from '@/data/projects'
import { Project } from '@/types/project'
import styles from './page.module.css'

export default function Home() {
  const [activeFilters, setActiveFilters] = useState<string[]>([])

  const featuredProjects = projects.filter(p => p.featured)
  const allProjects = projects.filter(p => !p.featured)
  const allTags = [...new Set(projects.flatMap(p => p.tags))]

  function toggleFilter(tag: string) {
    setActiveFilters(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    )
  }

  function getFilteredProjects(): Project[] {
    if (activeFilters.length === 0) return allProjects
    return allProjects.filter(p => p.tags.some(tag => activeFilters.includes(tag)))
  }

  return (
    <div className={styles.wrapper}>
      <Navbar />
      <main className={styles.main}>

        <section className={styles.hero}>
          <div className={styles.heroGlow} />
          <h1 className={styles.heroTitle}>Mosier Labs</h1>
          <p className={styles.heroSubtitle}>
            A collection of projects built by Kyle Mosier
          </p>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Featured</h2>
            <p className={styles.sectionSubtitle}>Top picks</p>
          </div>
          <div className={styles.featuredGrid}>
            {featuredProjects.map(project => (
              <FeaturedCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>All Projects</h2>
          </div>
          <FilterBar tags={allTags} activeFilters={activeFilters} onToggle={toggleFilter} />
          <div className={styles.projectList}>
            {getFilteredProjects().map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

      </main>
    </div>
  )
}
