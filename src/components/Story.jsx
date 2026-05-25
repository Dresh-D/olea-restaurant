import './Story.css';

export default function Story() {
  return (
    <section id="story" className="story">
      <div className="container story-grid">
        <div className="story-visual reveal">
          <div className="visual-frame">
            {/* Free Unsplash photo. To swap with your own photo:
                save it to public/images/kitchen.jpg and change src to "/images/kitchen.jpg" */}
            <img
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=1000&fit=crop&auto=format&q=80"
              alt="Inside the Olea kitchen — a chef plating a Mediterranean dish"
              className="visual-image"
              loading="lazy"
            />
            <div className="visual-label">No. 01 — The Kitchen</div>
          </div>
        </div>

        <div className="story-content">
          <div className="eyebrow reveal">Our story</div>
          <h2 className="section-title reveal">
            A small kitchen with a <em>long memory.</em>
          </h2>

          <p className="story-lead reveal">
            Olea opened in a former bookshop on Rua das Flores in the spring
            of 2019. We cook the food we grew up with &mdash; Greek, Sicilian,
            Levantine &mdash; on a charcoal fire, with olive oil from a single
            grove our chef&apos;s grandfather planted in 1972.
          </p>

          <p className="story-text reveal">
            We bake bread every morning, change the menu when the market
            changes, and write the wine list by hand. The room seats forty.
            We don&apos;t take parties larger than eight. There&apos;s a
            small terrace in summer.
          </p>

          <div className="divider reveal">
            <span>&mdash;</span>
          </div>

          <blockquote className="story-quote reveal">
            <p>
              &ldquo;The most quietly self-assured cooking I&apos;ve eaten
              in Lisbon in a decade.&rdquo;
            </p>
            <footer>
              <cite>Time Out Lisbon</cite>
              <span className="quote-rating">★★★★★</span>
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
