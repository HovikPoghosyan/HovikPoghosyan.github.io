import googleLogo from '../../assets/brands/google.svg';
import awsLogo from '../../assets/brands/aws.svg';
import linkedinLogo from '../../assets/brands/linkedin.svg';
import styles from './CertificationsSection.module.css';

const issuerLogos = {
  Google: googleLogo,
  'Amazon Web Services': awsLogo,
  LinkedIn: linkedinLogo,
  'LinkedIn Learning': linkedinLogo,
};

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

function CredentialDate({ value }) {
  if (!value) return 'Not specified';
  return <time dateTime={value}>{dateFormatter.format(new Date(`${value}T00:00:00Z`))}</time>;
}

export default function CertificationsSection({ groups }) {
  return (
    <section id="certifications" className={styles.section} aria-labelledby="certifications-title">
      <h2 id="certifications-title">Certifications</h2>
      <p className={styles.note}>Professional certifications and course credentials. Dates and certificate links are shown where provided.</p>
      {groups.map(group => (
        <div key={group.title} className={styles.group}>
          <h3>{group.title}</h3>
          <ul className={styles.credentials}>
            {group.items.map((credential, index) => (
              <li key={credential.title} data-aos="fade-up" data-aos-delay={(index % 2) * 80}>
                <div className={styles.emblem} aria-hidden="true">
                  <span className={styles.logo}>
                    {issuerLogos[credential.issuer]
                      ? <img src={issuerLogos[credential.issuer]} alt="" width="96" height="96" />
                      : <span className={styles.initial}>{credential.issuer.charAt(0)}</span>}
                  </span>
                </div>
                <div className={styles.cardContent}>
                  <div className={styles.cardHeader}>
                    <div className={styles.issuerRow}>
                      <p className={styles.issuer}>{credential.issuer}</p>
                      <span className={styles.verifiedBadge}>
                        <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.verifiedIcon}>
                          <path fill="currentColor" d="M12 2 3 5v6c0 5.2 3.8 9.4 9 11 5.2-1.6 9-5.8 9-11V5l-9-3Z" />
                          <path d="m7.5 11.5 3 3 6-6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Verified
                      </span>
                    </div>
                    <h4>{credential.title}</h4>
                  </div>
                  <span className={styles.accent} aria-hidden="true" />
                  <div className={styles.cardFooter}>
                    <div className={styles.datePanel}>
                    <svg className={styles.calendar} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="16" rx="2" />
                      <path d="M7 3v4M17 3v4M3 11h18M7 15h2M11 15h2M15 15h2M7 18h2M11 18h2" />
                    </svg>
                    <dl className={styles.dates}>
                      <div><dt>Valid from</dt><dd><CredentialDate value={credential.validFrom} /></dd></div>
                    </dl>
                    </div>
                    {credential.url && <a className={styles.openButton} href={credential.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${credential.title} (opens in a new tab)`}>Open</a>}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
