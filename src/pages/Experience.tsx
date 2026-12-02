import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  ArrowUpRight,
  Download,
  Users,
  ClipboardList,
  Laptop,
  Lightbulb,
} from "lucide-react";

const experiences = [
  {
    number: "01",
    period: "SEP — OCT 2025",
    type: "TECHNICAL EXPERIENCE",
    title: "IT Intern",
    organisation: "Fluxify Ltd",
    location: "Kigali, Rwanda",
    description:
      "My introduction to practical IT operations gave me the opportunity to work directly with digital platforms and user support. I helped resolve access issues, configure software and support the everyday technical needs of users.",
    contributions: [
      "Assisted with account creation, login and application access",
      "Supported software installation, configuration and updates",
      "Helped configure Microsoft Outlook and troubleshoot user issues",
      "Contributed to testing, monitoring, documentation and data backups",
    ],
    tags: ["IT Support", "Platform Operations", "Troubleshooting"],
  },
  {
    number: "02",
    period: "NOV 2024 — PRESENT",
    type: "OPERATIONS & CLIENT SERVICES",
    title: "Office Manager · Part-Time",
    organisation: "Solid Minds Counselling Clinic",
    location: "Kigali, Rwanda",
    description:
      "Working in a client-centred environment has given me practical experience in keeping daily operations organised while supporting communication between clients and the clinic team.",
    contributions: [
      "Coordinate appointments, reception and daily office activities",
      "Respond to client enquiries and support effective communication",
      "Maintain confidential client information and administrative records",
      "Assist with payments and general office administration",
    ],
    tags: ["Office Operations", "Client Relations", "Coordination"],
  },
];

const capabilities = [
  {
    icon: Users,
    title: "Working with people",
    description:
      "Communicating with clients, responding to enquiries and helping create a welcoming, organised experience.",
  },
  {
    icon: ClipboardList,
    title: "Keeping things organised",
    description:
      "Supporting schedules, records, administrative processes and the details that keep daily work moving.",
  },
  {
    icon: Laptop,
    title: "Supporting digital work",
    description:
      "Helping users navigate platforms, resolve access issues and work through everyday technical challenges.",
  },
  {
    icon: Lightbulb,
    title: "Learning through experience",
    description:
      "Approaching unfamiliar tasks with curiosity, adapting to different responsibilities and building practical knowledge.",
  },
];

function Experience() {
  return (
    <motion.main
      className="journey-page"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65 }}
    >
      <section className="journey-hero">
        <div className="journey-hero-inner">
          <div className="section-label">
            <span>03</span>
            <p>PROFESSIONAL JOURNEY</p>
          </div>

          <p className="eyebrow">EXPERIENCE & CONTRIBUTION</p>

          <h1>
            More than a job title.
            <br />
            <em>A growing body of experience.</em>
          </h1>

          <p className="journey-hero-description">
            Every workplace has taught me something different about
            responsibility, people and problem-solving. These experiences
            continue to shape how I approach work and the value I hope to bring
            to the teams I become part of.
          </p>

          <div className="journey-hero-bottom">
            <span>PEOPLE · OPERATIONS · TECHNOLOGY</span>
            <span>01 — 02</span>
          </div>
        </div>
      </section>

      <section className="journey-experience section-wrap">
        <div className="journey-section-intro">
          <p className="eyebrow">THE WORK BEHIND THE EXPERIENCE</p>
          <h2>
            Where I've
            <br />
            <em>made a contribution.</em>
          </h2>
          <p>
            Different responsibilities and environments, each offering
            opportunities to learn, support others and take ownership of the
            work at hand.
          </p>
        </div>

        <div className="journey-timeline">
          {experiences.map((item, index) => (
            <motion.article
              className="journey-entry"
              key={item.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
            >
              <div className="journey-entry-marker">
                <span>{item.number}</span>
                <BriefcaseBusiness size={21} strokeWidth={1.4} />
              </div>

              <div className="journey-entry-card">
                <div className="journey-entry-top">
                  <span className="eyebrow">{item.type}</span>
                  <span className="journey-period">{item.period}</span>
                </div>

                <h3>{item.title}</h3>

                <p className="journey-organisation">
                  {item.organisation}
                  <span> · {item.location}</span>
                </p>

                <p className="journey-entry-description">{item.description}</p>

                <div className="journey-contributions">
                  <h4>WHAT I CONTRIBUTED</h4>
                  <ul>
                    {item.contributions.map((contribution) => (
                      <li key={contribution}>{contribution}</li>
                    ))}
                  </ul>
                </div>

                <div className="journey-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="journey-capabilities">
        <div className="journey-capabilities-inner">
          <div className="journey-section-intro">
            <p className="eyebrow">WHAT I BRING TO THE TABLE</p>
            <h2>
              The value behind
              <br />
              <em>the experience.</em>
            </h2>
            <p>
              Beyond specific job responsibilities, my experience has helped me
              develop a practical understanding of how people, processes and
              technology come together in a working environment.
            </p>
          </div>

          <div className="journey-capability-grid">
            {capabilities.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  className="journey-capability-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <span className="journey-capability-number">
                    0{index + 1}
                  </span>
                  <Icon size={25} strokeWidth={1.4} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="journey-approach section-wrap">
        <div className="journey-approach-inner">
          <p className="eyebrow">A PERSONAL APPROACH TO WORK</p>
          <h2>
            Thoughtful in how I work.
            <br />
            <em>Intentional in what I contribute.</em>
          </h2>
          <p>
            I value clear communication, respect for responsibilities and the
            willingness to learn. I believe good work is not only about
            completing tasks, but also about being dependable, considering the
            people involved and paying attention to the details.
          </p>
        </div>
      </section>

      <section className="journey-download">
        <div className="journey-download-inner">
          <div>
            <p className="eyebrow">FOR A CLOSER LOOK</p>
            <h2>
              My experience,
              <br />
              <em>on paper.</em>
            </h2>
            <p>
              For a complete overview of my education, experience and
              qualifications, you can explore my CV.
            </p>
          </div>

          <a
            href="/Gretta-Varria-CV.pdf"
            download
            className="journey-download-link"
          >
            <Download size={18} />
            Download my CV
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
    </motion.main>
  );
}

export default Experience;
