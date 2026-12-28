import Jellyfish from '@/components/Jellyfish';

const services = [
  { title: 'Web apps', detail: 'Next.js / React' },
  { title: 'Mobile', detail: 'React Native + Expo / EAS' },
  {
    title: 'Backend & APIs',
    detail: 'Node.js, NestJS, Spring Boot, .NET',
  },
  { title: 'Data', detail: 'PostgreSQL, Prisma, Supabase, Oracle' },
  { title: 'Deploy', detail: 'Vercel, Railway, AWS Amplify' },
];

const techStack = [
  'Next.js',
  'React',
  'React Native',
  'Expo',
  'Node.js',
  'NestJS',
  'Spring Boot',
  '.NET',
  'PostgreSQL',
  'Prisma',
  'Supabase',
  'Oracle',
  'Vercel',
  'Railway',
];

const projects = [
  {
    name: 'Mi Casa Pro',
    description: 'My full-stack starter',
    href: 'https://github.com/RIDProjects/Mi-Casa',
  },
  {
    name: 'ecoflow-monitor',
    description: 'Energy monitoring',
    href: 'https://github.com/rid-dot-dev/ecoflow-monitor',
  },
  {
    name: 'ecoflow-monitor-app',
    description: 'Mobile companion app',
    href: 'https://github.com/rid-dot-dev/ecoflow-monitor-app',
  },
];

const principles = [
  'Understand before coding',
  'Small, reviewable changes with tests',
  'AI as a tool I direct, not a shortcut',
];

export default function Home() {
  return (
    <div className="page">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-art">
          <Jellyfish />
        </div>
        <h1 className="wordmark">
          <span className="wordmark-rid">rid</span>
          <span className="wordmark-dev">.dev</span>
        </h1>
        <p className="descriptor">FROM IDEA TO PRODUCTION</p>
        <p className="intro">
          {"Hi, I'm Raúl Diéguez — full-stack developer. I take products from idea to production: web, mobile and integrations."}
        </p>
      </header>

      <main id="main" className="content">
        <section className="section" aria-labelledby="what-i-do">
          <h2 id="what-i-do" className="section-title">
            What I do
          </h2>
          <ul className="card-grid">
            {services.map((service) => (
              <li key={service.title} className="card">
                <h3 className="card-title">{service.title}</h3>
                <p className="card-detail">{service.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="section" aria-labelledby="tech-stack">
          <h2 id="tech-stack" className="section-title">
            Tech stack
          </h2>
          <ul className="tag-list">
            {techStack.map((tech) => (
              <li key={tech} className="tag">
                {tech}
              </li>
            ))}
          </ul>
        </section>

        <section className="section" aria-labelledby="featured-projects">
          <h2 id="featured-projects" className="section-title">
            Featured projects
          </h2>
          <ul className="card-grid">
            {projects.map((project) => (
              <li key={project.name} className="card card-link">
                <a
                  className="project-link"
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <h3 className="card-title">{project.name}</h3>
                  <p className="card-detail">{project.description}</p>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="section" aria-labelledby="how-i-work">
          <h2 id="how-i-work" className="section-title">
            How I work
          </h2>
          <ul className="principle-list">
            {principles.map((principle) => (
              <li key={principle} className="principle">
                {principle}
              </li>
            ))}
          </ul>
        </section>

        <section className="section" aria-labelledby="links">
          <h2 id="links" className="section-title">
            Links
          </h2>
          <ul className="link-list">
            <li>
              <a
                className="external-link"
                href="https://github.com/rid-dot-dev"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
          </ul>
        </section>
      </main>

      <footer className="footer">
        <p>rid.dev · From idea to production</p>
      </footer>
    </div>
  );
}
