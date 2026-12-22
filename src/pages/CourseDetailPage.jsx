import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  HelpCircle,
  Rocket,
  Clock,
} from 'lucide-react';
import { getCourseById } from '../data/courses';
import { useProgress } from '../context/ProgressContext';
import LanguageBadge from '../components/LanguageBadge';

function getTypeMeta(type) {
  switch (type) {
    case 'practice':
      return { label: 'Practice Exercise', icon: Code2, badgeClass: 'badge-blue' };
    case 'quiz':
      return { label: 'Quiz', icon: HelpCircle, badgeClass: 'badge-purple' };
    case 'project':
      return { label: 'Mini Project', icon: Rocket, badgeClass: 'badge-warning' };
    default:
      return { label: 'Lesson', icon: BookOpen, badgeClass: '' };
  }
}

export default function CourseDetailPage() {
  const { courseId } = useParams();
  const course = getCourseById(courseId);
  const { completedLessons, quizScores, getCourseProgress } = useProgress();

  if (!course) {
    return (
      <div className="page-shell">
        <div className="container">
          <div className="card" style={{ textAlign: 'center', padding: 48 }}>
            <h2 style={{ marginBottom: 10 }}>Course not found</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
              We couldn't find that language track. Explore our 7 available courses instead.
            </p>
            <Link to="/courses" className="btn btn-primary">
              Back to Courses
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const prog = getCourseProgress(course.id);

  return (
    <div className="page-shell">
      <div className="container">
        <Link to="/courses" className="btn btn-ghost btn-sm" style={{ marginBottom: 18 }}>
          <ArrowLeft size={16} /> All Courses
        </Link>

        <div className="course-hero animate-fade-up">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
              <LanguageBadge course={course} size="lg" />
              <div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                  <span className="badge badge-blue">{course.category}</span>
                  <span className="badge badge-purple">{course.level}</span>
                  <span className="badge">
                    <Clock size={12} /> {course.hours}
                  </span>
                </div>
                <h1 style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)', fontWeight: 800, letterSpacing: '-0.025em' }}>
                  {course.fullName}
                </h1>
              </div>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '1.02rem', lineHeight: 1.7, maxWidth: 680, marginBottom: 20 }}>
              {course.overview}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 10 }}>
              {course.outcomes.map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 9, fontSize: '0.9rem', color: '#cbd5e1' }}>
                  <CheckCircle2 size={16} color="#10b981" style={{ marginTop: 3, flexShrink: 0 }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ minWidth: 250, textAlign: 'center' }}>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 6 }}>
              Course Progress
            </div>
            <div style={{ fontSize: '2.4rem', fontWeight: 800, marginBottom: 10 }} className="gradient-text">
              {prog.percent}%
            </div>
            <div className="progress-track" style={{ marginBottom: 10 }}>
              <div className="progress-fill" style={{ width: `${prog.percent}%` }} />
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: 18 }}>
              {prog.completed} of {prog.total} modules complete
            </p>
            <Link
              to={`/learn/${course.id}/${prog.nextLessonId}`}
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              {prog.completed > 0 && !prog.isComplete ? 'Continue Course' : prog.isComplete ? 'Review Course' : 'Start Learning'}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: 16 }}>
          Course Syllabus
        </h2>

        <div className="syllabus-list">
          {course.lessons.map((lesson, idx) => {
            const done = Boolean(completedLessons[lesson.id]);
            const qScore = quizScores[lesson.id];
            const meta = getTypeMeta(lesson.type);
            const Icon = done ? CheckCircle2 : meta.icon;

            return (
              <Link
                key={lesson.id}
                to={`/learn/${course.id}/${lesson.id}`}
                className="syllabus-item"
              >
                <div className="syllabus-item-left">
                  <div className={`syllabus-num ${done ? 'done' : ''}`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                      <span style={{ fontWeight: 700, fontSize: '1.02rem' }}>
                        {idx + 1}. {lesson.title}
                      </span>
                      <span className={`badge ${meta.badgeClass}`}>{meta.label}</span>
                      {qScore && (
                        <span className={`badge ${qScore.passed ? 'badge-success' : 'badge-warning'}`}>
                          Best: {qScore.score}/{qScore.total}
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      {lesson.summary}
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0 }}>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {lesson.duration}
                  </span>
                  <span className="btn btn-secondary btn-sm">
                    {done ? 'Review' : 'Open'} <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
