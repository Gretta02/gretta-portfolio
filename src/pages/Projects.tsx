import { motion } from "framer-motion";
import { ArrowUpRight, Sprout, BarChart3, Database } from "lucide-react";

const projectAreas = [
  {
    number: "01",
    title: "Agriculture",
    description:
      "Exploring how digital solutions can support farmers, cooperatives and agricultural stakeholders. The project considers how better access to market information can contribute to more informed planning and decisions.",
    icon: Sprout,
  },
  {
    number: "02",
    title: "Price forecasting",
    description:
      "Looking at historical agricultural prices and forecasting methods to understand market patterns, identify possible changes and explore how data can support better preparation for price fluctuations.",
    icon: BarChart3,
  },
  {
    number: "03",
    title: "Data insights",
    description:
      "Bringing together data analysis and digital technology to turn complex information into useful insights that can help people understand market behaviour and make more informed decisions.",
    icon: Database,
  },
];

const technologies = [
  "React",
  "C#",
  "ASP.NET Core",
  "PostgreSQL",
  "TimescaleDB",
  "Machine Learning",
];

function Projects() {
  return (
    <motion.main
      className="projects-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      {/* PROJECT INTRODUCTION */}
      <section className="projects-intro">
        <div className="projects-intro-inner">
          <motion.div
            className="projects-page-heading"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="eyebrow">
              <span>GV</span> A SELECTION OF MY WORK
            </p>

            <h1>
              Ideas with purpose.
              <br />
              <em>Solutions with meaning.</em>
            </h1>

            <p className="projects-intro-description">
              I am interested in how thoughtful technology and meaningful ideas
              can come together to address real-world challenges. This is a look
              at one project that reflects that interest.
            </p>
          </motion.div>

          <div className="projects-intro-bottom">
            <span>PROJECTS &amp; EXPLORATIONS</span>
            <span>01 — 01</span>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECT */}
      <section className="featured-project section-wrap">
        <div className="section-label">
          <span>01</span>
          <p>FEATURED PROJECT</p>
        </div>

        <motion.div
          className="featured-project-card"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
        >
          {/* RASS VISUAL */}
          <div className="rass-visual">
            <div className="rass-artwork">
              <div className="rass-orbit rass-orbit-one" />
              <div className="rass-orbit rass-orbit-two" />
              <div className="rass-orbit rass-orbit-three" />

              <div className="rass-center">
                <Sprout size={46} strokeWidth={1.2} />
                <span>RASS</span>
                <small>AGRICULTURAL INSIGHTS</small>
              </div>

              <div className="rass-floating-label rass-label-data">
                <Database size={15} />
                <span>DATA</span>
              </div>

              <div className="rass-floating-label rass-label-growth">
                <Sprout size={15} />
                <span>GROWTH</span>
              </div>

              <div className="rass-floating-label rass-label-future">
                <BarChart3 size={15} />
                <span>FUTURE</span>
              </div>
            </div>

            <div className="rass-visual-caption">
              <span>BUILT THROUGH RESEARCH & COLLABORATION</span>
              <span>2026</span>
            </div>
          </div>

          {/* PROJECT DETAILS */}
          <div className="featured-project-details">
            <div className="project-meta">
              <span>01 / AGRICULTURE &amp; TECHNOLOGY</span>
              <span>RWANDA</span>
            </div>

            <h2>Rwanda Agri Stability System</h2>

            <p className="project-summary">
              Understanding agricultural price movements through data,
              forecasting and digital innovation.
            </p>

            <div className="project-detail-block">
              <h3>The challenge</h3>
              <p>
                Agricultural markets can experience changing prices that affect
                farmers, buyers and other stakeholders. Understanding these
                movements is an important step towards better planning and
                informed decisions.
              </p>
            </div>

            <div className="project-detail-block">
              <h3>The project direction</h3>
              <p>
                RASS explored a digital approach to agricultural price
                monitoring and forecasting. The team worked with historical data
                and different forecasting methods to examine price trends and
                potential market movements.
              </p>
            </div>

            <div className="project-tech">
              <h3>Technology &amp; tools</h3>

              <div className="project-tech-list">
                {technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>

            <p className="project-collaboration">
              Developed as a collaborative academic project at the Adventist
              University of Central Africa.
            </p>
          </div>
        </motion.div>
      </section>

      {/* PROJECT EXPLORATION */}
      <section className="project-exploration section-wrap">
        <div className="exploration-heading">
          <div className="section-label">
            <span>02</span>
            <p>WHAT THE PROJECT EXPLORES</p>
          </div>

          <h2>
            More than technology.
            <br />
            <em>A practical perspective.</em>
          </h2>

          <p>
            The value of technology is not only in what it can do, but in the
            problems it can help people understand and solve.
          </p>
        </div>

        <div className="project-areas-grid">
          {projectAreas.map((area, index) => {
            const Icon = area.icon;

            return (
              <motion.article
                className="project-area-card"
                key={area.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
              >
                <div className="project-area-top">
                  <span>{area.number}</span>
                  <Icon size={30} strokeWidth={1.5} />
                </div>

                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* CLOSING */}
      <section className="projects-closing">
        <div className="projects-closing-inner">
          <p className="eyebrow">LOOKING AHEAD</p>

          <h2>
            This is only
            <br />
            <em>the beginning.</em>
          </h2>

          <p>
            I look forward to exploring new ideas, collaborating with thoughtful
            people and contributing to work that makes a meaningful difference.
          </p>

          <a href="/contact" className="projects-contact-link">
            Let's connect
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
    </motion.main>
  );
}

export default Projects;
