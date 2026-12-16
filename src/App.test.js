import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import Hero from './components/Hero/Hero';
import ProjectCard from './components/FeaturedWork/ProjectCard';
import { portfolio, projects } from './data/portfolio';

test('renders personal identity and the four featured projects', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /Hovik Poghosyan/i })).toBeInTheDocument();
  const work = screen.getByRole('region', { name: 'Featured work' });
  expect(within(work).getAllByRole('article')).toHaveLength(4);
  projects.forEach(project => expect(within(work).getByRole('heading', { name: project.title })).toBeInTheDocument());
});

test('all main navigation targets exist', () => {
  render(<App />);
  const navigation = screen.getByRole('navigation', { name: 'Main navigation' });
  within(navigation).getAllByRole('link').forEach(link => {
    const target = document.getElementById(link.getAttribute('href').slice(1));
    expect(target).toBeInTheDocument();
  });
  expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main');
});

test('missing assets produce honest placeholders, not broken downloads or social links', () => {
  render(<App />);
  expect(screen.getByRole('img', { name: 'Hovik Poghosyan' })).toHaveAttribute('src', portfolio.portrait.src);
  expect(screen.getAllByText('Project image coming soon')).toHaveLength(4);
  expect(screen.queryByRole('link', { name: /Download CV/i })).not.toBeInTheDocument();
  expect(screen.queryByRole('navigation', { name: 'Social links' })).not.toBeInTheDocument();
});

test('hero supports a real portrait and CV when provided', () => {
  render(<Hero profile={{ ...portfolio, portrait: { src: '/portrait.jpg', alt: 'Hovik portrait' }, cvUrl: '/cv.pdf' }} />);
  expect(screen.getByRole('img', { name: 'Hovik portrait' })).toHaveAttribute('src', '/portrait.jpg');
  expect(screen.getByRole('link', { name: 'Download CV' })).toHaveAttribute('download');
  expect(screen.queryByLabelText('Portrait placeholder')).not.toBeInTheDocument();
});

test('project image and live link are accessible and open safely', () => {
  render(<ProjectCard project={{ ...projects[0], image: { src: '/project.jpg', alt: 'Orchestra website home page' } }} />);
  expect(screen.getByRole('img', { name: 'Orchestra website home page' })).toHaveAttribute('loading', 'lazy');
  const link = screen.getByRole('link', { name: /Visit website/i });
  expect(link).toHaveAttribute('href', 'https://gyumrisymphony.am/');
  expect(link).toHaveAttribute('rel', 'noopener noreferrer');
});

test('technology orbit renders logos and can be paused and resumed', () => {
  render(<App />);
  const orbit = screen.getByRole('list', { name: 'Core technologies' });
  const badges = within(orbit).getAllByRole('listitem');
  expect(badges).toHaveLength(5);
  expect(within(orbit).getByText('TypeScript')).toBeInTheDocument();
  expect(within(orbit).getByText('Node.js')).toBeInTheDocument();
  expect(within(orbit).getByText('Next.js')).toBeInTheDocument();
  badges.forEach((badge, index) => {
    expect(parseFloat(badge.style.getPropertyValue('--position'))).toBeCloseTo(index * 20);
    expect(parseFloat(badge.style.getPropertyValue('--phase'))).toBeCloseTo(-index * 4.8);
    expect(badge.querySelector('[aria-hidden="true"]')).toHaveAttribute('data-label', portfolio.technologies[index]);
  });
  badges.forEach(badge => expect(badge.querySelector('img')).toHaveAttribute('alt', ''));
  const pause = screen.getByRole('button', { name: 'Pause technology orbit' });
  expect(pause).toHaveAttribute('aria-pressed', 'false');
  fireEvent.click(pause);
  expect(orbit).toHaveAttribute('data-paused', 'true');
  expect(pause).toHaveTextContent('Resume orbit');
  fireEvent.click(pause);
  expect(orbit).toHaveAttribute('data-paused', 'false');
});

test('reference navigation leads to real skills and experience content', () => {
  render(<App />);
  expect(screen.getByRole('region', { name: 'My toolkit' })).toBeInTheDocument();
  const experience = screen.getByRole('region', { name: 'Experience' });
  expect(within(experience).getAllByRole('article')).toHaveLength(5);
  expect(screen.getByRole('button', { name: /Download CV/i })).toBeDisabled();
  expect(screen.queryByText(/5\+ years|20\+ projects|100%/i)).not.toBeInTheDocument();
});

test('hero retains its placeholder when no portrait is configured', () => {
  render(<Hero profile={{ ...portfolio, portrait: null }} />);
  expect(screen.getByLabelText('Portrait placeholder')).toBeInTheDocument();
});

test('projects without a public URL do not create fake links', () => {
  render(<ProjectCard project={projects[1]} />);
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
});
