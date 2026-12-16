import ProjectCard from './ProjectCard';
import styles from './FeaturedWork.module.css';

export default function FeaturedWork({ projects }) {
  return (
    <section id="work" className={styles.section} aria-labelledby="work-title">
      <div className={styles.heading}><h2 id="work-title">Featured work</h2><span aria-hidden="true" /></div>
      <div className={styles.grid}>
        {projects.map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  );
}
