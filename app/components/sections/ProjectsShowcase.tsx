'use client';

import { useState } from 'react';
import { Project } from '@/app/lib/types';
import ProjectCard from '@/app/components/features/ProjectCard';
import StoreLinksCard from '@/app/components/features/StoreLinksCard';
import SectionHeader from '@/app/components/ui/SectionHeader';
import styles from './ProjectsShowcase.module.css';

interface ProjectsShowcaseProps {
  projects: Project[];
}

interface ProjectGroupProps {
  title: string;
  projects: Project[];
}

function ProjectGroup({ title, projects }: ProjectGroupProps) {
  if (projects.length === 0) return null;

  return (
    <div className={styles.group}>
      <h3 className={styles.groupTitle}>{title}</h3>
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

export default function ProjectsShowcase({ projects }: ProjectsShowcaseProps) {
  const [query, setQuery] = useState('');
  const [platform, setPlatform] = useState('All');
  const filtered = projects.filter(p => {
    const matches = [p.name, p.tagline, ...p.features].join(' ').toLowerCase().includes(query.trim().toLowerCase());
    return matches && (platform === 'All' || (platform === 'macOS' ? p.category === 'macos'
      : platform === 'Android' ? p.playStoreId : p.appStoreId && p.category !== 'macos'));
  });
  const mobileProjects = filtered.filter((p) => p.category !== 'macos');
  const macosProjects = filtered.filter((p) => p.category === 'macos');

  return (
    <section id="projects" className={styles.showcase}>
      <div className={styles.container}>
        <SectionHeader
          eyebrow="App library"
          title="Find your next app"
        />
        <div className={styles.toolbar}>
          <input type="search" placeholder="Search by app or feature" aria-label="Search apps" value={query} onChange={e => setQuery(e.target.value)} />
          <div>
            {['All', 'iOS', 'Android', 'macOS'].map(label => (
              <button key={label} aria-pressed={platform === label} onClick={() => setPlatform(label)}>{label}</button>
            ))}
          </div>
        </div>
        <p className={styles.results} role="status">
          {filtered.length} {filtered.length === 1 ? 'result' : 'results'}
          {!filtered.length && <button onClick={() => { setQuery(''); setPlatform('All'); }}>Clear filters</button>}
        </p>
        <ProjectGroup title="Mobile apps" projects={mobileProjects} />
        <ProjectGroup title="macOS" projects={macosProjects} />

        <StoreLinksCard />
      </div>
    </section>
  );
}
