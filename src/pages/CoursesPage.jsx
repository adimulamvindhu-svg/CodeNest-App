import React, { useMemo, useState } from 'react';
import { Search, Layers } from 'lucide-react';
import { COURSES } from '../data/courses';
import CourseCard from '../components/CourseCard';

const FILTERS = ['All', 'Web', 'Scripting', 'Systems', 'Beginner', 'Intermediate'];

export default function CoursesPage() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((course) => {
      const matchesFilter =
        filter === 'All' || course.category === filter || course.level === filter;
      const matchesQuery =
        !q ||
        course.name.toLowerCase().includes(q) ||
        course.fullName.toLowerCase().includes(q) ||
        course.shortDesc.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [query, filter]);

  return (
    <div className="page-shell">
      <div className="container">
        <div className="section-header animate-fade-up">
          <span className="eyebrow">
            <Layers size={13} /> 7 Structured Courses
          </span>
          <h1 className="section-title">Explore All Courses</h1>
          <p className="section-desc">
            Start with HTML and CSS for instant visual wins, jump into Python for clean logic, or build strong foundations in Java, C, and C++.
          </p>
        </div>

        <div className="filter-bar">
          <div className="search-box">
            <Search size={17} />
            <input
              type="text"
              className="search-input"
              placeholder="Search languages (e.g. Python, Web, C++)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search courses"
            />
          </div>

          <div className="filter-pills" role="group" aria-label="Filter courses">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                className={`filter-pill ${filter === item ? 'active' : ''}`}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {filteredCourses.length > 0 ? (
          <div className="courses-grid animate-fade-in">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: 48 }}>
            <h3 style={{ marginBottom: 8 }}>No courses match "{query}"</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 18 }}>
              Try clearing your search or choosing another filter.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setQuery('');
                setFilter('All');
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
