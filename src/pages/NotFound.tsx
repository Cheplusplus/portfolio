import { Link } from "react-router";
import Card from "@/components/Card/Card";

const NotFound = () => {
  return (
    <section>
      <header className="projects-hero">
        <span className="eyebrow">404</span>
        <h1>Page not found</h1>
        <p>The page you were looking for doesn&apos;t exist or has moved. Let&apos;s get you back on track.</p>
      </header>
      <Card>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link to="/" className="btn-primary">
            Back home
          </Link>
          <Link to="/projects" className="btn-secondary">
            View projects
          </Link>
        </div>
      </Card>
    </section>
  );
};

export default NotFound;
