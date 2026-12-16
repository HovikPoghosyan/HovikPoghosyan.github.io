import styles from './SkillsSection.module.css';

export default function SkillsSection({ groups }) {
  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-title">
      <h2 id="skills-title">My toolkit</h2>
      <dl className={styles.groups}>
        {groups.map(group => <div key={group.title}><dt>{group.title}</dt><dd>{group.items.join(' · ')}</dd></div>)}
      </dl>
    </section>
  );
}
