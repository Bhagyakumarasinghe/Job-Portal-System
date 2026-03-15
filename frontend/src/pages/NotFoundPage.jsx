import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <main className="container section">
      <h1>Page not found</h1>
      <p>The page you requested does not exist.</p>
      <Link to="/jobs" className="btn btn-primary">
        Back to jobs
      </Link>
    </main>
  );
};

export default NotFoundPage;
