import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="lecturers">
      <h2 className="section-title">404 — страница не найдена</h2>
      <p>Такой страницы нет.</p>
      <Link to="/">На главную</Link>
    </section>
  );
}
