import { Header } from './components/Header';
import { url } from './url';
import { useHashJump } from './components/useHashJump';
import { ThemeToggle } from './components/ThemeToggle';
import { Row } from './components/Row';
import { Album } from './components/Album';
import { interests, plants } from './data/me';

export default function AboutMe() {
  useHashJump();
  return (
    <>
      <Header home={false} />
      <div className="band">
        <div className="band__inner">
          <section className="intro">
            <h1 className="intro__name">Off the clock</h1>
            <p className="intro__role">A bit about me away from the keyboard.</p>
            <p className="intro__links">
              <a href={url('/')}>← Back to the portfolio</a>
            </p>
          </section>
        </div>
      </div>

      <div className="page page--me">
        <Row id="plants" label="Plants">
          <p className="me__lead">
            In case you wondered why the site is green: I like plants, and there are quite a few of them at home. Here are five of them.
          </p>
          <ul className="shelf">
            {plants.map((p) => (
              <li key={p.name} className="shelf__item">
                <img src={url(p.image)} alt={`Illustration of a ${p.name.toLowerCase()}`} className="shelf__img" loading="lazy" />
                <p className="shelf__name">{p.name}</p>
                {p.latin && <p className="shelf__latin">{p.latin}</p>}
              </li>
            ))}
          </ul>
        </Row>

        {interests.map((i) => (
          <Row key={i.label} id={i.label.toLowerCase().replace(/\s+/g, '-')} label={i.label}>
            <p className="me__lead">{i.text}</p>
            {i.photos && <Album photos={i.photos} />}
          </Row>
        ))}

        <footer className="foot">
          <a href={url('/')}>Back to the portfolio</a>
        </footer>
      </div>
      <ThemeToggle />
    </>
  );
}
