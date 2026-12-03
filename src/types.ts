export type CourseType = 'theory' | 'lab' | 'tutorial' | 'project' | 'other';

export interface TimeSlot {
  id: string;
  label: string; // e.g. "8:20 - 9:50"
  group: 'morning' | 'afternoon';
  isBreak?: boolean;
}

export interface Room {
  id: string;
  name: string; // e.g. "Room 407", "Lab 2"
  type: 'Theory' | 'Lab' | 'Tutorial' | 'Auditorium' | 'Other';
  capacity?: number;
}

export interface Batch {
  id: string;
  name: string; // e.g. "L1T1", "L2T1", "Grade 10-A"
  department?: string;
  studentCount?: number;
}

export interface TeacherPreference {
  day: string;
  slotIndex: number;
}

export interface Teacher {
  id: string;
  name: string; // e.g. "Prof. M. A. H. Khan"
  initial: string; // e.g. "MAH"
  priority: number; // 1 = Highest priority
  email?: string;
  maxClassesPerDay?: number;
  prefs: TeacherPreference[]; // Click sequence of preferred slots
}

export interface Course {
  id: string;
  code: string; // e.g. "ICE 3143"
  title: string; // e.g. "Digital Signal Processing"
  teacherId: string;
  roomId: string;
  batchId: string;
  type: CourseType;
  sessionsPerWeek: number; // e.g. 2 sessions a week
  durationSlots: number; // 1, 2, or 3 consecutive slots
  color?: string;
}

export interface RoutineEntry {
  id: string;
  courseId: string;
  day: string;
  startSlotIndex: number;
  durationSlots: number;
  isManualOverride?: boolean;
}

export interface UnscheduledCourse {
  course: Course;
  sessionIndex: number;
  reason: string;
}

export interface ConflictDiagnostic {
  type: 'teacher' | 'room' | 'batch' | 'boundary' | 'group_split';
  message: string;
  courseCode: string;
  day?: string;
  slotLabel?: string;
}

export interface ProjectState {
  title: string;
  days: string[];
  slots: TimeSlot[];
  rooms: Room[];
  batches: Batch[];
  teachers: Teacher[];
  courses: Course[];
  routine: RoutineEntry[];
  unscheduled: UnscheduledCourse[];
}

export interface ElectronAPI {
  loadProjectState: () => Promise<ProjectState>;
  saveProjectState: (state: ProjectState) => Promise<{ success: boolean; error?: string }>;
  isElectron?: boolean;
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI;
  }
}

