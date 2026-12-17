import { useState } from 'react';
import reactLogo from '../../assets/brands/react/react.svg';
import typescriptLogo from '../../assets/brands/typescript/typescript.svg';
import nodejsLogo from '../../assets/brands/nodejs/nodejs.svg';
import nextjsLogo from '../../assets/brands/nextjs/nextjs.svg';
import gitLogo from '../../assets/brands/git/git.svg';
import styles from './TechnologyOrbit.module.css';

// React Native uses the React atom mark; keep its name visible to distinguish it.
const logos = {
  React: reactLogo,
  TypeScript: typescriptLogo,
  'Node.js': nodejsLogo,
  'Next.js': nextjsLogo,
  'React Native': reactLogo,
  Git: gitLogo,
};

const ORBIT_DURATION_SECONDS = 24;
const SPIN_DURATION_SECONDS = 16;
// Rounded cross-sections fill the corners between the front and back faces.
const BODY_LAYERS = Array.from({ length: 11 }, (_, index) => index - 5);

function getOrbitStyles(index, count) {
  // Equal path-length fractions and one shared duration preserve spacing
  // throughout the orbit, including when every animation is paused.
  const progress = index / count;
  const angle = progress * Math.PI * 2;

  return {
    '--phase': `${-ORBIT_DURATION_SECONDS * progress}s`,
    '--spin-phase': `${-SPIN_DURATION_SECONDS * progress}s`,
    '--position': `${progress * 100}%`,
    '--fallback-x': `${50 + 43 * Math.cos(angle)}%`,
    '--fallback-y': `${50 + 36 * Math.sin(angle)}%`,
  };
}

export default function TechnologyOrbit({ technologies }) {
  const [paused, setPaused] = useState(false);

  return (
    <>
      <ul className={styles.orbit} aria-label="Core technologies" data-paused={paused} style={{ '--orbit-duration': `${ORBIT_DURATION_SECONDS}s`, '--spin-duration': `${SPIN_DURATION_SECONDS}s` }}>
        {technologies.map((technology, index) => (
          <li key={technology} className={styles.badge} style={getOrbitStyles(index, technologies.length)}>
            <div className={styles.tile}>
              {BODY_LAYERS.map(depth => (
                <div key={depth} className={styles.bodyLayer} style={{ '--layer-depth': `${depth}px` }} aria-hidden="true" />
              ))}
              <div className={`${styles.edge} ${styles.edgeLeft}`} aria-hidden="true" />
              <div className={`${styles.edge} ${styles.edgeRight}`} aria-hidden="true" />
              <div className={`${styles.edge} ${styles.edgeTop}`} aria-hidden="true" />
              <div className={`${styles.edge} ${styles.edgeBottom}`} aria-hidden="true" />
              <div className={`${styles.face} ${styles.front}`}>
                {logos[technology] && <img src={logos[technology]} alt="" width="40" height="40" draggable="false" />}
                <span>{technology}</span>
              </div>
              <div className={`${styles.face} ${styles.back}`} aria-hidden="true" data-label={technology}>
                {logos[technology] && <img src={logos[technology]} alt="" width="40" height="40" draggable="false" />}
              </div>
            </div>
          </li>
        ))}
      </ul>
      {/* <button className={styles.pauseButton} type="button" onClick={() => setPaused(value => !value)} aria-label="Pause technology orbit" aria-pressed={paused}>
        {paused ? 'Resume orbit' : 'Pause orbit'}
      </button> */}
    </>
  );
}
