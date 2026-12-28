import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import fs from 'node:fs';
import path from 'node:path';
import Page from '../app/page';

const SECTION_HEADINGS = [
  'What I do',
  'Tech stack',
  'Featured projects',
  'How I work',
  'Links',
];

const PROJECTS = [
  {
    name: /^Mi Casa Pro\b/i,
    href: 'https://github.com/RIDProjects/Mi-Casa',
  },
  {
    name: /^ecoflow-monitor-app\b/i,
    href: 'https://github.com/rid-dot-dev/ecoflow-monitor-app',
  },
  {
    name: /^ecoflow-monitor\s+Energy monitoring/i,
    href: 'https://github.com/rid-dot-dev/ecoflow-monitor',
  },
];

const INTRO =
  "Hi, I'm Raúl Diéguez — full-stack developer. I take products from idea to production: web, mobile and integrations.";

describe('rid.dev landing page', () => {
  it('renders the brand wordmark and descriptor', () => {
    render(<Page />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('rid.dev');
    expect(screen.getByText('FROM IDEA TO PRODUCTION')).toBeInTheDocument();
  });

  it('renders the exact intro sentence', () => {
    render(<Page />);
    expect(screen.getByText(INTRO)).toBeInTheDocument();
  });

  it('renders every section heading from the spec', () => {
    render(<Page />);
    for (const name of SECTION_HEADINGS) {
      expect(
        screen.getByRole('heading', { level: 2, name }),
      ).toBeInTheDocument();
    }
  });

  it('renders the How I work principles', () => {
    render(<Page />);
    expect(screen.getByText('Understand before coding')).toBeInTheDocument();
    expect(
      screen.getByText('Small, reviewable changes with tests'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('AI as a tool I direct, not a shortcut'),
    ).toBeInTheDocument();
  });

  it('links each featured project to its exact repository URL', () => {
    render(<Page />);
    for (const project of PROJECTS) {
      const link = screen.getByRole('link', { name: project.name });
      expect(link).toHaveAttribute('href', project.href);
    }
  });

  it('links to GitHub at https://github.com/rid-dot-dev', () => {
    render(<Page />);
    const linksSection = screen.getByRole('heading', { level: 2, name: 'Links' })
      .closest('section');
    expect(linksSection).not.toBeNull();
    const github = within(linksSection as HTMLElement).getByRole('link', {
      name: /GitHub/i,
    });
    expect(github).toHaveAttribute('href', 'https://github.com/rid-dot-dev');
  });

  it('contains no YouTube or Instagram links', () => {
    render(<Page />);
    const hrefs = Array.from(document.querySelectorAll('a')).map(
      (a) => a.getAttribute('href') ?? '',
    );
    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of hrefs) {
      expect(href).not.toMatch(/youtube\.com|youtu\.be|instagram\.com/i);
    }
  });

  it('exposes the jellyfish as a labelled image', () => {
    render(<Page />);
    const jellyfish = screen.getByRole('img', { name: /jellyfish/i });
    expect(jellyfish).toBeInTheDocument();
    expect(jellyfish.tagName.toLowerCase()).toBe('svg');
  });

  it('disables jellyfish animation under prefers-reduced-motion', () => {
    const css = fs.readFileSync(
      path.join(process.cwd(), 'app', 'globals.css'),
      'utf8',
    );
    const reducedMotion = css.match(
      /@media\s*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)\s*\{([\s\S]*?)\n\}/,
    );
    expect(reducedMotion).not.toBeNull();
    expect(reducedMotion?.[1]).toMatch(/animation\s*:\s*none/);
  });
});
