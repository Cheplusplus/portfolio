import { ArrowUpRight } from "lucide-react";
import Card from "@/components/Card/Card";

type Project = {
  name: string;
  status: "live" | "shelved" | "team";
  statusLabel: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
  href?: string;
};

const projects: Project[] = [
  {
    name: "Platybooks",
    status: "live",
    statusLabel: "Live",
    description:
      "Platybooks (formerly Invoiceer) is a multi-tenant invoicing and sales CRM built for South African businesses — quotes and invoices with PDF templates, saved clients, hosted payment links via Paystack, and automations that email documents, schedule sends, and chase overdue accounts on their own. It's my centre-piece project: React, TypeScript and Tailwind on the front end, Supabase (Postgres, RLS, Edge Functions) on the back, plus a companion mobile app.",
    tags: ["React", "TypeScript", "Supabase", "Paystack", "Tailwind"],
    image: "/media/platybooks.webp",
    imageAlt: "Platybooks invoicing and sales CRM dashboard",
    href: "https://platybooks.com",
  },
  {
    name: "Mateq.ai",
    status: "live",
    statusLabel: "Live",
    description:
      "Mateq.ai is a performance-marketing platform that analyses Google and Meta ad data, pinpoints where budget is being wasted, and turns that into concrete, reversible optimisations with every change traceable. I worked as a developer on the project.",
    tags: ["React", "TypeScript", "Supabase", "GTM", "Analytics"],
    image: "/media/mateq.webp",
    imageAlt: "Mateq.ai marketing analytics dashboard",
    href: "https://mateq.ai",
  },
  {
    name: "ZapRead",
    status: "shelved",
    statusLabel: "Shelved",
    description:
      "ZapRead is an AI-powered reading practice tool that helps you improve your comprehension with interactive challenges. Whether you're reading academic texts, programming docs, or general content, ZapRead turns reading into an active, skill-building experience — personalized, trackable, and fun.",
    tags: ["React", "AI", "PWA"],
    image: "/media/zapread.webp",
    imageAlt: "ZapRead AI reading practice app",
  },
  {
    name: "Recipe Rush",
    status: "team",
    statusLabel: "Team lead",
    description:
      "Recipe Rush is a full-stack recipe book app built by my students, featuring login/authentication, voice commands, text-to-speech, advanced search and sort, a shopping cart, favorites, and full PWA support. As team lead and mentor, I guided them through the entire development process — from planning and feature design to debugging and deployment — helping them grow their skills while bringing the project to life.",
    tags: ["Next.js", "PWA", "Mentoring"],
    image: "/media/recipe.webp",
    imageAlt: "Recipe Rush recipe app built by students",
    imagePosition: "center top",
  },
];

const Projects = () => {
  return (
    <section>
      <header className="projects-hero">
        <span className="eyebrow">Selected work</span>
        <h1>Projects</h1>
        <p>A mix of products I&apos;ve built, shipped, and helped other developers bring to life — from production SaaS to team-led builds.</p>
      </header>
      <div id="projects_page_container">
        {projects.map((project, index) => (
          <Card key={project.name} isLeft={index % 2 === 0} isRow isCenter>
            <div className="flex-grow">
              <div className="project-meta">
                <span className={`status ${project.status}`}>{project.statusLabel}</span>
              </div>
              {project.href ? (
                <a href={project.href} target="_blank" rel="noopener noreferrer">
                  <h2 className="heading">{project.name}</h2>
                </a>
              ) : (
                <h2 className="heading">{project.name}</h2>
              )}
              <p className="project-desc">{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span className="project-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              {project.href && (
                <a className="project-link" href={project.href} target="_blank" rel="noopener noreferrer">
                  Visit site <ArrowUpRight size={15} />
                </a>
              )}
            </div>
            <div className="project-media">
              <img
                src={project.image}
                alt={project.imageAlt}
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: project.imagePosition ?? "left top" }}
              />
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Projects;
