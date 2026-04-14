import tiger from "../assets/tiger.png";
import stack from "../assets/stack.png";

export default function Stack() {
  return (
    <section className="stack" id="stack">
        <div className="projects-headline">
            <img src={tiger} alt="Tiger" />
            <h2>STACK & TOOLS</h2>
            <img src={tiger} alt="Tiger" />
        </div>

        <div className="infinite-scroll-wrapper">
          <div className="infinite-scroll-content">
            <img src={stack} alt="Stack" />
            <img src={stack} alt="Stack" />
          </div>
        </div>
    </section>
  );
}