import { htmlCourse } from './html';
import { cssCourse } from './css';
import { javascriptCourse } from './javascript';
import { pythonCourse } from './python';
import { javaCourse } from './java';
import { cCourse } from './c';
import { cppCourse } from './cpp';

export const COURSES = [
  htmlCourse,
  cssCourse,
  javascriptCourse,
  pythonCourse,
  javaCourse,
  cCourse,
  cppCourse,
];

export function getCourseById(courseId) {
  return COURSES.find((c) => c.id === courseId) || null;
}

export function getLessonById(courseId, lessonId) {
  const course = getCourseById(courseId);
  if (!course) return null;
  return course.lessons.find((l) => l.id === lessonId) || null;
}

export function getAllPracticeItems() {
  const items = [];
  for (const course of COURSES) {
    for (const lesson of course.lessons) {
      if (lesson.type === 'practice' || lesson.type === 'quiz' || lesson.type === 'project') {
        items.push({ ...lesson, course });
      }
    }
  }
  return items;
}
