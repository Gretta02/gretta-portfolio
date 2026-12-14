import { motion } from "framer-motion";
import { ArrowRight, Music2, BookOpen, Users, Gamepad2 } from "lucide-react";
import { Link } from "react-router-dom";

function About() {
  const hobbies = [
    {
      icon: Music2,
      title: "Music & dancing",
      description:
        "Music is one of my favourite ways to unwind, express myself and enjoy the moment.",
    },
    {
      icon: BookOpen,
      title: "Reading & ideas",
      description:
        "I enjoy learning, discovering new perspectives and exploring ideas that challenge me to think differently.",
    },
    {
      icon: Users,
      title: "Meaningful connections",
      description:
        "Good conversations, genuine friendships and time spent with people I care about mean a lot to me.",
    },
    {
      icon: Gamepad2,
      title: "Games & a little fun",
      description:
        "I appreciate playful moments, friendly competition and making room for fun in everyday life.",
    },
  ];

  return (
    <motion.main
      className="about-page"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      {/* INTRODUCTION */}
      <section className="about-introduction section-wrap">
        <div className="about-page-content">
          <div className="section-label">
            <span>01</span>
            <span>GET TO KNOW ME</span>
          </div>

          <p className="eyebrow">BEYOND THE PROFESSIONAL SIDE</p>

          <h1>
            Curious by nature.
            <br />
            <em>Purpose-driven by choice.</em>
          </h1>

          <p className="section-description">
            I'm Gretta Varria, a Software Engineering graduate from the
            Adventist University of Central Africa in Rwanda. My journey so far
            has been shaped by curiosity, learning and a growing appreciation
            for the role technology can play in everyday life.
          </p>

          <p className="section-description">
            I'm naturally interested in people, ideas and opportunities for
            growth. I enjoy exchanging perspectives, bringing people together
            and exploring how a simple idea can develop into something
            meaningful.
          </p>

          <p className="section-description">
            My interests extend beyond software development into business,
            project management, analysis and leadership. I am particularly drawn
            to spaces where technology and people meet to solve practical
            challenges and create better opportunities.
          </p>

          <p className="section-description">
            I believe in becoming a woman who is independent yet humble,
            ambitious yet grounded, and confident enough to keep learning. My
            faith reminds me of what matters, while my curiosity encourages me
            to keep growing.
          </p>

          <Link to="/projects" className="underlined-link">
            Explore my projects <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* PERSONAL SIDE */}
      <section className="about-hobbies section-wrap">
        <div className="section-label">
          <span>02</span>
          <span>OUTSIDE THE WORK</span>
        </div>

        <div className="about-hobbies-heading">
          <div className="about-hobbies-intro">
            <p className="eyebrow">THE PERSON BEHIND THE WORK</p>

            <h2>
              A little more
              <br />
              <em>of who I am.</em>
            </h2>

            <p>
              I believe there is more to a person than their qualifications or
              professional ambitions. I enjoy the little things that bring
              balance to life: music, laughter, good company and moments that
              allow me to simply be myself.
            </p>

            {/* GRADUATION PHOTO */}
            <div className="about-extra-photo">
              <img
                src="/graduation-optimized.webp"
                alt="Gretta celebrating her graduation"
              />

              <span>A milestone worth remembering · 2026</span>
            </div>
          </div>

          {/* DEGREE PHOTO */}
          <div className="degree-photo-space">
            <img
              src="/degree.jpg"
              alt="Gretta's Software Engineering degree certificate"
            />

            <span>BSc IN SOFTWARE ENGINEERING · 2026</span>
          </div>
        </div>

        {/* HOBBIES */}
        <div className="about-hobbies-grid">
          {hobbies.map((hobby, index) => {
            const Icon = hobby.icon;

            return (
              <motion.article
                className="about-hobby-card"
                key={hobby.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Icon size={23} strokeWidth={1.5} />
                <span>0{index + 1}</span>
                <h3>{hobby.title}</h3>
                <p>{hobby.description}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* PERSONAL VALUES */}
      <section className="about-beliefs section-wrap">
        <div className="section-label light-label">
          <span>03</span>
          <span>WHAT KEEPS ME GROUNDED</span>
        </div>

        <div className="belief-content">
          <p className="eyebrow">A REMINDER I LIVE BY</p>

          <h2>
            Believe in yourself.
            <br />
            Work hard. Pray.
            <br />
            <em>Celebrate how far you've come.</em>
          </h2>

          <span className="belief-signature">— Gretta Varria</span>
        </div>
      </section>

      {/* PERSONAL GROWTH */}
      <section className="about-growth section-wrap">
        <div className="section-label">
          <span>04</span>
          <span>THE PERSON I'M BECOMING</span>
        </div>

        <div className="growth-heading">
          <p className="eyebrow">ALWAYS EVOLVING</p>
          <h2>
            What I'm
            <br />
            <em>growing towards.</em>
          </h2>
          <p>
            I know that becoming the person I envision takes time. These are
            some of the things I want my journey to reflect.
          </p>
        </div>

        <div className="growth-grid">
          <article className="growth-item">
            <span>01</span>
            <h3>A wider perspective</h3>
            <p>
              Staying curious, open-minded and willing to learn from people,
              experiences and the world around me.
            </p>
          </article>

          <article className="growth-item">
            <span>02</span>
            <h3>Meaningful impact</h3>
            <p>
              Using my knowledge, skills and opportunities to contribute to
              solutions that improve lives and create possibilities.
            </p>
          </article>

          <article className="growth-item">
            <span>03</span>
            <h3>A life of purpose</h3>
            <p>
              Building a future that reflects faith, independence, integrity and
              the courage to pursue meaningful ambitions.
            </p>
          </article>
        </div>
      </section>

      {/* AMBITION */}
      <section className="about-ambition section-wrap">
        <div className="section-label">
          <span>05</span>
          <span>THE BIGGER PICTURE</span>
        </div>

        <p className="eyebrow">A JOURNEY WITH PURPOSE</p>

        <h2>
          Success means more
          <br />
          when it <em>means something.</em>
        </h2>

        <p>
          I aspire to build a life and career that go beyond personal
          achievements. I want to be part of meaningful work, contribute to the
          growth of my community and help create opportunities for others,
          especially those who may not always have access to them.
        </p>

        <p>
          I hope to grow into a woman whose journey encourages others to believe
          in their own potential. One day, I want to look back with gratitude,
          knowing that I stayed true to myself, kept growing and made a
          difference along the way.
        </p>
      </section>
    </motion.main>
  );
}

export default About;
