import { ChapterData, ClassLevel, SubjectInfo, SubjectKey } from '../types/syllabus';
import { CLASS_8_SUBJECTS } from './syllabus8';
import { CLASS_9_SUBJECTS } from './syllabus9';
import { CLASS_10_SUBJECTS } from './syllabus10';

export function getSubjectsForClass(
  classLevel: ClassLevel,
  importedChapters: ChapterData[] = []
): SubjectInfo[] {
  const baseSubjects =
    classLevel === 8
      ? CLASS_8_SUBJECTS
      : classLevel === 9
        ? CLASS_9_SUBJECTS
        : CLASS_10_SUBJECTS;

  if (!importedChapters.length) {
    return baseSubjects;
  }

  return baseSubjects.map((subject) => {
    const extras = importedChapters.filter(
      (ch) => ch.classLevel === classLevel && ch.subjectKey === subject.key
    );
    if (!extras.length) return subject;

    const merged = [...subject.chapters];
    for (const extra of extras) {
      const idx = merged.findIndex((c) => c.id === extra.id);
      if (idx >= 0) {
        merged[idx] = extra;
      } else {
        merged.push(extra);
      }
    }
    merged.sort((a, b) => a.number - b.number);
    return { ...subject, chapters: merged };
  });
}

export function getAllChaptersForClass(
  classLevel: ClassLevel,
  importedChapters: ChapterData[] = []
): ChapterData[] {
  return getSubjectsForClass(classLevel, importedChapters).flatMap((s) => s.chapters);
}

export function findChapterById(
  chapterId: string,
  importedChapters: ChapterData[] = []
): ChapterData | undefined {
  const all = [
    ...getAllChaptersForClass(8, importedChapters),
    ...getAllChaptersForClass(9, importedChapters),
    ...getAllChaptersForClass(10, importedChapters),
  ];
  return all.find((c) => c.id === chapterId);
}

export function findSubject(
  classLevel: ClassLevel,
  subjectKey: SubjectKey,
  importedChapters: ChapterData[] = []
): SubjectInfo | undefined {
  return getSubjectsForClass(classLevel, importedChapters).find((s) => s.key === subjectKey);
}
