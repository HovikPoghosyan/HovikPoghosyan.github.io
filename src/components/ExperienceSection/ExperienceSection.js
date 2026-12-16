import styles from './ExperienceSection.module.css';

export default function ExperienceSection({ experience }) {
  return (
    <section id="experience" className={styles.section} aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <ol className={styles.timeline}>
        {experience.map(job => <li key={job.id}>
          <p className={styles.period}>{job.period}</p>
          <article><p className={styles.company}>{job.company}</p><h3>{job.role}</h3><p className={styles.project}>{job.project}</p><p className={styles.description}>{job.description}</p></article>
        </li>)}
      </ol>
    </section>
  );
}
