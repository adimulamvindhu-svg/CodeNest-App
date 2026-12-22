import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizPanel({ lesson, savedScore, onSubmitResult }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
  }, [lesson.id]);

  const total = lesson.questions.length;
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === total;

  const score = submitted
    ? lesson.questions.reduce((acc, q, idx) => acc + (answers[idx] === q.answerIndex ? 1 : 0), 0)
    : 0;
  const passed = submitted && score / total >= 0.6;

  const handleSubmit = () => {
    if (!allAnswered) return;
    const computed = lesson.questions.reduce(
      (acc, q, idx) => acc + (answers[idx] === q.answerIndex ? 1 : 0),
      0
    );
    setSubmitted(true);
    onSubmitResult(computed, total);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div>
      {savedScore && !submitted && (
        <div className="callout tip" style={{ marginTop: 0, marginBottom: 20 }}>
          <strong>
            <Award size={15} /> Previous Best
          </strong>
          You scored {savedScore.score}/{savedScore.total}{' '}
          {savedScore.passed ? '(Passed!)' : '— try again to score 60% or higher.'}
        </div>
      )}

      {lesson.questions.map((q, qIdx) => {
        const picked = answers[qIdx];
        return (
          <div className="quiz-card" key={qIdx}>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: 6, fontWeight: 600 }}>
              QUESTION {qIdx + 1} OF {total}
            </div>
            <div className="quiz-question">{q.question}</div>

            <div className="quiz-options">
              {q.options.map((opt, oIdx) => {
                let cls = 'quiz-option';
                if (!submitted && picked === oIdx) cls += ' selected';
                if (submitted) {
                  if (oIdx === q.answerIndex) cls += ' correct';
                  else if (picked === oIdx && oIdx !== q.answerIndex) cls += ' wrong';
                }

                return (
                  <button
                    key={oIdx}
                    type="button"
                    disabled={submitted}
                    className={cls}
                    onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                  >
                    <span className="quiz-letter">{LETTERS[oIdx]}</span>
                    <span style={{ flex: 1 }}>{opt}</span>
                    {submitted && oIdx === q.answerIndex && <CheckCircle2 size={18} color="#10b981" />}
                    {submitted && picked === oIdx && oIdx !== q.answerIndex && <XCircle size={18} color="#f43f5e" />}
                  </button>
                );
              })}
            </div>

            {submitted && (
              <div className="quiz-explanation">
                <strong>Explanation:</strong> {q.explanation}
              </div>
            )}
          </div>
        );
      })}

      {!submitted ? (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            {answeredCount} of {total} questions answered
          </span>
          <button
            type="button"
            className="btn btn-primary"
            disabled={!allAnswered}
            onClick={handleSubmit}
          >
            Submit Quiz
          </button>
        </div>
      ) : (
        <div className={`quiz-result-banner ${passed ? 'passed' : ''}`}>
          <div style={{ fontSize: '2.1rem', fontWeight: 800, marginBottom: 6 }}>
            {score} / {total}
          </div>
          <h3 style={{ marginBottom: 8 }}>
            {passed ? 'Quiz Passed! Module Marked Complete.' : 'Almost there! Review the hints and try again.'}
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: 16 }}>
            {passed
              ? 'Awesome work! You earned +30 bonus XP and your score is saved locally.'
              : 'Aim for at least 60% correct to pass this quiz.'}
          </p>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleReset}>
            <RotateCcw size={15} /> Retake Quiz
          </button>
        </div>
      )}
    </div>
  );
}
