import { render, screen, within } from '@testing-library/react';
import SkillsSection from './SkillsSection';
import { skillGroups } from '../../data/portfolio';

test('renders the README skill groups in the skills section', () => {
  render(<SkillsSection groups={skillGroups} />);
  const skills = within(screen.getByRole('region', { name: 'My toolkit' }));
  expect(skills.getAllByRole('term')).toHaveLength(12);
  expect(skills.getAllByRole('definition')).toHaveLength(12);
  skillGroups.forEach(group => {
    expect(skills.getByText(group.title)).toBeInTheDocument();
    expect(skills.getByText(group.items.join(' · '))).toBeInTheDocument();
  });
});

test('includes mobile, security, cloud foundations, and AI skills from the README', () => {
  render(<SkillsSection groups={skillGroups} />);
  const skills = within(screen.getByRole('region', { name: 'My toolkit' }));
  ['React Native Reanimated', 'OAuth 2.0', 'AWS Lambda', 'Google Agent Development Kit (ADK)', 'Responsible AI'].forEach(skill => {
    expect(skills.getByText(text => text.includes(skill))).toBeInTheDocument();
  });
  expect(skills.getByText('Cloud foundations')).toBeInTheDocument();
});
