import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <main className="container py-5 text-center">
      <div className="py-5">
        <span className="section-label">404 ERROR</span>
        <h1 className="section-title mt-3">Page not found</h1>
        <p className="text-muted mb-4">The page you requested does not exist or may have moved.</p>
        <Link to="/" className="btn apply-btn py-3 px-4">
          <ArrowLeft className="me-2" size={16} aria-hidden="true" /> Return Home
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
