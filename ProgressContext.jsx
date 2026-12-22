import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { COURSES, getCourseById, getLessonById } from '../data/courses';

const STORAGE_KEY = 'codenest_progress_v1';

const defaultState = {
  completedLessons: {}, // { [lessonId]: timestamp }
  quizScores: {}, // { [lessonId]: { score, total, passed, timestamp } }
  codeDrafts: {}, // { [lessonId]: string }
  lastVisited: null, // { courseId, lessonId, timestamp }
  recentActivity: [], // [{ id, type, courseId, lessonId, title, detail, timestamp }]
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return { ...defaultState, ...parsed };
  } catch {
    return defaultState;
  }
}

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [state, setState] = useState(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  const recordActivity = useCallback((prev, entry) => {
    const item = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: Date.now(),
      ...entry,
    };
    return [item, ...prev.recentActivity.filter((a) => !(a.lessonId === entry.lessonId && a.type === entry.type))].slice(0, 15);
  }, []);

  const markLessonComplete = useCallback(
    (courseId, lessonId, completed = true) => {
      const course = getCourseById(courseId);
      const lesson = getLessonById(courseId, lessonId);
      setState((prev) => {
        const nextCompleted = { ...prev.completedLessons };
        if (completed) {
          nextCompleted[lessonId] = Date.now();
        } else {
          delete nextCompleted[lessonId];
        }
        const nextActivity = completed
          ? recordActivity(prev, {
              type: lesson?.type === 'project' ? 'project' : lesson?.type === 'practice' ? 'practice' : 'lesson',
              courseId,
              lessonId,
              title: lesson?.title || lessonId,
              detail: course ? `Completed in ${course.name}` : 'Lesson completed',
            })
          : prev.recentActivity;
        return {
          ...prev,
          completedLessons: nextCompleted,
          recentActivity: nextActivity,
        };
      });
    },
    [recordActivity]
  );

  const recordQuizResult = useCallback(
    (courseId, lessonId, score, total) => {
      const passed = score / total >= 0.6;
      const course = getCourseById(courseId);
      const lesson = getLessonById(courseId, lessonId);
      setState((prev) => {
        const nextCompleted = { ...prev.completedLessons };
        if (passed) {
          nextCompleted[lessonId] = Date.now();
        }
        return {
          ...prev,
          completedLessons: nextCompleted,
          quizScores: {
            ...prev.quizScores,
            [lessonId]: { score, total, passed, timestamp: Date.now() },
          },
          recentActivity: recordActivity(prev, {
            type: 'quiz',
            courseId,
            lessonId,
            title: lesson?.title || 'Quiz',
            detail: `${course?.name || ''} quiz scored ${score}/${total}${passed ? ' (Passed)' : ''}`,
          }),
        };
      });
    },
    [recordActivity]
  );

  const visitLesson = useCallback((courseId, lessonId) => {
    setState((prev) => ({
      ...prev,
      lastVisited: { courseId, lessonId, timestamp: Date.now() },
    }));
  }, []);

  const saveCodeDraft = useCallback((lessonId, code) => {
    setState((prev) => ({
      ...prev,
      codeDrafts: { ...prev.codeDrafts, [lessonId]: code },
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setState(defaultState);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const getCourseProgress = useCallback(
    (courseId) => {
      const course = getCourseById(courseId);
      if (!course) return { completed: 0, total: 0, percent: 0, nextLessonId: null };
      const total = course.lessons.length;
      const completed = course.lessons.filter((l) => Boolean(state.completedLessons[l.id])).length;
      const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
      const firstUnfinished = course.lessons.find((l) => !state.completedLessons[l.id]);
      return {
        completed,
        total,
        percent,
        isComplete: total > 0 && completed === total,
        nextLessonId: firstUnfinished ? firstUnfinished.id : course.lessons[0]?.id || null,
      };
    },
    [state.completedLessons]
  );

  const overallStats = useMemo(() => {
    const totalLessons = COURSES.reduce((acc, c) => acc + c.lessons.length, 0);
    const completedCount = Object.keys(state.completedLessons).filter((id) =>
      COURSES.some((c) => c.lessons.some((l) => l.id === id))
    ).length;
    const coursesStarted = COURSES.filter((c) => c.lessons.some((l) => state.completedLessons[l.id])).length;
    const coursesCompleted = COURSES.filter(
      (c) => c.lessons.length > 0 && c.lessons.every((l) => state.completedLessons[l.id])
    ).length;
    const quizzesPassed = Object.values(state.quizScores).filter((q) => q.passed).length;
    const xp = completedCount * 50 + quizzesPassed * 30;
    const percent = totalLessons === 0 ? 0 : Math.round((completedCount / totalLessons) * 100);
    return {
      totalLessons,
      completedCount,
      coursesStarted,
      coursesCompleted,
      quizzesPassed,
      xp,
      percent,
    };
  }, [state.completedLessons, state.quizScores]);

  const getContinueTarget = useCallback(() => {
    if (state.lastVisited) {
      const course = getCourseById(state.lastVisited.courseId);
      const lesson = getLessonById(state.lastVisited.courseId, state.lastVisited.lessonId);
      if (course && lesson) {
        return { course, lesson };
      }
    }
    for (const course of COURSES) {
      const next = course.lessons.find((l) => !state.completedLessons[l.id]);
      if (next) return { course, lesson: next };
    }
    return { course: COURSES[0], lesson: COURSES[0].lessons[0] };
  }, [state.lastVisited, state.completedLessons]);

  const value = useMemo(
    () => ({
      ...state,
      overallStats,
      markLessonComplete,
      recordQuizResult,
      visitLesson,
      saveCodeDraft,
      resetProgress,
      getCourseProgress,
      getContinueTarget,
    }),
    [
      state,
      overallStats,
      markLessonComplete,
      recordQuizResult,
      visitLesson,
      saveCodeDraft,
      resetProgress,
      getCourseProgress,
      getContinueTarget,
    ]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
