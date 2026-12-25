import { Header } from './components/Header';
import { url } from './url';
import { useHashJump } from './components/useHashJump';
import { GitHubIcon, LinkedInIcon } from './components/SocialIcons';
import { ThemeToggle } from './components/ThemeToggle';
import { Marks } from './components/Marks';
import { Row } from './components/Row';
import { SkillMap } from './components/SkillMap';
import { Timeline } from './components/Timeline';
import { profile, projects } from './data/content';

export default function App() {
  useHashJump();
  return (
    <>
      <Header />
      <div className="band">
        <div className="band__inner">
          <section className="intro">
            <h1 className="intro__name">Tasniya Khatun</h1>
            <p className="intro__role">Software developer, graduating in Computer Science in 2027.</p>
            <p className="intro__meta">Based in London and looking for a graduate role.</p>
            <p className="intro__links">
              <a href={profile.github} target="_blank" rel="noreferrer"><GitHubIcon className="link-icon" />GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedInIcon className="link-icon" />LinkedIn</a>
            </p>
            <p className="intro__aside">
              <a href={url('/tas/')}>Off the clock: plants, photos, board games and lettering →</a>
            </p>
          </section>
        </div>
      </div>

      <div className="page">
        <Row id="work" label="Work">
          <Timeline />
        </Row>

        <Row id="projects" label="Projects">
          {projects.map((p) => (
            <article key={p.name} className="entry">
              <p className="entry__when">{p.year}</p>
              <div>
                <h3 className="entry__title">
                  {p.name} <span className="entry__state">{p.state}</span>
                </h3>
                <p>{p.text}</p>
                <p className="entry__stack">{p.stack}</p>
                {p.links && (
                  <p className="entry__links">
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                        {l.label === 'Code' && <GitHubIcon className="link-icon" />}
                        {l.label} ↗
                      </a>
                    ))}
                  </p>
                )}
              </div>
            </article>
          ))}
        </Row>

        <Row id="skills" label="Skills">
          <SkillMap />
        </Row>

        <Row id="study" label="Study">
          <article className="entry">
            <p className="entry__when">2023–27</p>
            <div>
              <h3 className="entry__title">
                BSc Computer Science, <span>City, University of London</span>
              </h3>
              <p>Predicted First. Placement year in 2025–26.</p>
            </div>
          </article>
          <Marks />
        </Row>

        <footer className="foot foot--links">
          <a href={profile.github} target="_blank" rel="noreferrer"><GitHubIcon className="link-icon" />GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedInIcon className="link-icon" />LinkedIn</a>
        </footer>
      </div>
      <ThemeToggle />
    </>
  );
}
