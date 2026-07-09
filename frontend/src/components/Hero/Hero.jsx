import "./Hero.css";
import SearchBar from "../SearchBar/SearchBar";

function Hero({ onSearch }) {
  return (
    <section className="hero">

      <span className="hero-tag">
        Developer Intelligence
      </span>

      <h1>
        Understand the developer
        you're becoming.
      </h1>

      <p>

        GitHub stores your work.

        Pulse reveals your journey.

      </p>

      <SearchBar onSearch={onSearch}/>

    </section>
  );
}

export default Hero;