import './Press.css';

const quotes = [
  {
    text: 'The most quietly self-assured cooking I\'ve eaten in Lisbon in a decade.',
    source: 'Time Out Lisbon',
    year: '2025',
  },
  {
    text: 'A small room with a long memory — and the best charred octopus in the city.',
    source: 'Condé Nast Traveler',
    year: '2024',
  },
  {
    text: 'Mediterranean cooking that knows exactly what it is and refuses to be anything else.',
    source: 'Eater',
    year: '2024',
  },
];

const awards = [
  'Michelin Bib Gourmand · 2024, 2025',
  'OAD Top 250 Restaurants · 2025',
  'Best New Restaurant, Lisboa Em Festa · 2020',
];

export default function Press() {
  return (
    <section id="press" className="press">
      <div className="container">
        <div className="section-header center reveal">
          <div className="eyebrow">Press &amp; awards</div>
          <h2 className="section-title">
            What others have <em>said.</em>
          </h2>
        </div>

        <div className="press-grid">
          {quotes.map((q, i) => (
            <figure
              className="press-card reveal"
              key={i}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <blockquote className="press-quote">
                &ldquo;{q.text}&rdquo;
              </blockquote>
              <figcaption className="press-source">
                <cite>{q.source}</cite>
                <span>{q.year}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="press-awards reveal">
          {awards.map((a) => (
            <span key={a} className="award-pill">{a}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
