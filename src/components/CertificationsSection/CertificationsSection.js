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
            {group.items.map(credential => (
              <li key={credential.title}>
                <p className={styles.issuer}>
                  {issuerLogos[credential.issuer] && <span className={styles.logo}><img src={issuerLogos[credential.issuer]} alt="" width="32" height="32" /></span>}
                  <span>{credential.issuer}</span>
                </p>
                <h4>{credential.title}</h4>
                <dl className={styles.dates}>
                  <div><dt>Valid from</dt><dd><CredentialDate value={credential.validFrom} /></dd></div>
                  {/* <div><dt>Valid until</dt><dd>{credential.validUntil ? <CredentialDate value={credential.validUntil} /> : 'Not specified'}</dd></div> */}
                </dl>
                {credential.url && <a className={styles.openButton} href={credential.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${credential.title} (opens in a new tab)`}>Open <span aria-hidden="true">↗</span></a>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
