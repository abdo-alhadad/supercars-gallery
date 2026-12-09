import { useMemo, useState } from 'react';
import { CARS, COUNTRIES, money } from './cars.js';

const SORTS = [
  { id: 'power', label: 'Power' },
  { id: 'accel', label: '0–100 km/h' },
  { id: 'speed', label: 'Top speed' },
  { id: 'price', label: 'Price' },
];

function Bar({ label, value, max, suffix }) {
  const width = Math.max(4, Math.round((value / max) * 100));
  return (
    <div className="bar">
      <span className="bar__label">{label}</span>
      <span className="bar__track"><span className="bar__fill" style={{ width: `${width}%` }} /></span>
      <span className="bar__value">{value}{suffix}</span>
    </div>
  );
}

function Card({ car, onOpen }) {
  return (
    <button type="button" className="card" onClick={() => onOpen(car)} style={{ '--brand': car.color }}>
      <span className="card__art" aria-hidden="true">
        <span className="card__glow" />
        <span className="card__brand">{car.brand}</span>
        <span className="card__hp">{car.hp}<small>hp</small></span>
      </span>
      <span className="card__body">
        <span className="card__model">{car.model}</span>
        <span className="card__meta">{car.year} · {car.country}</span>
        <span className="card__specs">
          <span>{car.zeroTo100}s</span>
          <span>{car.topSpeed} km/h</span>
          <span>{money(car.price)}</span>
        </span>
      </span>
    </button>
  );
}

function Detail({ car, onClose }) {
  const fastest = Math.max(...CARS.map((item) => item.topSpeed));
  const quickest = Math.min(...CARS.map((item) => item.zeroTo100));
  const strongest = Math.max(...CARS.map((item) => item.hp));

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="drawer" onClick={(event) => event.stopPropagation()} style={{ '--brand': car.color }}>
        <header className="drawer__head">
          <span className="eyebrow">{car.country} · {car.year}</span>
          <h2>{car.brand} {car.model}</h2>
          <button type="button" className="drawer__close" onClick={onClose} aria-label="Close">×</button>
        </header>
        <p className="drawer__note">{car.note}</p>
        <dl className="drawer__specs">
          <div><dt>Power</dt><dd>{car.hp} hp</dd></div>
          <div><dt>0–100 km/h</dt><dd>{car.zeroTo100} s</dd></div>
          <div><dt>Top speed</dt><dd>{car.topSpeed} km/h</dd></div>
          <div><dt>Weight</dt><dd>{car.weight} kg</dd></div>
          <div><dt>Engine</dt><dd>{car.engine}</dd></div>
          <div><dt>Price</dt><dd>{money(car.price)}</dd></div>
        </dl>
        <div className="drawer__bars">
          <h3>Against the rest of the gallery</h3>
          <Bar label="Power" value={car.hp} max={strongest} suffix=" hp" />
          <Bar label="Top speed" value={car.topSpeed} max={fastest} suffix=" km/h" />
          <Bar label="0–100" value={car.zeroTo100} max={quickest * 1.6} suffix=" s" />
        </div>
      </aside>
    </div>
  );
}

export default function App() {
  const [country, setCountry] = useState('All');
  const [sort, setSort] = useState('power');
  const [active, setActive] = useState(null);
  const [query, setQuery] = useState('');

  const cars = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = CARS.filter((car) => {
      if (country !== 'All' && car.country !== country) return false;
      if (needle && !`${car.brand} ${car.model}`.toLowerCase().includes(needle)) return false;
      return true;
    });
    if (sort === 'power') list.sort((a, b) => b.hp - a.hp);
    if (sort === 'accel') list.sort((a, b) => a.zeroTo100 - b.zeroTo100);
    if (sort === 'speed') list.sort((a, b) => b.topSpeed - a.topSpeed);
    if (sort === 'price') list.sort((a, b) => b.price - a.price);
    return list;
  }, [country, sort, query]);

  const strongest = Math.max(...CARS.map((car) => car.hp));
  const fastest = Math.max(...CARS.map((car) => car.topSpeed));

  return (
    <div className="app">
      <header className="topbar">
        <div className="container topbar__inner">
          <div className="brand">
            <span className="brand__mark" aria-hidden="true" />
            <span className="brand__name">Apex</span>
          </div>
          <nav className="topbar__nav" aria-label="Sections">
            <span className="is-active">Gallery</span>
            <span>Specs</span>
            <span>About</span>
          </nav>
          <span className="topbar__count">{CARS.length} cars</span>
        </div>
      </header>

      <section className="hero">
        <div className="container hero__inner">
          <div>
            <span className="eyebrow">Ten cars, one shelf</span>
            <h1>Every number here is a claim about speed.</h1>
            <p className="hero__text">
              An editorial gallery of ten road cars built for one purpose. Filter by country, sort by
              what matters to you, and open any of them for the full sheet.
            </p>
          </div>
          <dl className="hero__stats">
            <div><dt>Most power</dt><dd>{strongest} hp</dd></div>
            <div><dt>Highest top speed</dt><dd>{fastest} km/h</dd></div>
            <div><dt>Quickest launch</dt><dd>{Math.min(...CARS.map((car) => car.zeroTo100))} s</dd></div>
          </dl>
        </div>
      </section>

      <main className="container">
        <div className="toolbar">
          <div className="chips">
            {COUNTRIES.map((item) => (
              <button key={item} type="button" className={`chip ${country === item ? 'is-active' : ''}`} onClick={() => setCountry(item)}>
                {item}
              </button>
            ))}
          </div>
          <div className="toolbar__right">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search a car"
              aria-label="Search a car"
            />
            <label className="sort">
              <span>Sort</span>
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                {SORTS.map((option) => (
                  <option key={option.id} value={option.id}>{option.label}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {cars.length === 0 ? (
          <p className="empty">No car matches that. Try another country or clear the search.</p>
        ) : (
          <div className="grid">
            {cars.map((car) => (
              <Card key={car.id} car={car} onOpen={setActive} />
            ))}
          </div>
        )}
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <span>Apex — a React gallery. Specifications are public manufacturer figures.</span>
          <a href="https://github.com/abdo-alhadad/supercars-gallery">Source on GitHub</a>
        </div>
      </footer>

      {active ? <Detail car={active} onClose={() => setActive(null)} /> : null}
    </div>
  );
}
