import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />

        <div className="hero-inner">
          <motion.div
            className="hero-copy"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <p className="eyebrow hero-eyebrow">
              SOFTWARE ENGINEERING · TECHNOLOGY · IDEAS
            </p>

            <p className="hero-greeting">Hello, I'm</p>

            <h1>
              Gretta
              <br />
              <span>Varria.</span>
            </h1>

            <p className="hero-statement">
              Technology,
              <em> thoughtfully</em> applied.
            </p>

            <p className="hero-description">
              I'm a Software Engineering graduate with an interest in the
              intersection of technology, data and business. I enjoy exploring
              how digital solutions can address real-world challenges, improve
              experiences and create meaningful opportunities.
            </p>

            <div className="hero-actions">
              <a href="/projects" className="button-primary">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a href="/about" className="text-link">
                Discover my story <ArrowRight size={16} />
              </a>
            </div>

            <div className="hero-location">
              <span className="location-dot" />
              KIGALI, RWANDA
              <span className="location-divider">/</span>
              OPEN TO OPPORTUNITIES
            </div>
          </motion.div>

          <motion.div
            className="portrait-column"
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="portrait-frame">
              <img
                src="/gretta-optimized.webp"
                alt="Gretta Varria"
                className="portrait-image"
              />
            </div>

            <div className="portrait-caption">
              <span className="caption-line" />
              <div>
                <strong>Curiosity meets purpose.</strong>
                <small>A thoughtful approach to what comes next.</small>
              </div>
            </div>
          </motion.div>
        </div>

        <a href="#home" className="scroll-indicator">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
        </a>

        <div className="hero-side-note">TECHNOLOGY WITH PURPOSE</div>
      </section>
    </>
  );
}

export default Home;
