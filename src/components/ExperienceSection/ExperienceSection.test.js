import { render, screen, within } from '@testing-library/react';
import ExperienceSection from './ExperienceSection';
import { experience } from '../../data/portfolio';

test('renders every role and date in the experience timeline', () => {
  render(<ExperienceSection experience={experience} />);
  const section = within(screen.getByRole('region', { name: 'Experience' }));
  expect(section.getAllByRole('listitem')).toHaveLength(experience.length);
  experience.forEach(job => {
    const card = section.getByText(job.project).closest('article');
    expect(card).toHaveAttribute('aria-label', `${job.role} at ${job.company}`);
    expect(card).toHaveAttribute('data-aos', 'fade-up');
    const entry = within(card);
    expect(entry.getByRole('heading', { level: 3, name: job.role })).toBeInTheDocument();
    expect(entry.getByText(job.company)).toBeInTheDocument();
    expect(entry.getByText(job.project)).toBeInTheDocument();
    expect(entry.getByText(job.description)).toBeInTheDocument();
    expect(section.getByText(job.period)).toBeInTheDocument();
  });
  expect(section.getAllByRole('article')).toHaveLength(4);
  expect(section.queryByText('Gyumri State Symphony Orchestra')).not.toBeInTheDocument();
  expect(section.queryByRole('link')).not.toBeInTheDocument();
  expect(section.queryByText('Full-time')).not.toBeInTheDocument();
  expect(section.queryByText('Part-time')).not.toBeInTheDocument();
});

test('renders employment badges and safe external links only when supplied', () => {
  const job = { ...experience[0], employmentType: 'Full-time', url: 'https://example.com/project' };
  render(<ExperienceSection experience={[job]} />);
  expect(screen.getByText('Full-time')).toBeInTheDocument();
  const link = screen.getByRole('link', { name: `Open ${job.project} (opens in a new tab)` });
  expect(link).toHaveAttribute('href', job.url);
  expect(link).toHaveAttribute('target', '_blank');
  expect(link).toHaveAttribute('rel', 'noopener noreferrer');
});
