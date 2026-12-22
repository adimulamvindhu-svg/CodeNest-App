import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, BookOpen, Terminal, Rocket, Layers } from 'lucide-react';
import { COURSES } from '../data/courses';
import { useProgress } from '../context/ProgressContext';
import HeroCodePreview from '../components/HeroCodePreview';
import CourseCard from '../components/CourseCard';
import RoadmapSection from '../components/RoadmapSection';

export default function HomePage() {
  const { getContinueTarget, overallStats } = useProgress();
  const continueTarget = getContinueTarget();

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-orb hero-orb-1" aria-hidden="true" />
        <div className="hero-orb hero-orb-2" aria-hidden="true" />

        <div className="container">
          <div className="hero-grid">
            <div className="animate-fade-up">
              <span className="eyebrow">
                <Sparkles size={13} /> Zero Experience Needed
              </span>

              <h1 className="hero-title">
                Learn Coding <span className="gradient-text">From Zero.</span>
              </h1>

              <p className="hero-desc">
                Not sure where to start? CodeNest walks you through your very first line of code in plain English — with bite-sized lessons, an interactive editor, instant feedback, quizzes, and real mini projects across 7 core languages.
              </p>

              <div className="hero-cta">
                <Link
                  to={`/learn/${continueTarget.course.id}/${continueTarget.lesson.id}`}
                  className="btn btn-primary btn-lg"
                >
                  {overallStats.completedCount > 0 ? 'Continue Learning' : 'Start Learning'}
                  <ArrowRight size={18} />
                </Link>
                <a href="#courses" className="btn btn-secondary btn-lg">
                  Explore Courses
                </a>
              </div>

              <div className="hero-highlights">
                <div className="hero-stat">
                  <span className="hero-stat-dot" />
                  <span>
                    <strong>7</strong> Languages
                  </span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat-dot" />
                  <span>
                    <strong>{overallStats.totalLessons}</strong> Interactive Modules
                  </span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat-dot" />
                  <span>
                    <strong>100%</strong> In-Browser & Saved Locally
                  </span>
                </div>
              </div>
            </div>

            <HeroCodePreview />
          </div>
        </div>
      </section>

      {/* Why CodeNest */}
      <section className="section" style={{ paddingTop: 28 }}>
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <BookOpen size={22} />
              </div>
              <h3>Plain-English Explanations</h3>
              <p>
                Every lesson skips confusing jargon and uses everyday analogies, short syntax examples, and clear takeaways.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon" style={{ background: 'rgba(59, 130, 246, 0.14)', borderColor: 'rgba(59, 130, 246, 0.3)', color: '#60a5fa' }}>
                <Terminal size={22} />
              </div>
              <h3>Practice Right in Your Browser</h3>
              <p>
                Edit HTML, CSS, JavaScript, Python, Java, C, and C++ side-by-side with live previews, output panels, and instant checks.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon" style={{ background: 'rgba(34, 211, 238, 0.12)', borderColor: 'rgba(34, 211, 238, 0.28)', color: '#22d3ee' }}>
                <Rocket size={22} />
              </div>
              <h3>Quizzes & Mini Projects</h3>
              <p>
                Lock in every skill with friendly knowledge checks and guided mini projects that track automatically to your dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="section" id="courses">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 18, marginBottom: 38 }}>
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="eyebrow">
                <Layers size={13} /> Curriculum
              </span>
              <h2 className="section-title">Choose Your First Language</h2>
              <p className="section-desc">
                Every course includes beginner explanations, syntax examples, practice exercises, quizzes, a mini project, and progress tracking.
              </p>
            </div>
            <Link to="/courses" className="btn btn-secondary">
              View All Courses <ArrowRight size={16} />
            </Link>
          </div>

          <div className="courses-grid">
            {COURSES.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Beginner Roadmap Section */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow">Step-By-Step Path</span>
            <h2 className="section-title">Your Beginner Learning Roadmap</h2>
            <p className="section-desc">
              Overwhelmed by choices? Follow this gentle four-stage sequence from your first webpage all the way to strong systems thinking.
            </p>
          </div>

          <RoadmapSection compact />

          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <Link to="/roadmap" className="btn btn-secondary btn-lg">
              Open Interactive Roadmap & Goal Finder <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Final Callout */}
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className="cta-panel">
            <span className="eyebrow" style={{ marginBottom: 14 }}>
              No Account Needed
            </span>
            <h2 className="section-title" style={{ marginBottom: 14 }}>
              Ready to write your first line of code?
            </h2>
            <p className="section-desc" style={{ maxWidth: 540, margin: '0 auto 28px' }}>
              Jump straight into the interactive CodeNest workspace. Your completed lessons, quiz scores, and code drafts save automatically in your browser.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 14 }}>
              <Link to="/learn/html/html-1" className="btn btn-primary btn-lg">
                Start HTML Lesson 1 <ArrowRight size={18} />
              </Link>
              <Link to="/dashboard" className="btn btn-secondary btn-lg">
                Open Student Dashboard
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
