import { Link } from "react-router";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import Card from "../Card/Card";
import styles from "./profile.module.css";

const tech = [
  { src: "/media/tech/typescript.webp", label: "TypeScript" },
  { src: "/media/tech/express.webp", label: "Express" },
  { src: "/media/tech/nextjs.webp", label: "Next.js" },
  { src: "/media/tech/react.webp", label: "React" },
  { src: "/media/tech/python.webp", label: "Python" },
  { src: "/media/tech/django.webp", label: "Django" },
  { src: "/media/tech/css3.webp", label: "CSS3" },
  { src: "/media/tech/figma.webp", label: "Figma" },
  { src: "/media/tech/vite.webp", label: "Vite" },
  { src: "/media/tech/postgresql.webp", label: "PostgreSQL" },
  { src: "/media/tech/git.webp", label: "Git" },
  { src: "/media/tech/linux.webp", label: "Linux" },
];

const experience = [
  {
    company: "Mateq.ai",
    role: "Founding Engineer",
    tags: ["React", "Vite", "Supabase", "Postgres", "GTM"],
    bullets: [
      "Served as a primary engineer architecting, developing, and launching the Mateq.ai platform, delivering a production-ready SaaS product with a lean development team.",
      "Pioneered AI-driven development workflows that dramatically increased engineering output, enabling enterprise-grade feature delivery with minimal resources.",
      "Led the design and implementation of the full-stack architecture, spanning user-facing interfaces (React, Vite), backend services (Supabase), integrations (GTM), and data infrastructure (Postgres).",
      "Built scalable, maintainable systems and development processes supporting rapid iteration, continuous deployment, and ongoing product growth.",
    ],
  },
  {
    company: "TPC Performance Centre",
    role: "Front-end Developer",
    tags: ["React", "Firebase", "Payments"],
    bullets: [
      "Developed and maintained dynamic front-end features using React and JavaScript, ensuring responsive and intuitive user experiences.",
      "Built and deployed serverless back-end functions using Firebase, optimizing performance and scalability.",
      "Designed and implemented the company's payment gateway and accounts management system, enabling secure transactions and automated billing.",
      "Integrated and managed cloud databases supporting the platform's core services.",
    ],
  },
  {
    company: "Freelance",
    role: "Full-stack Developer & Consultant",
    tags: ["Next.js", "TypeScript", "Django", "Supabase", "Postgres"],
    bullets: [
      "Worked as a full-stack developer and technical consultant, scoping, building, and launching small-scale web apps end-to-end from requirements through post-launch maintenance.",
      "Built responsive front-ends in React, Next.js, and TypeScript, applying SSR and SEO fundamentals to boost search visibility.",
      "Delivered back-ends on Postgres and Supabase (auth, serverless functions) and Django REST APIs for heavier server-side logic, plus third-party integrations including payment gateways and transactional email.",
      "Independently designed and built platybooks.com, an invoicing and CRM SaaS with live card payment processing.",
      "Handled direct client liaison: scoping, quoting, and managing change requests for non-technical stakeholders.",
    ],
  },
  {
    company: "Codespace Academy",
    role: "Lead Coach & Mentor",
    tags: ["Next.js", "Mentoring", "CI/CD"],
    bullets: [
      "Led and mentored development teams, guiding students through real-world projects like building e-commerce stores with Next.js and modern web stacks.",
      "Designed and delivered technical course content, covering topics such as full-stack development, software architecture, and best coding practices.",
      "Conducted technical interviews and assessments to evaluate student readiness, giving actionable feedback to help them grow into professional developers.",
      "Introduced students to CI/CD pipelines and DevOps fundamentals, helping them understand the full software lifecycle beyond just writing code.",
      "Managed and supported a team of coaches, fostering collaboration, improving teaching standards, and ensuring a high-quality learning experience for all students.",
    ],
  },
  {
    company: "Skillademia",
    role: "Technical Content Producer",
    tags: ["Course Design", "Technical Writing"],
    bullets: [
      "Produced and recorded programming course content, making complex technical topics accessible for learners of all levels.",
      "Created educational resources like slide decks, coding examples, and quizzes to reinforce learning and improve course engagement.",
      "Wrote clear, concise technical scripts, ensuring explanations were accurate, beginner-friendly, and aligned with industry standards.",
      "Researched and incorporated current tech trends, keeping course material up-to-date with evolving tools and best practices.",
      "Worked independently to manage project timelines and deliverables, maintaining high-quality production standards while meeting deadlines.",
    ],
  },
];

const Container = () => {
  return (
    <div className={styles.profile_container}>
      <Card>
        <div className={styles.hero}>
          <div className={styles.avatar_col}>
            <img
              className={styles.avatar}
              src="/avatar.webp"
              alt="Portrait of Che Overmeyer"
              width={315}
              height={332}
              fetchPriority="high"
            />
            <div className={styles.socials}>
              <a
                className={styles.social_link}
                target="_blank"
                rel="me noopener noreferrer"
                href="https://www.linkedin.com/in/che-overmeyer-1632a394/"
                aria-label="Che Overmeyer on LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a
                className={styles.social_link}
                target="_blank"
                rel="me noopener noreferrer"
                href="https://github.com/Cheplusplus"
                aria-label="Che Overmeyer on GitHub"
              >
                <Github size={17} />
              </a>
              <a className={styles.social_link} href="mailto:chephoto@rocketmail.com" aria-label="Email Che Overmeyer">
                <Mail size={17} />
              </a>
            </div>
          </div>
          <div className={styles.hero_body}>
            <span className="eyebrow">Full-stack developer · Instructor</span>
            <h1 className={styles.name}>Che Overmeyer</h1>
            <p className={styles.role_line}>
              Full-stack web developer and instructor specialising in JavaScript, Python, and modern frameworks like Next.js and Django. I build scalable applications, lead development teams, and create technical content focused on clean code, great UX, and
              real-world problem-solving.
            </p>
            <div className={styles.cta_row}>
              <Link to="/projects" className={styles.btn_primary}>
                View projects <ArrowUpRight size={16} />
              </Link>
              <a href="mailto:chephoto@rocketmail.com" className={styles.btn_ghost}>
                <Mail size={16} /> Get in touch
              </a>
            </div>
            <div className={styles.chips} aria-label="Core skills">
              <span className={styles.chip}>JavaScript</span>
              <span className={styles.chip}>TypeScript</span>
              <span className={styles.chip}>Python</span>
              <span className={styles.chip}>React</span>
              <span className={styles.chip}>Next.js</span>
              <span className={styles.chip}>Django</span>
            </div>
          </div>
        </div>
      </Card>

      <Card isLeft>
        <div className={styles.section_head}>
          <h2 className={styles.h2}>Preferred tech</h2>
          <span className={styles.section_note}>Tools I reach for daily</span>
        </div>
        <div className={styles.tech_grid}>
          {tech.map((item) => (
            <div className={styles.tech_item} key={item.label}>
              <img src={item.src} alt="" width={30} height={30} loading="lazy" />
              <span className={styles.tech_label}>{item.label}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <div className={styles.section_head}>
          <h2 className={styles.h2}>Experience</h2>
          <span className={styles.section_note}>Where I&apos;ve built, shipped and taught</span>
        </div>
        <ol className={styles.timeline}>
          {experience.map((job) => (
            <li className={styles.timeline_item} key={job.company}>
              <div className={styles.timeline_head}>
                <h3 className={styles.company}>{job.company}</h3>
                <span className={styles.role}>{job.role}</span>
              </div>
              <ul className={styles.bullets}>
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className={styles.tags}>
                {job.tags.map((tag) => (
                  <span className={styles.chip} key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
};

export default Container;
