import { useState, useEffect } from "react";
import "./App.css";

// ---- Edit your content here ----
const PROFILE = {
  name: "Kishor Shahi",
  title: "Junior Full Stack Developer",
  intro:
    "Junior full stack developer and BCA student. I build web apps with React, Node.js, Express and MongoDB, and I have just launched my first full stack project with user accounts and a live database. Alongside my studies I work as an Education Officer in robotics, where I explain technical ideas in simple words. I am looking for an internship next semester where I can learn from an experienced team and ship real features.",
  email: "kristalshahi32@gmail.com",
  phone: "9742812657",
  github: "https://github.com/student-kishorhub",
  linkedin: "https://www.linkedin.com/in/kishor-shahi-43b827280/",
  resume: "/resume.pdf",
};

const SKILLS = [
  { group: "Frontend", items: ["HTML", "CSS", "JavaScript", "React"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "JWT authentication"] },
  { group: "Database", items: ["MongoDB", "Mongoose"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Vercel", "Render"] },
];

const PROJECTS = [
  {
    name: "Task Tracker with Login",
    status: "Live",
    summary:
      "A full stack task manager. People sign up and log in, and each user only sees their own tasks. Passwords are hashed and sessions use JWT tokens.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    live: "https://task-tracker-pied-phi.vercel.app",
    code: "https://github.com/student-kishorhub/task-tracker",
  },
  {
    name: "Weather Dashboard",
    status: "In progress",
    summary:
      "Search any city and see current weather and a 5-day forecast, with clear loading and error states.",
    stack: ["React", "REST API", "CSS"],
    live: "",
    code: "",
  },{
    name: "Health & Awareness – HFMidMate",
    status: "Completed",
    summary:
      "A collaborative health-awareness project combining a web interface, QR-based pairing, and hardware integration. My main contribution was hardware development and integration.",
    stack: ["HTML", "CSS", "JavaScript", "Hardware Integration"],
    live: "",
    code: "https://github.com/student-kishorhub/HFMidMate",
  },
];
// --------------------------------

export default function App() {
  const [theme, setTheme] = useState(() =>
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <>
      <header className="bar">
        <a className="brand" href="#top">
          {PROFILE.name}
        </a>
        <nav aria-label="Main">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <button
            className="toggle"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <img className="photo" src="/photo.jpg" alt="Photo of Kishor Shahi" width="144" height="144" />
          <h1>{PROFILE.name}</h1>
          <p className="role">{PROFILE.title}</p>
          <p className="intro">{PROFILE.intro}</p>
          <div className="actions">
            <a className="btn primary" href={PROFILE.resume} download>
              Download resume
            </a>
            <a className="btn" href={PROFILE.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="btn" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="projects">
            {PROJECTS.map((p) => (
              <article className="project" key={p.name}>
                <div className="project-head">
                  <h3>{p.name}</h3>
                  <span className="status">{p.status}</span>
                </div>
                <p>{p.summary}</p>
                <ul className="tags">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <div className="links">
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer">
                      Live demo
                    </a>
                  )}
                  {p.code && (
                    <a href={p.code} target="_blank" rel="noreferrer">
                      Source code
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <dl className="skills">
            {SKILLS.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="about">
          <h2>About</h2>
          <p className="prose">
            I'm a third-year BCA student focused on web development. I enjoy
            taking a feature from an empty file to something people can use:
            the database, the API, and the screen in front of them. I'm looking
            for an internship where I can learn from a team and ship real work.
          </p>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p className="prose">
            The fastest way to reach me is email or phone.
          </p>
          <ul className="contact">
            <li>
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </li>
            <li>
              <a href={`tel:${PROFILE.phone}`}>{PROFILE.phone}</a>
            </li>
          </ul>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {PROFILE.name}</footer>
    </>
  );
}
