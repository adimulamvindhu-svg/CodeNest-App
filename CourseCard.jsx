import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, CheckCircle2 } from 'lucide-react';
import LanguageBadge from './LanguageBadge';
import { useProgress } from '../context/ProgressContext';

export default function CourseCard({ course }) {
  const { getCourseProgress } = useProgress();
  const progress = getCourseProgress(course.id);

  return (
    <article
      className="course-card"
      style={{ '--course-accent': course.accentBar }}
    >
      <div className="course-card-top">
        <LanguageBadge course={course} size="md" />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
          <span className={`badge ${course.level === 'Beginner' ? 'badge-blue' : 'badge-purple'}`}>
            {course.level}
          </span>
          {progress.isComplete && (
            <span className="badge badge-success">
              <CheckCircle2 size={12} /> Complete
            </span>
          )}
        </div>
      </div>

      <h3>{course.name}</h3>
      <p className="course-card-desc">{course.shortDesc}</p>

      <div className="course-meta">
        <span>
          <BookOpen size={14} /> {course.lessons.length} modules
        </span>
        <span>
          <Clock size={14} /> {course.hours}
        </span>
        <span>{course.category}</span>
      </div>

      {progress.completed > 0 && (
        <div className="course-progress-wrap">
          <div className="course-progress-row">
            <span>
              {progress.completed}/{progress.total} completed
            </span>
            <span>{progress.percent}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progress.percent}%` }} />
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: 10 }}>
        <Link
          to={`/learn/${course.id}/${progress.nextLessonId}`}
          className="btn btn-primary btn-sm"
          style={{ flex: 1 }}
        >
          {progress.completed > 0 && !progress.isComplete ? 'Continue' : progress.isComplete ? 'Review' : 'Start Course'}
          <ArrowRight size={15} />
        </Link>
        <Link to={`/courses/${course.id}`} className="btn btn-secondary btn-sm">
          Syllabus
        </Link>
      </div>
    </article>
  );
}
