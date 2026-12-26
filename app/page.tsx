import { indexGroups, person } from "../data/site";
import { SiteLink } from "../components/site-link";

export default function Home() {
  return (
    <main className="index-page" id="main-content">
      <h1 className="index-name">{person.name}</h1>
      <nav aria-label="Main navigation" className="index-nav">
        {indexGroups.map((group, index) => (
          <ul className="index-links" key={index}>
            {group.map(link => (
              <li key={link.label}>
                <SiteLink link={link} className="index-link" />
              </li>
            ))}
          </ul>
        ))}
      </nav>
    </main>
  );
}
