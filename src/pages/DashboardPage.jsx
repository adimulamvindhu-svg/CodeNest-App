import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  HelpCircle,
  LayoutDashboard,
  Rocket,
  RotateCcw,
  Zap,
} from 'lucide-react';
import { COURSES, getCourseById } from '../data/courses';
import { useProgress } from '../context/ProgressContext';
import LanguageBadge from '../components/LanguageBadge';

function formatRelativeTime(ts) {
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return `${Math.floor(diffSec / 86400)}d ago`;
}

export default function DashboardPage() {
  const {
    overallStats,
    recentActivity,
    getCourseProgress,
    getContinueTarget,
    resetProgress,
  } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  const continueTarget = getContinueTarget();

  const handleConfirmReset = () => {
    resetProgress();
    setConfirmReset(false);
  };

  return (
    <div className="page-shell">
      <div className="container">
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16,
            marginBottom: 28,
          }}
        >
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="eyebrow">
              <LayoutDashboard size={13} /> Saved Locally
            </span>
            <h1 className="section-title">Student Dashboard</h1>
            <p className="section-desc">
              Track your completed lessons, quiz wins, and course progress — automatically saved in your browser even after refreshing.
            </p>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setConfirmReset(true)}
            >
              <RotateCcw size={14} /> Reset Progress
            </button>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: '0.84rem', color: '#fda4af' }}>Clear all saved progress?</span>
              <button type="button" className="btn btn-danger btn-sm" onClick={handleConfirmReset}>
                Yes, Reset
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setConfirmReset(false)}>
                Cancel
              </button>
            </div>
          )}
        </div>

        {/* Continue Learning Banner */}
        <div className="continue-banner animate-fade-up">
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, flex: 1, minWidth: 250 }}>
            <LanguageBadge course={continueTarget.course} size="lg" />
            <div>
              <div
                style={{
                  fontSize: '0.76rem',
                  color: '#c4b5fd',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  marginBottom: 4,
                }}
              >
                {overallStats.completedCount > 0 ? 'Continue Learning' : 'Recommended First Lesson'}
              </div>
              <h2 style={{ fontSize: '1.42rem', fontWeight: 800, marginBottom: 4 }}>
                {continueTarget.course.name}: {continueTarget.lesson.title}
              </h2>
              <p style={{ fontSize: '0.92rem', color: '#cbd5e1' }}>
                {continueTarget.lesson.summary}
              </p>
            </div>
          </div>

          <Link
            to={`/learn/${continueTarget.course.id}/${continueTarget.lesson.id}`}
            className="btn btn-primary btn-lg"
          >
            Continue Learning <ArrowRight size={18} />
          </Link>
        </div>

        {/* Summary Stat Cards */}
        <div className="stats-grid animate-fade-up delay-1">
          <div className="stat-card">
            <div>
              <div className="stat-label">Completed Lessons</div>
              <div className="stat-value">
                {overallStats.completedCount}
                <span style={{ fontSize: '1.05rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  /{overallStats.totalLessons}
                </span>
              </div>
            </div>
            <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.14)', color: '#34d399' }}>
              <CheckCircle2 size={21} />
            </div>
          </div>

          <div className="stat-card">
            <div>
              <div className="stat-label">Overall Completion</div>
              <div className="stat-value gradient-text">{overallStats.percent}%</div>
            </div>
            <div className="stat-icon" style={{ background: 'rgba(139, 92, 246, 0.16)', color: '#a78bfa' }}>
              <BookOpen size={21} />
            </div>
          </div>

          <div className="stat-card">
            <div>
              <div className="stat-label">Quizzes Passed</div>
              <div className="stat-value">{overallStats.quizzesPassed}</div>
            </div>
            <div className="stat-icon" style={{ background: 'rgba(59, 130, 246, 0.16)', color: '#60a5fa' }}>
              <Award size={21} />
            </div>
          </div>

          <div className="stat-card">
            <div>
              <div className="stat-label">Total XP Earned</div>
              <div className="stat-value">{overallStats.xp}</div>
            </div>
            <div className="stat-icon" style={{ background: 'rgba(245, 158, 11, 0.16)', color: '#fbbf24' }}>
              <Zap size={21} />
            </div>
          </div>
        </div>

        {/* Main Grid: Course Progress + Recent Activity */}
        <div className="dashboard-grid">
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
              <h2 style={{ fontSize: '1.22rem', fontWeight: 700 }}>Course Progress</h2>
              <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                {overallStats.coursesStarted} started • {overallStats.coursesCompleted} complete
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {COURSES.map((course) => {
                const prog = getCourseProgress(course.id);
                return (
                  <div className="progress-row-card" key={course.id}>
                    <LanguageBadge course={course} size="sm" />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                          marginBottom: 6,
                        }}
                      >
                        <span style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                          {course.name}
                        </span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                          {prog.completed}/{prog.total} ({prog.percent}%)
                        </span>
                      </div>
                      <div className="progress-track">
                        <div className="progress-fill" style={{ width: `${prog.percent}%` }} />
                      </div>
                    </div>
                    <Link
                      to={`/learn/${course.id}/${prog.nextLessonId}`}
                      className="btn btn-secondary btn-sm"
                    >
                      {prog.completed > 0 && !prog.isComplete ? 'Continue' : prog.isComplete ? 'Review' : 'Start'}
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card">
            <h2 style={{ fontSize: '1.22rem', fontWeight: 700, marginBottom: 18 }}>
              Recent Activity
            </h2>

            {recentActivity.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '28px 12px', color: 'var(--text-secondary)' }}>
                <Clock size={30} color="#64748b" style={{ marginBottom: 10 }} />
                <p style={{ fontSize: '0.92rem', marginBottom: 16 }}>
                  Complete your first lesson or quiz and your activity timeline will appear right here!
                </p>
                <Link to="/learn/html/html-1" className="btn btn-primary btn-sm">
                  Start Lesson 1
                </Link>
              </div>
            ) : (
              <div className="activity-list">
                {recentActivity.map((item) => {
                  const course = getCourseById(item.courseId);
                  const Icon =
                    item.type === 'quiz'
                      ? HelpCircle
                      : item.type === 'project'
                      ? Rocket
                      : item.type === 'practice'
                      ? Code2
                      : CheckCircle2;
                  const bg =
                    item.type === 'quiz'
                      ? 'rgba(139, 92, 246, 0.16)'
                      : item.type === 'project'
                      ? 'rgba(245, 158, 11, 0.16)'
                      : 'rgba(16, 185, 129, 0.14)';
                  const color =
                    item.type === 'quiz'
                      ? '#c4b5fd'
                      : item.type === 'project'
                      ? '#fcd34d'
                      : '#6ee7b7';

                  return (
                    <Link
                      key={item.id}
                      to={`/learn/${item.courseId}/${item.lessonId}`}
                      className="activity-item"
                    >
                      <div className="activity-dot" style={{ background: bg, color }}>
                        <Icon size={15} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                          {item.title}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                          {item.detail || course?.name}
                        </div>
                      </div>
                      <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                        {formatRelativeTime(item.timestamp)}
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
