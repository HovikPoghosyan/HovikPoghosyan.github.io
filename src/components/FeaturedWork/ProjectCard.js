import styles from './FeaturedWork.module.css';

export default function ProjectCard({ project }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageArea}>
        {project.image ? (
          <img src={project.image.src} alt={project.image.alt} loading="lazy" width="560" height="350" />
        ) : (
          <div className={styles.imagePlaceholder}>
            <span aria-hidden="true">&lt;/&gt;</span>
            <small>Project image coming soon</small>
          </div>
        )}
      </div>
      <div className={styles.cardBody}>
        <p className={styles.category}>{project.category}</p>
        <h3>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>
        <ul className={styles.tags} aria-label={`${project.title} technologies`}>
          {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
        </ul>
        {project.url && <a className={styles.projectLink} href={project.url} target="_blank" rel="noopener noreferrer">Visit website <span aria-hidden="true">↗</span><span className={styles.srOnly}> — {project.title} (opens in a new tab)</span></a>}
      </div>
    </article>
  );
}
