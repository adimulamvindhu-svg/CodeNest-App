import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Code2, HelpCircle, Rocket, CheckCircle2, ArrowRight, Terminal } from 'lucide-react';
import { COURSES, getAllPracticeItems } from '../data/courses';
import { useProgress } from '../context/ProgressContext';
import LanguageBadge from '../components/LanguageBadge';

const TYPE_FILTERS = [
  { id: 'all', label: 'All Challenges' },
  { id: 'practice', label: 'Practice Exercises' },
  { id: 'quiz', label: 'Quizzes' },
  { id: 'project', label: 'Mini Projects' },
];

export default function PracticePage() {
  const [langFilter, setLangFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const { completedLessons, quizScores } = useProgress();

  const allItems = useMemo(() => getAllPracticeItems(), []);

  const filtered = useMemo(() => {
    return allItems.filter((item) => {
      const okLang = langFilter === 'all' || item.course.id === langFilter;
      const okType = typeFilter === 'all' || item.type === typeFilter;
      return okLang && okType;
    });
  }, [allItems, langFilter, typeFilter]);

  const completedCount = allItems.filter((i) => Boolean(completedLessons[i.id])).length;

  return (
    <div className="page-shell">
      <div className="container">
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 20,
            marginBottom: 32,
          }}
        >
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="eyebrow">
              <Terminal size={13} /> Hands-On Lab
            </span>
            <h1 className="section-title">Practice Hub</h1>
            <p className="section-desc">
              Jump directly into coding exercises, quick knowledge quizzes, and guided mini projects across all seven languages.
            </p>
          </div>
          <div className="badge badge-success" style={{ padding: '10px 16px', fontSize: '0.88rem' }}>
            <CheckCircle2 size={16} />
            <span>
              {completedCount} / {allItems.length} solved
            </span>
          </div>
        </div>

        {/* Type Filters */}
        <div className="filter-pills" style={{ marginBottom: 14 }}>
          {TYPE_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`filter-pill ${typeFilter === f.id ? 'active' : ''}`}
              onClick={() => setTypeFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Language Filters */}
        <div className="filter-pills" style={{ marginBottom: 30 }}>
          <button
            type="button"
            className={`filter-pill ${langFilter === 'all' ? 'active' : ''}`}
            onClick={() => setLangFilter('all')}
          >
            All Languages
          </button>
          {COURSES.map((course) => (
            <button
              key={course.id}
              type="button"
              className={`filter-pill ${langFilter === course.id ? 'active' : ''}`}
              onClick={() => setLangFilter(course.id)}
            >
              {course.name}
            </button>
          ))}
        </div>

        <div className="practice-grid">
          {filtered.map((item) => {
            const done = Boolean(completedLessons[item.id]);
            const qScore = quizScores[item.id];
            const TypeIcon = item.type === 'quiz' ? HelpCircle : item.type === 'project' ? Rocket : Code2;
            const typeLabel =
              item.type === 'quiz' ? 'Quiz' : item.type === 'project' ? 'Mini Project' : 'Practice';

            return (
              <article
                key={item.id}
                className="card card-interactive"
                style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <LanguageBadge course={item.course} size="sm" />
                    <span className="badge badge-blue">
                      <TypeIcon size={12} /> {typeLabel}
                    </span>
                  </div>
                  {done && (
                    <span className="badge badge-success">
                      <CheckCircle2 size={12} /> Done
                    </span>
                  )}
                </div>

                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 6 }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    {item.summary}
                  </p>
                </div>

                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 6 }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {qScore ? `Best: ${qScore.score}/${qScore.total}` : `${item.course.name} • ${item.duration}`}
                  </span>
                  <Link
                    to={`/learn/${item.course.id}/${item.id}`}
                    className="btn btn-primary btn-sm"
                  >
                    {done ? 'Revisit' : 'Solve'} <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
