import styles from './CosmicScene.module.css';

// Decorative only: no network assets, canvas loop, or interaction handlers.
export default function CosmicScene() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.nebula} />
      <div className={styles.stars} />
      <div className={styles.planet} />
      <div className={styles.horizon} />
      <div className={styles.wave} />
      <span className={`${styles.rock} ${styles.rockOne}`} />
      <span className={`${styles.rock} ${styles.rockTwo}`} />
      <span className={`${styles.rock} ${styles.rockThree}`} />
    </div>
  );
}
