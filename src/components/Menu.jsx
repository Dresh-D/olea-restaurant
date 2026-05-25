import './Menu.css';

const menu = [
  {
    section: 'Antipasti',
    sub: 'To start',
    items: [
      { name: 'Wood-fired focaccia', desc: 'rosemary, sea salt, single-grove olive oil', price: '6' },
      { name: 'Burrata di Andria', desc: 'grilled stone fruit, basil, aged balsamic', price: '14' },
      { name: 'Charred octopus', desc: 'butter beans, smoked paprika, parsley', price: '18' },
      { name: 'Crudo of red prawn', desc: 'meyer lemon, fennel, citrus oil', price: '22' },
    ],
  },
  {
    section: 'Primi',
    sub: 'From the fire',
    items: [
      { name: 'Hand-cut tagliatelle', desc: 'short rib ragù, parmigiano 36-month', price: '24' },
      { name: 'Whole bream', desc: 'salt-baked, salmoriglio, charred greens', price: '32' },
      { name: 'Lamb shoulder', desc: 'slow-roasted, smoked yogurt, harissa', price: '34' },
      { name: 'Aubergine al forno', desc: 'tomato confit, ricotta salata, mint', price: '22', tag: 'V' },
    ],
  },
  {
    section: 'Dolci',
    sub: 'To finish',
    items: [
      { name: 'Olive oil cake', desc: 'crème fraîche, candied lemon', price: '11' },
      { name: 'Tiramisù della casa', desc: 'marsala, espresso, mascarpone', price: '12' },
      { name: 'Affogato', desc: 'vanilla gelato, double espresso, amaro', price: '9' },
      { name: 'Cheese board', desc: 'three Iberian cheeses, honeycomb, walnuts', price: '18' },
    ],
  },
];

export default function Menu() {
  return (
    <section id="menu" className="menu">
      <div className="container">
        <div className="section-header center reveal">
          <div className="eyebrow">The menu</div>
          <h2 className="section-title">
            Cooked over fire, <em>served with care.</em>
          </h2>
          <p className="section-subtitle">
            A selection from this season&apos;s menu. The kitchen changes weekly
            with the market — ask your waiter about today&apos;s specials.
          </p>
        </div>

        <div className="menu-grid">
          {menu.map((cat, ci) => (
            <div
              className="menu-cat reveal"
              key={cat.section}
              style={{ transitionDelay: `${ci * 0.08}s` }}
            >
              <header className="cat-header">
                <h3 className="cat-name">{cat.section}</h3>
                <span className="cat-sub">{cat.sub}</span>
              </header>

              <ul className="dishes">
                {cat.items.map((item) => (
                  <li key={item.name} className="dish">
                    <div className="dish-row">
                      <span className="dish-name">
                        {item.name}
                        {item.tag && <span className="dish-tag">{item.tag}</span>}
                      </span>
                      <span className="dish-dots" aria-hidden="true" />
                      <span className="dish-price">€{item.price}</span>
                    </div>
                    <div className="dish-desc">{item.desc}</div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="menu-footnote reveal">
          <span className="dish-tag inline">V</span>
          <span>vegetarian</span>
          <span className="sep">·</span>
          <span>Tasting menu €68 / person, available evenings (whole table)</span>
          <span className="sep">·</span>
          <span>Wine pairing +€42</span>
        </div>
      </div>
    </section>
  );
}
