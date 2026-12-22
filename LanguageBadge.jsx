import React from 'react';

export default function LanguageBadge({ course, size = 'md' }) {
  return (
    <div
      className={`lang-badge lang-badge-${size}`}
      style={{
        background: course.bgGradient,
        color: course.color,
        borderColor: `${course.color}44`,
        boxShadow: `0 6px 20px ${course.color}1e`,
      }}
      aria-label={`${course.name} symbol`}
    >
      {course.symbol}
    </div>
  );
}
