import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight, Sparkles } from 'lucide-react';
import { LEARNING_GOALS } from '../data/roadmap';
import { getCourseById } from '../data/courses';
import RoadmapSection from '../components/RoadmapSection';
import LanguageBadge from '../components/LanguageBadge';

export default function RoadmapPage() {
  const [selectedGoalId, setSelectedGoalId] = useState('websites');
  const selectedGoal = LEARNING_GOALS.find((g) => g.id === selectedGoalId) || LEARNING_GOALS[0];
  const recommendedCourse = getCourseById(selectedGoal.courseId);

  return (
    <div className="page-shell">
      <div className="container">
        <div className="section-header animate-fade-up">
          <span className="eyebrow">
            <Compass size={13} /> Guided Path
          </span>
          <h1 className="section-title">Beginner Learning Roadmap</h1>
          <p className="section-desc">
            You never have to guess what to learn next. Follow this step-by-step order — or pick your goal below for a tailored starting point.
          </p>
        </div>

        {/* Interactive Goal Finder */}
        <div className="card animate-fade-up delay-1" style={{ marginBottom: 44, borderColor: 'rgba(139, 92, 246, 0.35)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <Sparkles size={17} color="#a78bfa" />
            <h2 style={{ fontSize: '1.18rem', fontWeight: 700 }}>
              Not sure where to start? Pick your main goal:
            </h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Every path below teaches transferable logic, so there is no wrong choice.
          </p>

          <div className="goal-grid">
            {LEARNING_GOALS.map((goal) => (
              <button
                key={goal.id}
                type="button"
                className={`goal-option ${goal.id === selectedGoalId ? 'selected' : ''}`}
                onClick={() => setSelectedGoalId(goal.id)}
              >
                <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 6 }}>
                  {goal.title}
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {goal.desc}
                </p>
              </button>
            ))}
          </div>

          {recommendedCourse && (
            <div
              style={{
                marginTop: 20,
                padding: '18px 20px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(59, 130, 246, 0.08)',
                border: '1px solid rgba(59, 130, 246, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 16,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, flex: 1, minWidth: 240 }}>
                <LanguageBadge course={recommendedCourse} size="md" />
                <div>
                  <div style={{ fontSize: '0.76rem', color: '#93c5fd', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Recommended Start: {recommendedCourse.name}
                  </div>
                  <p style={{ fontSize: '0.92rem', color: '#e2e8f0', marginTop: 2 }}>
                    {selectedGoal.reason}
                  </p>
                </div>
              </div>
              <Link
                to={`/learn/${recommendedCourse.id}/${recommendedCourse.lessons[0].id}`}
                className="btn btn-primary btn-sm"
              >
                Start {recommendedCourse.name} <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </div>

        <RoadmapSection />
      </div>
    </div>
  );
}
