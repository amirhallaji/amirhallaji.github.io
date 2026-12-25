import amirHallaji from "../assets/images/amirhallaji-avatar.webp";
import "../styles/Hero.css";
import Button from "./Button";
import { useGoToSection } from "./SiteNav";

const Hero = () => {
  const goToSection = useGoToSection();

  return (
    <section className="hero section">
      <div className="heroImageWrapper">
        <img
          src={amirHallaji}
          alt="Amir Hallaji"
          className="heroImage"
          width={386}
          height={386}
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <main className="heroMain">
        <h1>I'm Amir.</h1>
        <h2>
          Still learning, enjoying a swim, writing some code, and exploring AI,
          LLMs, and what happens when different ideas come together.
        </h2>
        <div className="heroActions">
          <Button onClick={() => goToSection("contact")}>
            Get in touch
          </Button>
          <Button className="buttonGhost" to="/blogs">
            Read the blog
          </Button>
        </div>
      </main>
    </section>
  );
};

export default Hero;
