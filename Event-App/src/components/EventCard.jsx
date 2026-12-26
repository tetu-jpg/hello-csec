import { Link } from 'react-router-dom';

export default function EventCard({ event, index }) {
  const entryNumber = String(index + 1).padStart(2, '0');

  return (
    <Link to={`/events/${event.id}`} className="event-card">
      <div className="card-top-meta mono">
        <span>NO. {entryNumber}</span>
        <span>{event.category}</span>
      </div>

      <div className="card-image-wrap">
        <img src={event.image} alt={event.title} className="card-image" />
      </div>

      <p className="card-submeta mono">
        {event.date} &nbsp;·&nbsp; {event.location}
      </p>
      <h2 className="card-title serif">{event.title}</h2>
      <p className="card-summary">{event.summary}</p>

      <div className="card-footer mono">DETAILS ↗</div>
    </Link>
  );
}
