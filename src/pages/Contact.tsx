import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Send,
  Globe,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const contactEmail = "gretta01varria@gmail.com";
const whatsappNumber = "250791982355";

const linkedinUrl = "https://www.linkedin.com/in/gretta-varria-2045a8332/";

const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}`;

type FormStatus = "idle" | "sending" | "success" | "error";

function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("sending");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${contactEmail}`,
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        },
      );

      const result = await response.json();

      if (
        response.ok &&
        (result.success === true || result.success === "true")
      ) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <motion.main
      className="contact-page contact-atmosphere"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* ANIMATED BACKGROUND LIGHTS */}
      <div className="contact-glow contact-glow-one" />
      <div className="contact-glow contact-glow-two" />
      <div className="contact-glow contact-glow-three" />
      <div className="contact-grain" />

      <div className="contact-inner">
        {/* TOP HEADER */}
        <motion.div
          className="contact-topline"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="contact-brand">
            GV<span>.</span>
          </span>

          <span className="contact-top-label">LET'S CONNECT</span>
        </motion.div>

        <div className="contact-layout">
          {/* LEFT SIDE */}
          <motion.section
            className="contact-message"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            <p className="contact-eyebrow">
              <span />
              THE NEXT CHAPTER
            </p>

            <h1>
              Good ideas
              <br />
              begin with a
              <br />
              <em>conversation.</em>
            </h1>

            <p className="contact-intro">
              Some of the best opportunities begin with a simple hello. I'm open
              to meaningful conversations, professional opportunities,
              collaborations and new perspectives.
            </p>

            <div className="contact-location">
              <MapPin size={17} strokeWidth={1.5} />

              <div>
                <span>BASED IN</span>
                <p>Kigali, Rwanda</p>
              </div>
            </div>

            {/* CONTACT AND SOCIAL LINKS */}
            <div className="contact-socials">
              <a
                href="/"
                aria-label="Visit my portfolio website"
                title="Website"
              >
                <Globe size={17} />
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my LinkedIn profile"
                title="LinkedIn"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM3.56 9h3.56v11.452H3.56zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
                </svg>
              </a>

              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email me"
                title="Email"
              >
                <Mail size={17} />
              </a>

              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with me on WhatsApp"
                title="WhatsApp"
              >
                <MessageCircle size={17} />
              </a>
            </div>
          </motion.section>

          {/* RIGHT SIDE — GLASS CONTACT PANEL */}
          <motion.section
            className="contact-glass"
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
          >
            <div className="contact-glass-heading">
              <span className="contact-eyebrow">YOUR MESSAGE</span>

              <h2>
                Let's start <em>somewhere.</em>
              </h2>

              <p>I'd love to hear what you have in mind.</p>
            </div>

            {/* MESSAGE FORM */}
            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                type="hidden"
                name="_subject"
                value="New message from Gretta's portfolio"
              />

              <input type="hidden" name="_captcha" value="false" />

              <input type="hidden" name="_template" value="table" />

              <label>
                YOUR NAME
                <input
                  type="text"
                  name="name"
                  placeholder="How should I address you?"
                  required
                />
              </label>

              <label>
                EMAIL ADDRESS
                <input
                  type="email"
                  name="_replyto"
                  placeholder="Your email address"
                  required
                />
              </label>

              <label>
                WHAT'S ON YOUR MIND?
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Write me a little message..."
                  required
                />
              </label>

              <button
                type="submit"
                className="contact-submit"
                disabled={status === "sending"}
              >
                {status === "sending"
                  ? "Sending your message..."
                  : "Send a message"}

                <Send size={16} />
              </button>

              {/* SUCCESS FEEDBACK */}
              {status === "success" && (
                <motion.div
                  className="contact-form-feedback contact-form-success"
                  role="status"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <CheckCircle2 size={23} />

                  <div>
                    <strong>Thank you for reaching out!</strong>

                    <p>
                      Your message has been submitted successfully. I truly
                      appreciate you taking the time to connect. I'll look
                      forward to getting back to you.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* ERROR FEEDBACK */}
              {status === "error" && (
                <motion.div
                  className="contact-form-feedback contact-form-error"
                  role="alert"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <AlertCircle size={23} />

                  <div>
                    <strong>We couldn't send your message.</strong>

                    <p>
                      Please try again in a moment, or reach me directly through
                      email or WhatsApp.
                    </p>
                  </div>
                </motion.div>
              )}
            </form>

            <a
              href={gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-direct-email"
            >
              <Mail size={15} />
              Or reach me directly by email
              <ArrowUpRight size={15} />
            </a>
          </motion.section>
        </div>

        {/* BOTTOM FOOTER */}
        <motion.footer
          className="contact-bottom"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          <span>WITH PURPOSE AND CURIOSITY</span>
          <span>STILL BECOMING. STILL BUILDING.</span>
        </motion.footer>
      </div>
    </motion.main>
  );
}

export default Contact;
