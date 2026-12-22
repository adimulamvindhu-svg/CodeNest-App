import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  HelpCircle,
  Info,
  Lightbulb,
  Menu,
  Play,
  Rocket,
  RotateCcw,
  Sparkles,
  Terminal,
  Trash2,
  XCircle,
} from 'lucide-react';
import { getCourseById } from '../data/courses';
import { useProgress } from '../context/ProgressContext';
import { evaluateChecks, runCode } from '../utils/codeRunner';
import LanguageBadge from '../components/LanguageBadge';
import QuizPanel from '../components/QuizPanel';

function getLessonIcon(type) {
  if (type === 'practice') return Code2;
  if (type === 'quiz') return HelpCircle;
  if (type === 'project') return Rocket;
  return BookOpen;
}

export default function WorkspacePage() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const {
    completedLessons,
    quizScores,
    codeDrafts,
    markLessonComplete,
    recordQuizResult,
    visitLesson,
    saveCodeDraft,
    getCourseProgress,
  } = useProgress();

  const course = getCourseById(courseId);
  const lessonIndex = course ? course.lessons.findIndex((l) => l.id === lessonId) : -1;
  const lesson = course && lessonIndex >= 0 ? course.lessons[lessonIndex] : course?.lessons[0] || null;
  const resolvedIndex = course && lesson ? course.lessons.findIndex((l) => l.id === lesson.id) : 0;

  const isQuiz = lesson?.type === 'quiz';
  const isWebLang = course?.id === 'html' || course?.id === 'css';
  const isSimulatedLang = course && ['python', 'java', 'c', 'cpp'].includes(course.id);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [code, setCode] = useState('');
  const [runResult, setRunResult] = useState(null);
  const [checkResults, setCheckResults] = useState(null);
  const [outputTab, setOutputTab] = useState('output');
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [copiedKey, setCopiedKey] = useState('');
  const [feedbackBanner, setFeedbackBanner] = useState(null);
  const textareaRef = useRef(null);

  // Sync editor and output state when switching lessons
  useEffect(() => {
    if (!course || !lesson) return;
    visitLesson(course.id, lesson.id);
    setSidebarOpen(false);
    setShowHint(false);
    setShowSolution(false);
    setCheckResults(null);
    setFeedbackBanner(null);
    setOutputTab('output');

    if (lesson.type !== 'quiz') {
      const initialCode = codeDrafts[lesson.id] ?? lesson.starterCode ?? '';
      setCode(initialCode);
      // Auto-render live preview for HTML & CSS so students see it immediately
      if (course.id === 'html' || course.id === 'css') {
        setRunResult(runCode(course.id, initialCode, { previewHtml: lesson.previewHtml }));
      } else {
        setRunResult(null);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId, lesson?.id]);

  // Persist code drafts smoothly
  useEffect(() => {
    if (!lesson || lesson.type === 'quiz') return;
    const timer = setTimeout(() => {
      if (code !== (lesson.starterCode ?? '')) {
        saveCodeDraft(lesson.id, code);
      }
    }, 350);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, lesson?.id]);

  const lineNumbers = useMemo(() => {
    const count = Math.max(1, code.split('\n').length);
    return Array.from({ length: count }, (_, i) => i + 1);
  }, [code]);

  if (!course || !lesson) {
    return (
      <div className="page-shell">
        <div className="container">
          <div className="card" style={{ textAlign: 'center', padding: 48 }}>
            <h2 style={{ marginBottom: 10 }}>Lesson not found</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
              Head back to the course catalog to pick a valid lesson.
            </p>
            <Link to="/courses" className="btn btn-primary">
              Browse Courses
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const prog = getCourseProgress(course.id);
  const isCompleted = Boolean(completedLessons[lesson.id]);
  const prevLesson = resolvedIndex > 0 ? course.lessons[resolvedIndex - 1] : null;
  const nextLesson = resolvedIndex < course.lessons.length - 1 ? course.lessons[resolvedIndex + 1] : null;

  const handleRun = () => {
    const result = runCode(course.id, code, { previewHtml: lesson.previewHtml });
    setRunResult(result);
    setOutputTab('output');
    return result;
  };

  const handleCheckSolution = () => {
    const result = handleRun();
    if (!lesson.checks || lesson.checks.length === 0) return;
    const evaluated = evaluateChecks(lesson.checks, code, result);
    setCheckResults(evaluated);
    setOutputTab('checks');
    const allPassed = evaluated.every((c) => c.passed);
    if (allPassed) {
      markLessonComplete(course.id, lesson.id, true);
      setFeedbackBanner({
        type: 'success',
        text: 'All checks passed! Great job — this module is now marked complete (+50 XP).',
      });
    } else {
      const remaining = evaluated.filter((c) => !c.passed).length;
      setFeedbackBanner({
        type: 'warning',
        text: `Almost there! ${remaining} check${remaining > 1 ? 's' : ''} still need attention. Review the feedback tab or click Show Hint.`,
      });
    }
  };

  const handleResetCode = () => {
    setCode(lesson.starterCode || '');
    setCheckResults(null);
    setFeedbackBanner(null);
    saveCodeDraft(lesson.id, lesson.starterCode || '');
    if (isWebLang) {
      setRunResult(runCode(course.id, lesson.starterCode || '', { previewHtml: lesson.previewHtml }));
    } else {
      setRunResult(null);
    }
  };

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1500);
    } catch {
      // Ignore clipboard failures gracefully
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = textareaRef.current;
      if (!el) return;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const next = `${code.slice(0, start)}  ${code.slice(end)}`;
      setCode(next);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 2;
      });
    }
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRun();
    }
  };

  return (
    <div className="workspace-shell">
      <div
        className={`sidebar-backdrop ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`workspace-sidebar ${sidebarOpen ? 'open' : ''}`} aria-label="Course lessons">
        <div className="sidebar-header">
          <Link to={`/courses/${course.id}`} className="sidebar-back">
            <ArrowLeft size={14} /> Back to {course.name} Overview
          </Link>
          <div className="sidebar-course-row">
            <LanguageBadge course={course} size="sm" />
            <div>
              <h2>{course.name}</h2>
              <p>
                {prog.completed}/{prog.total} done ({prog.percent}%)
              </p>
            </div>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${prog.percent}%` }} />
          </div>
        </div>

        <nav className="sidebar-lessons">
          {course.lessons.map((item, idx) => {
            const active = item.id === lesson.id;
            const done = Boolean(completedLessons[item.id]);
            const Icon = done ? CheckCircle2 : getLessonIcon(item.type);
            return (
              <button
                key={item.id}
                type="button"
                className={`sidebar-lesson-btn ${active ? 'active' : ''} ${done ? 'done' : ''}`}
                onClick={() => navigate(`/learn/${course.id}/${item.id}`)}
              >
                <span className="sidebar-lesson-icon">
                  <Icon size={15} />
                </span>
                <span className="sidebar-lesson-text">
                  <div className="sidebar-lesson-title">
                    {idx + 1}. {item.title}
                  </div>
                  <div className="sidebar-lesson-type">
                    {item.type} • {item.duration}
                  </div>
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Workspace */}
      <div className="workspace-main">
        <div className="workspace-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm sidebar-toggle-btn"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={16} /> Lessons
            </button>
            <span className="badge badge-purple">
              Lesson {resolvedIndex + 1} of {course.lessons.length}
            </span>
            <span className="badge" style={{ textTransform: 'capitalize' }}>
              {lesson.type}
            </span>
          </div>

          <button
            type="button"
            className={`btn btn-sm ${isCompleted ? 'btn-success' : 'btn-secondary'}`}
            onClick={() => markLessonComplete(course.id, lesson.id, !isCompleted)}
          >
            <CheckCircle2 size={15} />
            {isCompleted ? 'Completed' : 'Mark Complete'}
          </button>
        </div>

        <div className={`workspace-split ${isQuiz ? 'quiz-full' : ''}`}>
          {/* Lesson Content Pane */}
          <div className="lesson-pane">
            <div className="lesson-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span className="badge badge-blue">{course.name}</span>
                <span className="badge">{lesson.duration}</span>
                {isCompleted && (
                  <span className="badge badge-success">
                    <CheckCircle2 size={12} /> Saved
                  </span>
                )}
              </div>
              <h1 className="lesson-title">{lesson.title}</h1>
              <p className="lesson-summary">{lesson.summary}</p>
            </div>

            {feedbackBanner && (
              <div
                className={`callout ${feedbackBanner.type === 'success' ? '' : 'tip'}`}
                style={{
                  borderColor:
                    feedbackBanner.type === 'success'
                      ? 'var(--success-border)'
                      : 'var(--warning-border)',
                  background:
                    feedbackBanner.type === 'success' ? 'var(--success-bg)' : 'var(--warning-bg)',
                  color: feedbackBanner.type === 'success' ? '#a7f3d0' : '#fde68a',
                  marginBottom: 20,
                }}
              >
                <strong style={{ color: 'inherit' }}>
                  {feedbackBanner.type === 'success' ? (
                    <CheckCircle2 size={15} />
                  ) : (
                    <Lightbulb size={15} />
                  )}
                  {feedbackBanner.type === 'success' ? 'Success!' : 'Keep Going'}
                </strong>
                {feedbackBanner.text}
              </div>
            )}

            {/* Regular Lesson Sections */}
            {lesson.sections?.map((sec, sIdx) => (
              <section className="lesson-section" key={sIdx}>
                <h3>{sec.heading}</h3>
                {sec.paragraphs?.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
                {sec.bullets && (
                  <ul className="lesson-list">
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                )}
                {sec.code && (
                  <div className="syntax-box">
                    <div className="syntax-box-head">
                      <span>{sec.codeTitle || course.fileName}</span>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ padding: '3px 8px', fontSize: '0.72rem' }}
                        onClick={() => handleCopy(sec.code, `sec-${sIdx}`)}
                      >
                        {copiedKey === `sec-${sIdx}` ? (
                          <>
                            <Check size={12} /> Copied
                          </>
                        ) : (
                          <>
                            <Copy size={12} /> Copy
                          </>
                        )}
                      </button>
                    </div>
                    <pre>{sec.code}</pre>
                  </div>
                )}
                {sec.tip && (
                  <div className="callout tip">
                    <strong>
                      <Sparkles size={14} /> Beginner Tip
                    </strong>
                    {sec.tip}
                  </div>
                )}
                {sec.note && (
                  <div className="callout">
                    <strong>
                      <Info size={14} /> Good to Know
                    </strong>
                    {sec.note}
                  </div>
                )}
              </section>
            ))}

            {/* Practice / Mini Project Task Card */}
            {(lesson.type === 'practice' || lesson.type === 'project') && (
              <div className="task-card">
                <h4>
                  {lesson.type === 'project' ? <Rocket size={16} /> : <Code2 size={16} />}
                  {lesson.type === 'project' ? 'Project Goal' : 'Your Challenge'}
                </h4>
                <p style={{ fontSize: '0.94rem', color: '#e2e8f0', lineHeight: 1.65, marginBottom: 14 }}>
                  {lesson.task}
                </p>

                <ul className="lesson-list">
                  {lesson.requirements?.map((req, rIdx) => {
                    const checked = checkResults?.[rIdx]?.passed;
                    return (
                      <li key={rIdx} style={{ color: checked ? '#6ee7b7' : '#cbd5e1' }}>
                        {req}
                      </li>
                    );
                  })}
                </ul>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setShowHint((h) => !h)}
                  >
                    <Lightbulb size={14} /> {showHint ? 'Hide Hint' : 'Show Hint'}
                  </button>
                  {lesson.solutionCode && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => setShowSolution((s) => !s)}
                    >
                      {showSolution ? 'Hide Solution' : 'View Solution'}
                    </button>
                  )}
                </div>

                {showHint && lesson.hint && <div className="hint-panel">{lesson.hint}</div>}

                {showSolution && lesson.solutionCode && (
                  <div className="syntax-box" style={{ marginTop: 14 }}>
                    <div className="syntax-box-head">
                      <span>Sample Solution</span>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ padding: '3px 8px', fontSize: '0.72rem' }}
                        onClick={() => setCode(lesson.solutionCode)}
                      >
                        Load into Editor
                      </button>
                    </div>
                    <pre>{lesson.solutionCode}</pre>
                  </div>
                )}
              </div>
            )}

            {/* Quiz Mode */}
            {isQuiz && (
              <QuizPanel
                lesson={lesson}
                savedScore={quizScores[lesson.id]}
                onSubmitResult={(score, total) => recordQuizResult(course.id, lesson.id, score, total)}
              />
            )}

            {/* Footer Prev / Next Nav */}
            <div className="lesson-footer-nav">
              {prevLesson ? (
                <Link
                  to={`/learn/${course.id}/${prevLesson.id}`}
                  className="btn btn-secondary btn-sm"
                >
                  <ArrowLeft size={15} /> Previous Lesson
                </Link>
              ) : (
                <Link to={`/courses/${course.id}`} className="btn btn-ghost btn-sm">
                  <ArrowLeft size={15} /> Course Overview
                </Link>
              )}

              {nextLesson ? (
                <Link
                  to={`/learn/${course.id}/${nextLesson.id}`}
                  className="btn btn-primary btn-sm"
                >
                  Next Lesson <ArrowRight size={15} />
                </Link>
              ) : (
                <Link to="/dashboard" className="btn btn-success btn-sm">
                  View Dashboard <ArrowRight size={15} />
                </Link>
              )}
            </div>
          </div>

          {/* Code Editor + Output Pane */}
          {!isQuiz && (
            <div className="editor-pane">
              <div className="editor-pane-header">
                <div className="editor-file-pill">
                  <Terminal size={13} color={course.color} />
                  <span>{course.fileName}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => handleCopy(code, 'editor')}
                    title="Copy code"
                  >
                    {copiedKey === 'editor' ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedKey === 'editor' ? 'Copied' : 'Copy'}</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={handleResetCode}
                    title="Reset to starter code"
                  >
                    <RotateCcw size={14} /> Reset
                  </button>
                </div>
              </div>

              <div className="code-input-wrap">
                <div className="line-numbers" aria-hidden="true">
                  {lineNumbers.map((num) => (
                    <div key={num}>{num}</div>
                  ))}
                </div>
                <textarea
                  ref={textareaRef}
                  className="code-textarea"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  onKeyDown={handleKeyDown}
                  spellCheck={false}
                  autoCapitalize="off"
                  autoCorrect="off"
                  aria-label={`${course.name} code editor`}
                />
              </div>

              <div className="editor-action-bar">
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button type="button" className="btn btn-primary btn-sm" onClick={handleRun}>
                    <Play size={14} fill="currentColor" /> Run Code
                  </button>
                  {lesson.checks?.length > 0 && (
                    <button
                      type="button"
                      className="btn btn-success btn-sm"
                      onClick={handleCheckSolution}
                    >
                      <CheckCircle2 size={14} /> Check Solution
                    </button>
                  )}
                </div>

                <span className="sim-note">
                  {isSimulatedLang
                    ? `${course.name} browser simulator (Ctrl+Enter to run)`
                    : isWebLang
                    ? 'Live browser preview (Ctrl+Enter)'
                    : 'Live JS runner (Ctrl+Enter)'}
                </span>
              </div>

              {/* Output Panel */}
              <div className="output-pane">
                <div className="output-tabs">
                  <div className="output-tab-group">
                    <button
                      type="button"
                      className={`output-tab-btn ${outputTab === 'output' ? 'active' : ''}`}
                      onClick={() => setOutputTab('output')}
                    >
                      {isWebLang ? 'Live Preview' : 'Output Console'}
                    </button>
                    {lesson.checks?.length > 0 && (
                      <button
                        type="button"
                        className={`output-tab-btn ${outputTab === 'checks' ? 'active' : ''}`}
                        onClick={() => setOutputTab('checks')}
                      >
                        Feedback{checkResults ? ` (${checkResults.filter((c) => c.passed).length}/${checkResults.length})` : ''}
                      </button>
                    )}
                  </div>

                  {!isWebLang && outputTab === 'output' && runResult && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ padding: '3px 8px', fontSize: '0.72rem' }}
                      onClick={() => setRunResult(null)}
                    >
                      <Trash2 size={12} /> Clear
                    </button>
                  )}
                </div>

                <div className="output-content" style={isWebLang && outputTab === 'output' ? { padding: 8 } : undefined}>
                  {outputTab === 'checks' ? (
                    checkResults ? (
                      <div className="checks-list">
                        {checkResults.map((c, idx) => (
                          <div key={idx} className={`check-item ${c.passed ? 'pass' : 'fail'}`}>
                            {c.passed ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                            <span>{c.label}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="output-empty">
                        Click "Check Solution" to validate your code against every requirement.
                      </p>
                    )
                  ) : !runResult ? (
                    <p className="output-empty">
                      Click <strong>Run Code</strong> above to see your {course.name} output appear here.
                    </p>
                  ) : runResult.mode === 'preview' ? (
                    <iframe
                      title={`${course.name} Live Preview`}
                      className="output-iframe"
                      sandbox="allow-scripts"
                      srcDoc={runResult.html}
                    />
                  ) : (
                    <div>
                      {runResult.logs.map((entry, idx) => (
                        <div key={idx} className={`output-line ${entry.type}`}>
                          {entry.text}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
