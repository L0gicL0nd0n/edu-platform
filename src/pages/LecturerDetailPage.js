import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { lecturers } from '../data/lecturers';

export default function LecturerDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const lecturer = lecturers.find((l) => l.id === Number(id));

  if (!lecturer) {
    return (
      <section className="lecturers">
        <h2 className="section-title">Лектор не найден</h2>
        <button className="toggle-btn" onClick={() => navigate('/lecturers')}>
          Назад к списку
        </button>
      </section>
    );
  }

  return (
    <section className="lecturers">
      <button className="toggle-btn" onClick={() => navigate('/lecturers')}>
        ← Назад к списку
      </button>
      <h2 className="section-title">{lecturer.name}</h2>
      <div className="lecturer-info">
        <p><strong>Образование:</strong> {lecturer.education}</p>
        <p><strong>Стаж:</strong> {lecturer.experience}</p>
        <p><strong>Учёная степень:</strong> {lecturer.degree}</p>
        <div className="lecturer-details">
          <h4>Преподаваемые дисциплины:</h4>
          {lecturer.disciplines.map((d) => (
            <div key={d.title} className="discipline">
              <h5>{d.title}</h5>
              <ul>{d.topics.map((t, i) => <li key={i}>{t}</li>)}</ul>
            </div>
          ))}
          <h4>Тарифы:</h4>
          <ul className="tariffs">
            {lecturer.tariffs.map((t) => (
              <li key={t.label}>{t.label}: <strong>{t.price}</strong></li>
            ))}
            <a
  className="toggle-btn"
  href={`mailto:info@edu-platform.example?subject=${encodeURIComponent('Запись к лектору: ' + lecturer.name)}`}
>
  Записаться на занятие
</a>
          </ul>
        </div>
      </div>
    </section>
  );
}
