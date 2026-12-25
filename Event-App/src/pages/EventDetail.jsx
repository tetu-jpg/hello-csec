import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function EventDetail({ events }) {
  const { id } = useParams();
  const [rsvped, setRsvped] = useState(false);

  const event = events.find((item) => item.id === id);

  if (!event) {
    return (
      <main className="container page-section text-center">
        <p className="mono">ENTRY MISSING</p>
        <h1 className="detail-title serif">We could not find that event.</h1>
        <p className="detail-body">It may have been removed or the link might be mistyped.</p>
        <Link to="/" className="btn-ink mono">
          Back to Index
        </Link>
      </main>
    );
  }

  return (
    <main className="container page-section">
      <Link to="/" className="detail-back mono">
        ← Back to Index
      </Link>
      <p className="mono">
        {event.category} &nbsp;·&nbsp; {event.date} &nbsp;·&nbsp; {event.location}
      </p>
      <h1 className="detail-title serif">{event.title}</h1>
      <img src={event.image} alt={event.title} className="detail-hero-img" />
      <p className="detail-body">{event.description}</p>
      <button type="button" onClick={() => setRsvped(!rsvped)} className="btn-ink mono">
        {rsvped ? '✓ Spot Reserved' : 'Reserve a Seat'}
      </button>
    </main>
  );
}
