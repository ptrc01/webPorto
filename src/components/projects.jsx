import tiger from "../assets/tiger.png";
import creatopia from "../assets/creatopia.png";
import volunteach from "../assets/volunteach.png";
import bookstore from "../assets/bookstore.png";
import beeflix from "../assets/beeflix.png";
import indoculture from "../assets/indoculture.png";

const projects = [
  {
    id: "01",
    title: "CREATOPIA",
    image: creatopia,
    desc: "Backend system enabling brands to manage campaigns and collaborate with content creators. Built with Go (Golang), featuring RESTful APIs, payment integration (Xendit), messaging, and campaign management.",
    tech: "Go • MySQL • Xendit • S3 Storage • React.js",
    link: "https://creatopia-production.up.railway.app/",
  },
  {
    id: "02",
    title: "VOLUNTEACH",
    image: volunteach,
    desc: "Backend system enabling brands to manage campaigns and collaborate with content creators. Built with Go (Golang), featuring RESTful APIs, payment integration (Xendit), messaging, and campaign management.",
    tech: "PHP • MySQL • Bootstrap",
    link: "https://github.com/ptrc01/volunteach2",
  },
  {
    id: "03",
    title: "Bookstore",
    image: bookstore,
    desc: "A simple website for managing and displaying a list of books. It includes search, pagination, book details, and the ability to add, edit, and delete books. Users can search by title, author, or genre, and the book list shows 3 books per page. The site also has a navbar with links to the homepage and an add book page.",
    tech: "PHP • MySQL • Bootstrap",
    link: "https://github.com/ptrc01/Bookstore",
  },
  {
    id: "04",
    title: "BeeFlix",
    image: beeflix,
    desc: "A simple website for managing and displaying a list of books. It includes search, pagination, book details, and the ability to add, edit, and delete books. Users can search by title, author, or genre, and the book list shows 3 books per page. The site also has a navbar with links to the homepage and an add book page.",
    tech: "PHP • MySQL • Bootstrap",
    link: "https://github.com/ptrc01/BeeFlix",
  },
  {
    id: "05",
    title: "IndoCulture",
    image: indoculture,
    desc: "IndoCulture is a prototype designed to increase children’s interest in learning through an interactive platform with engaging visuals. It is based on research about Indonesian culture to ensure accurate content. The design is created in Figma and includes interactive features, videos, animations, and a child-friendly interface to make learning more fun.",
    tech: "Figma",
    link: "https://www.figma.com/design/T2h2t6iK0fjLM5iZrqc2x7/IndoCulture?m=auto&t=aCFHVXlThneLEqhK-6",
  }

];

export default function Projects() {
  return (
    <section className="projects" id="project">
      <div className="projects-headline">
        <img src={tiger} alt="Tiger" />
        <h2>PROJECT</h2>
        <img src={tiger} alt="Tiger" />
      </div>

      <div className="project-grid">
        {projects.map((p) => (
          <div key={p.id} className="card">
            <a href={p.link} target="_blank" rel="noopener noreferrer" className="card-link">
              <div className="card-image">
                <img src={p.image} alt="" />
              </div>

              <p>{p.desc}</p>
              <small>{p.tech}</small>

              <div className="card-footer">
                <span>{p.id}</span>
                <h3>{p.title}</h3>
              </div>
            </a>
          </div>
        ))}
      </div>

      <a 
        href="https://github.com/ptrc01" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="see-more-btn" 
      >
        SEE MORE
      </a>
    </section>
  );
}