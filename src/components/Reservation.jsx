import { useState } from 'react';
import './Reservation.css';

const times = [
  '12:30', '13:00', '13:30', '14:00', '14:30',
  '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00',
];

// Get today's date as YYYY-MM-DD for the min attribute on the date input.
const today = new Date().toISOString().split('T')[0];

export default function Reservation() {
  const [form, setForm] = useState({
    date: today,
    party: 2,
    time: '20:00',
    name: '',
    email: '',
    phone: '',
    notes: '',
  });
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    console.log('RESERVATION →', form);
    setSent(true);
  };

  if (sent) {
    return (
      <section id="reserve" className="reserve">
        <div className="container reserve-wrap">
          <div className="reserve-success">
            <div className="success-mark">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
                <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h2 className="success-title">
              Thank you, <em>{form.name.split(' ')[0] || 'friend'}.</em>
            </h2>
            <p className="success-text">
              Your table for <strong>{form.party}</strong> on{' '}
              <strong>{new Date(form.date).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</strong>{' '}
              at <strong>{form.time}</strong> is pending confirmation.
              <br />
              We&apos;ll email you at <strong>{form.email}</strong> within an hour.
            </p>
            <button
              className="btn btn-ghost"
              onClick={() => { setSent(false); setForm({ ...form, name: '', email: '', phone: '', notes: '' }); }}
            >
              Book another
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="reserve" className="reserve">
      <div className="container reserve-wrap">
        <div className="reserve-intro">
          <div className="eyebrow">Reservations</div>
          <h2 className="section-title">
            Reserve <em>a table.</em>
          </h2>
          <p className="section-subtitle">
            We hold a few tables open for walk-ins each night, but a reservation
            is the surest way. We&apos;ll confirm your booking within the hour.
          </p>
        </div>

        <form className="reserve-form" onSubmit={onSubmit}>
          <div className="form-row form-row-3">
            <div className="field">
              <label htmlFor="r-date">Date</label>
              <input
                id="r-date"
                type="date"
                min={today}
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="r-party">Party</label>
              <select
                id="r-party"
                value={form.party}
                onChange={(e) => setForm({ ...form, party: e.target.value })}
              >
                {[1,2,3,4,5,6,7,8].map(n => (
                  <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="r-time">Time</label>
              <select
                id="r-time"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
              >
                {times.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="r-name">Your name</label>
              <input
                id="r-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Maria Santos"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="r-email">Email</label>
              <input
                id="r-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="maria@example.com"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="r-phone">Phone</label>
              <input
                id="r-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+351 91 000 0000"
              />
            </div>
            <div className="field">
              <label htmlFor="r-notes">Anything we should know?</label>
              <input
                id="r-notes"
                type="text"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Birthday, allergies, terrace request…"
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary reserve-submit">
            Request reservation
          </button>

          <p className="reserve-foot">
            Parties of 9+ are handled directly &mdash; please call
            <a href="tel:+351210000000"> +351 21 000 0000</a> or write to
            <a href="mailto:hello@olea.pt"> hello@olea.pt</a>.
          </p>
        </form>
      </div>
    </section>
  );
}
