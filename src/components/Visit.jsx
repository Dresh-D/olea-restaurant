import './Visit.css';

const hours = [
  { day: 'Monday', open: 'Closed' },
  { day: 'Tuesday', open: '12:30 — 15:00 · 19:00 — 23:00' },
  { day: 'Wednesday', open: '12:30 — 15:00 · 19:00 — 23:00' },
  { day: 'Thursday', open: '12:30 — 15:00 · 19:00 — 23:30' },
  { day: 'Friday', open: '12:30 — 15:00 · 19:00 — 00:00' },
  { day: 'Saturday', open: '12:30 — 16:00 · 19:00 — 00:00' },
  { day: 'Sunday', open: '12:30 — 16:00' },
];

export default function Visit() {
  return (
    <section id="visit" className="visit">
      <div className="container visit-grid">
        <div className="visit-hours reveal">
          <div className="eyebrow">Hours</div>
          <h2 className="section-title">
            When we&apos;re <em>open.</em>
          </h2>

          <table className="hours-table">
            <tbody>
              {hours.map((h) => (
                <tr key={h.day} className={h.open === 'Closed' ? 'closed' : ''}>
                  <th>{h.day}</th>
                  <td>{h.open}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="hours-note">
            Closed on national holidays.
            Last seating one hour before close.
          </p>
        </div>

        <div className="visit-location reveal">
          <div className="eyebrow">Find us</div>
          <h2 className="section-title">
            In the heart of <em>Chiado.</em>
          </h2>

          {/* Real Google Maps embed — Rua das Flores, Chiado, Lisbon.
              No API key needed (uses the public maps URL with output=embed). */}
          <div className="map-frame">
            <iframe
              src="https://www.google.com/maps?q=Rua%20das%20Flores%2C%20Chiado%2C%20Lisbon%2C%20Portugal&z=17&output=embed"
              className="map-iframe"
              title="Olea — Rua das Flores, Chiado, Lisbon"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              className="map-label"
              href="https://www.google.com/maps/dir//Rua+das+Flores,+Chiado,+Lisbon,+Portugal"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="map-pin" />
              <div>
                <div className="map-name">Olea</div>
                <div className="map-addr">Rua das Flores 42 · Chiado</div>
              </div>
            </a>
          </div>

          <div className="location-info">
            <div className="loc-block">
              <div className="loc-label">Address</div>
              <div className="loc-value">
                Rua das Flores 42<br />
                1200-194 Lisbon, Portugal
              </div>
            </div>
            <div className="loc-block">
              <div className="loc-label">Get in touch</div>
              <div className="loc-value">
                <a href="tel:+351210000000">+351 21 000 0000</a><br />
                <a href="mailto:hello@olea.pt">hello@olea.pt</a>
              </div>
            </div>
            <div className="loc-block">
              <div className="loc-label">Nearest metro</div>
              <div className="loc-value">
                Baixa-Chiado · 4 min walk
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
