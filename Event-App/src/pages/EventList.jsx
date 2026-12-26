import { Link } from 'react-router-dom';
import EventCard from '../components/EventCard';

export default function EventList({
  events,
  status,
  onReload,
  onSimulateError,
  onSimulateEmpty
}) {
  return (
    <main className="container">
      <section className="hero">
        <div>
          
          <h1 className="hero-title serif">
            The Winter <span className="italic">Agenda</span>
          </h1>
        </div>

        <Link to="/create" className="btn-ink mono">
          + CREATE EVENT
        </Link>
      </section>

      <div className="toolbar">
        <span className="mono">
          {status === 'ready' ? `${events.length} SCHEDULED GATHERINGS` : 'WINTER ISSUE ARCHIVE'}
        </span>
        <div className="toolbar-actions">
          <button type="button" onClick={onReload} className="btn-outline mono">
            Reload
          </button>
          <button type="button" onClick={onSimulateError} className="btn-outline mono">
            Error
          </button>
          <button type="button" onClick={onSimulateEmpty} className="btn-outline mono">
            Empty
          </button>
        </div>
      </div>

      {status === 'loading' && (
        <div className="state-box">
          <p className="mono">Loading Winter Issue...</p>
        </div>
      )}

      {status === 'error' && (
        <div className="state-box">
          <p className="state-heading serif">Unable to load the current issue.</p>
          <button type="button" onClick={onReload} className="btn-ink mono">
            Retry
          </button>
        </div>
      )}

      {status === 'ready' && events.length === 0 && (
        <div className="state-box">
          <p className="state-heading serif">No gatherings listed in this edition.</p>
          <Link to="/create" className="btn-ink mono">
            + Create First Event
          </Link>
        </div>
      )}

      {status === 'ready' && events.length > 0 && (
        <section className="event-grid">
          {events.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </section>
      )}
    </main>
  );
}
