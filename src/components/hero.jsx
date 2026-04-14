import me from "../assets/me.png"; 
import arrow from "../assets/arrow.svg";

export default function Hero() {
  return (
    <section className="hero" id="intro">
      <div className="hero-left">
        <img src={me} alt="Gaby" />

        <p className="intro-text">
          <img src={arrow} className="arrow" alt="arrow" />
          This is <span>GABY</span>
        </p>

      </div>

      <div className="hero-right">
        <h2>Gabrielle Patricia <span>OR</span> Gaby</h2>
        <p>A software engineer specializing in backend development. She has a strong curiosity for exploring new areas and continuously expanding her knowledge. Always open to challenges, she embraces new opportunities to learn and grow.</p>
      </div>
    </section>
  );
}