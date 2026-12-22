import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { ROADMAP_STAGES } from '../data/roadmap';
import { getCourseById } from '../data/courses';
import { useProgress } from '../context/ProgressContext';
import LanguageBadge from './LanguageBadge';

export default function RoadmapSection({ compact = false }) {
  const { getCourseProgress } = useProgress();
  const stages = compact ? ROADMAP_STAGES.slice(0, 4) : ROADMAP_STAGES;

  return (
    <div className="roadmap-timeline">
      {stages.map((stage) => {
        const courses = stage.courseIds.map(getCourseById).filter(Boolean);
        const allDone = courses.every((c) => getCourseProgress(c.id).isComplete);
        return (
          <div className="roadmap-stage" key={stage.id}>
            <div className={`roadmap-node ${allDone ? 'completed' : ''}`}>
              {allDone ? <CheckCircle2 size={22} /> : stage.step}
            </div>

            <div className="roadmap-card">
              <div className="roadmap-card-head">
                <div>
                  <span className="badge badge-purple" style={{ marginBottom: 8 }}>
                    {stage.duration}
                  </span>
                  <h3>{stage.title}</h3>
                </div>
                {allDone && (
                  <span className="badge badge-success">
                    <CheckCircle2 size={13} /> Stage complete
                  </span>
                )}
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.65 }}>
                {stage.description}
              </p>

              {!compact && (
                <p style={{ color: '#93c5fd', fontSize: '0.86rem', marginTop: 10 }}>
                  Outcome: {stage.outcome}
                </p>
              )}

              <div className="roadmap-courses">
                {courses.map((course) => {
                  const prog = getCourseProgress(course.id);
                  return (
                    <Link
                      key={course.id}
                      to={`/learn/${course.id}/${prog.nextLessonId}`}
                      className="roadmap-course-chip"
                    >
                      <LanguageBadge course={course} size="sm" />
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{course.name}</div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                          {prog.completed}/{prog.total} done
                        </div>
                      </div>
                      <ArrowRight size={15} color="#94a3b8" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
