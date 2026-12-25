// src/pages/NotFound.jsx
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="container page-section text-center">
      <p className="mono">404 — PAGE UNLISTED</p>
      <h1 className="form-heading serif">This page is not in the current issue.</h1>
      <Link to="/" className="btn-ink mono">
        Return to Index
      </Link>
    </main>
  );
}
