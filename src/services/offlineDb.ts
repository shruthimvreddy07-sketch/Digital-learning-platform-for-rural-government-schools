import { AppDatabaseState, AppLanguage, ClassLevel, StudentProfile } from '../types/syllabus';

const DB_NAME = 'gramlearn_offline_db';
const DB_VERSION = 2;
const STORE_NAME = 'app_state';
const PDF_STORE_NAME = 'offline_pdfs';
const STATE_KEY = 'primary_state';
const LS_FALLBACK_KEY = 'gramlearn_offline_state_v1';

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getOffsetDateISO(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function createDefaultProfile(
  name: string,
  classLevel: ClassLevel,
  language: AppLanguage,
  avatarColor = '#14532D'
): StudentProfile {
  const today = getTodayISO();
  return {
    id: `profile_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name,
    classLevel,
    language,
    avatarColor,
    createdAt: Date.now(),
    completedChapterIds: [],
    completedChapterDates: {},
    recentChapterIds: [],
    bookmarkedPages: {},
    lastReadPage: {},
    quizAttempts: [],
    mistakes: [],
    studyLogs: [],
    studyDates: [today],
    bookmarkedPaperIds: [],
    savedOfflinePaperIds: [],
    sslcMockAttempts: [],
    lowStorageMode: false,
    downloadedChapterIds: [],
    localPdfMeta: {},
  };
}

export function createInitialDatabaseState(): AppDatabaseState {
  const defaultProfile = createDefaultProfile('Student 1', 10, 'en', '#14532D');
  return {
    onboardingComplete: false,
    activeProfileId: defaultProfile.id,
    profiles: [defaultProfile],
    importedCustomChapters: [],
  };
}

function openIDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
      if (!db.objectStoreNames.contains(PDF_STORE_NAME)) {
        db.createObjectStore(PDF_STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function loadAppState(): Promise<AppDatabaseState> {
  try {
    const db = await openIDB();
    const result = await new Promise<AppDatabaseState | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const getReq = store.get(STATE_KEY);
      getReq.onsuccess = () => resolve(getReq.result as AppDatabaseState | undefined);
      getReq.onerror = () => reject(getReq.error);
    });
    if (result && Array.isArray(result.profiles) && result.profiles.length > 0) {
      return result;
    }
  } catch {
    // Fallback to localStorage below
  }

  try {
    const raw = localStorage.getItem(LS_FALLBACK_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppDatabaseState;
      if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Ignore parse failure
  }

  return createInitialDatabaseState();
}

export async function saveAppState(state: AppDatabaseState): Promise<void> {
  try {
    localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(state));
  } catch {
    // Storage quota guard
  }
  try {
    const db = await openIDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const putReq = store.put(state, STATE_KEY);
      putReq.onsuccess = () => resolve();
      putReq.onerror = () => reject(putReq.error);
    });
  } catch {
    // localStorage copy remains saved
  }
}

export async function saveOfflinePdfBlob(key: string, blob: Blob): Promise<void> {
  const db = await openIDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(PDF_STORE_NAME, 'readwrite');
    const store = tx.objectStore(PDF_STORE_NAME);
    const req = store.put(blob, key);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

export async function loadOfflinePdfBlob(key: string): Promise<Blob | null> {
  try {
    const db = await openIDB();
    const res = await new Promise<Blob | undefined>((resolve, reject) => {
      const tx = db.transaction(PDF_STORE_NAME, 'readonly');
      const store = tx.objectStore(PDF_STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve(req.result as Blob | undefined);
      req.onerror = () => reject(req.error);
    });
    return res ?? null;
  } catch {
    return null;
  }
}

export async function deleteOfflinePdfBlob(key: string): Promise<void> {
  try {
    const db = await openIDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(PDF_STORE_NAME, 'readwrite');
      const store = tx.objectStore(PDF_STORE_NAME);
      const req = store.delete(key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Ignore
  }
}

export function calculateStudyStreak(studyDates: string[]): number {
  if (!studyDates.length) return 0;
  const dateSet = new Set(studyDates);
  const today = getTodayISO();
  const yesterday = getOffsetDateISO(1);

  if (!dateSet.has(today) && !dateSet.has(yesterday)) {
    return 0;
  }

  let streak = 0;
  let offset = dateSet.has(today) ? 0 : 1;
  while (dateSet.has(getOffsetDateISO(offset))) {
    streak += 1;
    offset += 1;
  }
  return streak;
}
