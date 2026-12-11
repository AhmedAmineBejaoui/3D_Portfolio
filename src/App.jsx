import { experiences, projects, testimonials } from "./constants";
import { copy, germanExperience, germanProjects } from "./portfolioCopy";
import DevoraPreview from "./components/DevoraPreview";
import hotelImage from "./assets/hotel.png";
import "./portfolio.css";

const name = "Ahmed Amin Bejaoui";
const sections = ["projects", "work", "background", "contact"];
const base = import.meta.env.BASE_URL;
const cv = `${base}CV_Ahmed_Amin_Bejaoui.pdf`;
const email = "ahmedamin.bejaoui@issatm.ucar.tn";

const germanTestimonials = [
  "Mit fundierten Entwicklungskenntnissen und großem Interesse an neuen Technologien zeichnet er sich durch Anpassungsfähigkeit und den Willen aus, in einem sich schnell wandelnden Technologiefeld auf dem Laufenden zu bleiben.",
  "Er ist ein sehr fähiger Entwickler, der aus Neugier und mit Innovationsgeist arbeitet. In dynamischen Umgebungen fühlt er sich wohl und arbeitet sich schnell in neue Technologien ein.",
  "Mit fundierten Entwicklungskenntnissen und großem Interesse an neuen Technologien zeichnet er sich durch Anpassungsfähigkeit und den Willen aus, in einem sich schnell wandelnden Technologiefeld auf dem Laufenden zu bleiben.",
];

function App() {
  const lang = document.documentElement.lang === "de" ? "de" : "en";
  const isGerman = lang === "de";
  const t = copy[lang];

  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <header className="site-header">
        <div className="shell header-row">
          <a className="brand" href="#about"><span aria-hidden="true">AB</span>{name}</a>
          <nav aria-label={isGerman ? "Hauptnavigation" : "Main navigation"}>
            {sections.map((section, index) => <a key={section} href={`#${section}`}>{t.nav[index]}</a>)}
          </nav>
          <div className="languages">
            <a lang="en" hrefLang="en" href={base} aria-label="English" aria-current={!isGerman ? "page" : undefined}>EN</a>
            <a lang="de" hrefLang="de" href={`${base}de/`} aria-label="Deutsch" aria-current={isGerman ? "page" : undefined}>DE</a>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="shell">
        <section className="hero" id="about" aria-labelledby="headline">
          <div>
            <p className="availability"><span aria-hidden="true" />{t.availability}</p>
            <h1 id="headline">{t.headline[0]}<br /><em>{t.headline[1]}</em></h1>
            <p className="intro">{t.intro}</p>
            <div className="actions">
              <a className="button primary" href="#projects">{t.actions[0]}</a>
              <a className="button secondary" href={cv} download>{t.actions[1]}</a>
            </div>
            <p className="profile-meta"><strong>{t.german}</strong><span>{t.location}</span></p>
          </div>
          <aside className="feature-panel" aria-label={t.feature}>
            <span className="eyebrow">{t.feature}</span>
            <h2>Devora</h2>
            <DevoraPreview german={isGerman} />
            <div className="pipeline">
              {t.flow.map((step) => <div key={step}><span aria-hidden="true" />{step}</div>)}
            </div>
            <p>LangGraph <span>·</span> Neo4j <span>·</span> Qdrant</p>
            <a href="#devora">{isGerman ? "Projekt entdecken" : "Explore Devora"}</a>
          </aside>
        </section>

        <section className="band" id="projects">
          <h2>{t.projects}</h2>
          <p className="section-intro">{t.projectIntro}</p>
          <div className="project-grid">
            {projects.map((item) => {
              const [title, context, description] = isGerman
                ? germanProjects[item.name]
                : [item.name, item.context, item.description];
              const featured = item.name === "Devora";
              const hotel = item.name === "Hotel Management System";
              return (
                <article className={featured ? "project featured" : "project"} id={featured ? "devora" : undefined} key={item.name}>
                  {hotel && <img src={hotelImage} alt={isGerman ? "Ansicht der Hotelverwaltung" : "Hotel management application interface"} loading="lazy" />}
                  <div className="project-body">
                    <p className="eyebrow">{context}</p>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <ul className="tags">{item.tags.map(({ name }) => <li key={name}>{name}</li>)}</ul>
                    <a className="text-link" href={item.source_code_link}>{t.repo}<span className="visually-hidden"> · {title}</span></a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="band" id="work">
          <h2>{t.experience}</h2>
          <div className="timeline">
            {experiences.map((item) => {
              const [title, date, points] = isGerman ? germanExperience[item.title] : [item.title, item.date, item.points];
              const company = isGerman ? item.company_name.replace("Paris, remote", "Paris, remote") : item.company_name;
              return <article key={item.title}>
                <p className="eyebrow">{date}</p>
                <div><h3>{title}</h3><p className="company">{company}</p>
                  <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              </article>;
            })}
          </div>
        </section>

        <section className="band" id="background">
          <h2>{t.qualifications}</h2>
          <div className="qualification-grid">
            {t.groups.map(([title, items]) => <article key={title}><h3>{title}</h3>
              <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>)}
          </div>
        </section>

        <section className="band" aria-label={isGerman ? "Stimmen zur Zusammenarbeit" : "Recommendations"}>
          <h2>{isGerman ? "Stimmen zur Zusammenarbeit" : "Recommendations"}</h2>
          <div className="quote-grid">
            {testimonials.map((item, index) => <figure key={item.name}>
              <blockquote>{isGerman ? germanTestimonials[index] : item.testimonial}</blockquote>
              <figcaption>{item.name} <span>· {item.company}</span></figcaption>
            </figure>)}
          </div>
        </section>

        <section id="contact" className="contact">
          <h2>{t.contact}</h2>
          <p>{t.contactText}</p>
          <div className="actions">
            <a className="button primary" href={`mailto:${email}`}>{t.email}</a>
            <a className="button secondary" href="https://www.linkedin.com/in/ahmed-amin-bejaoui">LinkedIn</a>
            <a className="button secondary" href="https://github.com/AhmedAmineBejaoui">GitHub</a>
            <a className="button secondary" href={cv} download>{t.actions[1]}</a>
          </div>
          <div className="direct-contact"><a href={`mailto:${email}`}>{email}</a><a href="tel:+21655799176">+216 55 799 176</a></div>
        </section>
      </main>
      <footer className="shell">{name}<span>{t.location}</span></footer>
    </>
  );
}

export default App;
