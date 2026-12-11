import { useEffect } from "react";
import { useLocation } from "react-router";

const SITE_URL = "https://cheovermeyer.com";
const DEFAULT_DESCRIPTION =
  "Che Overmeyer — full-stack software developer specialising in React, Next.js, TypeScript and Django. Explore featured projects, experience and contact details.";

type PageMeta = {
  title: string;
  description: string;
  indexable?: boolean;
};

const pages: Record<string, PageMeta> = {
  "/": {
    title: "Che Overmeyer | Full-stack Software Developer",
    description:
      "Portfolio of Che Overmeyer — full-stack developer and instructor building scalable web apps with React, Next.js, TypeScript, Python and Django. See projects and experience.",
  },
  "/projects": {
    title: "Projects | Che Overmeyer",
    description:
      "Selected work by Che Overmeyer: Platybooks (invoicing and sales CRM SaaS), Mateq.ai (marketing analytics), ZapRead and Recipe Rush.",
  },
  "/checkout": {
    title: "Checkout UI demo | Che Overmeyer",
    description: "A front-end checkout and payment form demo built by Che Overmeyer.",
    indexable: false,
  },
  "/countdown-timer": {
    title: "Countdown timer demo | Che Overmeyer",
    description: "A countdown timer UI demo built by Che Overmeyer.",
    indexable: false,
  },
  "/tictactoe": {
    title: "Tic-tac-toe game demo | Che Overmeyer",
    description: "A browser tic-tac-toe game built by Che Overmeyer.",
    indexable: false,
  },
};

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function setCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

const Seo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalized = pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
    const page = pages[normalized];
    const title = page?.title ?? "Page not found | Che Overmeyer";
    const description = page?.description ?? DEFAULT_DESCRIPTION;
    const indexable = page ? page.indexable !== false : false;
    const canonical = `${SITE_URL}${normalized === "/" ? "/" : normalized}`;

    document.title = title;
    setMeta("name", "description", description);
    setMeta("name", "robots", indexable ? "index, follow, max-image-preview:large" : "noindex, follow");
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonical);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:url", canonical);
    setCanonical(canonical);
  }, [pathname]);

  return null;
};

export default Seo;
