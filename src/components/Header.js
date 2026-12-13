import React from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  { label: 'Главная', to: '/' },
  { label: 'Партнеры', to: '/partners' },
  { label: 'О нас', to: '/about' },
  { label: 'Лекторы', to: '/lecturers' },
];

export default function Header() {
  return (
    <header className="header">
      <nav className="nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
