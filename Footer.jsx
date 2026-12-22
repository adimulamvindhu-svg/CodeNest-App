import React from 'react';
import { Link } from 'react-router-dom';
import { Code2 } from 'lucide-react';
import { COURSES } from '../data/courses';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand" style={{ marginBottom: 14, display: 'inline-flex' }}>
              <span className="brand-mark">
                <Code2 size={20} strokeWidth={2.4} />
              </span>
              <span>
                Code<span className="brand-accent">Nest</span>
              </span>
            </Link>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: 300, lineHeight: 1.65 }}>
              A calm, modern space built for students learning to code from zero — interactive lessons, practice challenges, quizzes, and mini projects with local progress saving.
            </p>
          </div>

          <div>
            <h4>Explore</h4>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/courses">All Courses</Link>
              <Link to="/roadmap">Beginner Roadmap</Link>
              <Link to="/practice">Practice Hub</Link>
              <Link to="/dashboard">Student Dashboard</Link>
            </div>
          </div>

          <div>
            <h4>Languages</h4>
            <div className="footer-links">
              {COURSES.slice(0, 4).map((course) => (
                <Link key={course.id} to={`/courses/${course.id}`}>
                  {course.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4>Systems & Core</h4>
            <div className="footer-links">
              {COURSES.slice(4).map((course) => (
                <Link key={course.id} to={`/courses/${course.id}`}>
                  {course.name}
                </Link>
              ))}
              <Link to="/learn/html/html-1">Start Lesson 1</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} CodeNest. Built for beginners everywhere.</span>
          <span>Progress is saved privately in your browser via localStorage.</span>
        </div>
      </div>
    </footer>
  );
}
