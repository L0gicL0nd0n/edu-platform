import React from 'react';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-top-banner">
        <span className="banner-icon">A</span>
        <p>Более 500 студентов уже учатся с нами. Найди своего лектора сегодня!</p>
        import { Link } from 'react-router-dom';
// replace the <button className="banner-btn">...</button> with:
<Link to="/lecturers" className="banner-btn">Подобрать курс</Link>
      </div>

      <div className="hero-content">
        <div className="hero-image">
          <img
            src={process.env.PUBLIC_URL + '/hero.jpg'}
            alt="Лекция"
            className="hero-img"
            onError={(e) => {
              // fallback if Unsplash is down
              e.currentTarget.style.display = 'none';
              e.currentTarget.parentElement.classList.add('hero-fallback');
            }}
          />
        </div>

        <div className="hero-text">
          <h2>Наши лекторы — признанные специалисты в своих областях, готовые делиться опытом и знаниями.</h2>
        </div>

        <div className="floating-a"><span>A</span></div>
      </div>
    </section>
  );
}
