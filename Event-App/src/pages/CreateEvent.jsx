import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function CreateEvent({ onAddEvent }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    date: '',
    location: '',
    category: 'TALK',
    summary: ''
  });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function validate() {
    const nextErrors = {};
    if (!form.title.trim()) nextErrors.title = 'Event title is required.';
    if (!form.date.trim()) nextErrors.date = 'Date is required (e.g., FEB 20, 2027).';
    if (!form.location.trim()) nextErrors.location = 'Location is required.';
    if (form.summary.trim().length < 10) {
      nextErrors.summary = 'Please enter at least 10 characters.';
    }
    return nextErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onAddEvent({
      id: Date.now().toString(),
      title: form.title.trim(),
      date: form.date.trim().toUpperCase(),
      location: form.location.trim().toUpperCase(),
      category: form.category,
      summary: form.summary.trim(),
      description: form.summary.trim(),
      image: 'https://unsplash.com'
    });

    navigate('/');
  }

  return (
    <main className="container page-section">
      <p className="mono">NEW SUBMISSION</p>
      <h1 className="form-heading serif">
        Publish an <span className="italic">Event</span>
      </h1>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="title" className="form-label mono">
            Title *
          </label>
          <input
            id="title"
            name="title"
            value={form.title}
            onChange={handleChange}
            className="form-input"
          />
          {errors.title && <p className="form-error">{errors.title}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="category" className="form-label mono">
            Category *
          </label>
          <select
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
            className="form-select"
          >
            <option value="TALK">TALK</option>
            <option value="WORKSHOP">WORKSHOP</option>
            <option value="SCREENING">SCREENING</option>
            <option value="SALON">SALON</option>
            <option value="EXHIBITION">EXHIBITION</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="date" className="form-label mono">
            Date *
          </label>
          <input
            id="date"
            name="date"
            placeholder="FEB 24, 2027"
            value={form.date}
            onChange={handleChange}
            className="form-input"
          />
          {errors.date && <p className="form-error">{errors.date}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="location" className="form-label mono">
            Location *
          </label>
          <input
            id="location"
            name="location"
            placeholder="MERCER READING ROOM"
            value={form.location}
            onChange={handleChange}
            className="form-input"
          />
          {errors.location && <p className="form-error">{errors.location}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="summary" className="form-label mono">
            Summary *
          </label>
          <textarea
            id="summary"
            name="summary"
            rows="3"
            value={form.summary}
            onChange={handleChange}
            className="form-textarea"
          />
          {errors.summary && <p className="form-error">{errors.summary}</p>}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-ink mono">
            Publish Event
          </button>
          <Link to="/" className="detail-back action-link-inline mono">
            Cancel
          </Link>
        </div>
      </form>
    </main>
  );
}
