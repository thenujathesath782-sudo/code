import { Lesson, Module } from '../types';
import { MODULES } from './modules';
import { LESSONS_PART_1 } from './lessonsPart1';
import { LESSONS_PART_2 } from './lessonsPart2';

export { MODULES };
export const ALL_LESSONS: Lesson[] = [...LESSONS_PART_1, ...LESSONS_PART_2];

export function getLessonsByModule(moduleId: string): Lesson[] {
  return ALL_LESSONS.filter((l) => l.moduleId === moduleId);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === lessonId);
}

export function getModuleById(moduleId: string): Module | undefined {
  return MODULES.find((m) => m.id === moduleId);
}

export function getNextLesson(lessonId: string): Lesson | undefined {
  const idx = ALL_LESSONS.findIndex((l) => l.id === lessonId);
  if (idx === -1 || idx + 1 >= ALL_LESSONS.length) return undefined;
  return ALL_LESSONS[idx + 1];
}

export function getPrevLesson(lessonId: string): Lesson | undefined {
  const idx = ALL_LESSONS.findIndex((l) => l.id === lessonId);
  if (idx <= 0) return undefined;
  return ALL_LESSONS[idx - 1];
}
