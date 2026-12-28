
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>
        Sorry, the page you're looking for
        doesn't exist or may have been moved.
      </p>
      <Link to="/">Return to Homepage</Link>
    </main>
  );
}
