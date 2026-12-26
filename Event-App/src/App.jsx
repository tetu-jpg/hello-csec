import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { INITIAL_EVENTS } from './data/events';
import Navbar from './components/Navbar';
import EventList from './pages/EventList';
import EventDetail from './pages/EventDetail';
import CreateEvent from './pages/CreateEvent';
import About from './pages/About';
import NotFound from './pages/NotFound';

export default function App() {
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState('loading');

  function loadEvents() {
    setStatus('loading');
    const timer = setTimeout(() => {
      setEvents(INITIAL_EVENTS);
      setStatus('ready');
    }, 400);
    return () => clearTimeout(timer);
  }

  useEffect(() => {
    const cleanup = loadEvents();
    return cleanup;
  }, []);

  function handleAddEvent(newEvent) {
    setEvents((prev) => [newEvent, ...prev]);
    setStatus('ready');
  }

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <EventList
              events={events}
              status={status}
              onReload={loadEvents}
              onSimulateError={() => setStatus('error')}
              onSimulateEmpty={() => {
                setEvents([]);
                setStatus('ready');
              }}
            />
          }
        />
        <Route path="/events/:id" element={<EventDetail events={events} />} />
        <Route path="/create" element={<CreateEvent onAddEvent={handleAddEvent} />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
