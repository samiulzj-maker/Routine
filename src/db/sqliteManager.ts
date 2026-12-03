import initSqlJs, { Database } from 'sql.js';
import fs from 'fs';
import path from 'path';
import { ProjectState, Room, Teacher, Course, Batch, TimeSlot, RoutineEntry, UnscheduledCourse } from '../types';
import { UNIVERSITY_SAMPLE_PROJECT } from '../data/sampleData';

let dbInstance: Database | null = null;
let currentDbPath: string = path.join(process.cwd(), 'database.db');

export function setDatabasePath(customPath: string) {
  currentDbPath = customPath;
}

export function getDatabasePath(): string {
  return currentDbPath;
}

/**
 * Initializes sql.js Database instance, creates tables if not present,
 * and seeds baseline sample data if database is empty.
 */
export async function getDatabase(): Promise<Database> {
  if (dbInstance) return dbInstance;

  const SQL = await initSqlJs();

  // Ensure parent directory exists
  const dir = path.dirname(currentDbPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  // Load existing database file from disk if present
  if (fs.existsSync(currentDbPath)) {
    try {
      const fileBuffer = fs.readFileSync(currentDbPath);
      dbInstance = new SQL.Database(fileBuffer);
    } catch (err) {
      console.error('Error reading existing database.db, creating fresh database:', err);
      dbInstance = new SQL.Database();
    }
  } else {
    dbInstance = new SQL.Database();
  }

  // Create Schema Tables
  dbInstance.exec(`
    CREATE TABLE IF NOT EXISTS app_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS days (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      sort_order INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS time_slots (
      id TEXT PRIMARY KEY,
      label TEXT NOT NULL,
      slot_group TEXT NOT NULL,
      is_break INTEGER DEFAULT 0,
      sort_order INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS rooms (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      capacity INTEGER
    );

    CREATE TABLE IF NOT EXISTS batches (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      department TEXT,
      student_count INTEGER
    );

    CREATE TABLE IF NOT EXISTS teachers (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      initial TEXT NOT NULL,
      priority INTEGER NOT NULL,
      email TEXT,
      max_classes_per_day INTEGER,
      prefs TEXT
    );

    CREATE TABLE IF NOT EXISTS courses (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL,
      title TEXT NOT NULL,
      teacher_id TEXT NOT NULL,
      room_id TEXT NOT NULL,
      batch_id TEXT NOT NULL,
      type TEXT NOT NULL,
      sessions_per_week INTEGER NOT NULL,
      duration_slots INTEGER NOT NULL,
      color TEXT
    );

    CREATE TABLE IF NOT EXISTS routine (
      id TEXT PRIMARY KEY,
      course_id TEXT NOT NULL,
      day TEXT NOT NULL,
      start_slot_index INTEGER NOT NULL,
      duration_slots INTEGER NOT NULL,
      is_manual_override INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS unscheduled (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      course_id TEXT NOT NULL,
      session_index INTEGER NOT NULL,
      reason TEXT NOT NULL
    );
  `);

  // Check if database is empty. If so, seed initial sample project data.
  const checkRooms = dbInstance.exec("SELECT COUNT(*) as cnt FROM rooms");
  const roomCount = checkRooms.length > 0 && checkRooms[0].values.length > 0 ? (checkRooms[0].values[0][0] as number) : 0;

  if (roomCount === 0) {
    console.log('Database empty. Seeding initial timetable data into SQLite database.db...');
    saveProjectStateToDb(UNIVERSITY_SAMPLE_PROJECT, dbInstance);
  }

  saveDatabaseToDisk(dbInstance);
  return dbInstance;
}

/**
 * Saves current SQLite database instance buffer to disk as database.db
 */
export function saveDatabaseToDisk(db: Database = dbInstance!) {
  if (!db) return;
  try {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(currentDbPath, buffer);
  } catch (err) {
    console.error('Failed to write database.db to disk:', err);
  }
}

/**
 * Saves full ProjectState to SQLite database
 */
export function saveProjectStateToDb(state: ProjectState, db: Database = dbInstance!) {
  if (!db) return;

  db.exec('BEGIN TRANSACTION;');

  try {
    // 1. Settings
    db.exec("INSERT OR REPLACE INTO app_settings (key, value) VALUES ('title', '" + escapeSql(state.title) + "');");

    // 2. Days
    db.exec("DELETE FROM days;");
    state.days.forEach((day, index) => {
      db.exec(`INSERT INTO days (name, sort_order) VALUES ('${escapeSql(day)}', ${index});`);
    });

    // 3. Time Slots
    db.exec("DELETE FROM time_slots;");
    state.slots.forEach((slot, index) => {
      db.exec(`INSERT INTO time_slots (id, label, slot_group, is_break, sort_order) VALUES ('${escapeSql(slot.id)}', '${escapeSql(slot.label)}', '${escapeSql(slot.group)}', ${slot.isBreak ? 1 : 0}, ${index});`);
    });

    // 4. Rooms
    db.exec("DELETE FROM rooms;");
    state.rooms.forEach((room) => {
      db.exec(`INSERT INTO rooms (id, name, type, capacity) VALUES ('${escapeSql(room.id)}', '${escapeSql(room.name)}', '${escapeSql(room.type)}', ${room.capacity || 'NULL'});`);
    });

    // 5. Batches
    db.exec("DELETE FROM batches;");
    state.batches.forEach((batch) => {
      db.exec(`INSERT INTO batches (id, name, department, student_count) VALUES ('${escapeSql(batch.id)}', '${escapeSql(batch.name)}', ${batch.department ? `'${escapeSql(batch.department)}'` : 'NULL'}, ${batch.studentCount || 'NULL'});`);
    });

    // 6. Teachers
    db.exec("DELETE FROM teachers;");
    state.teachers.forEach((teacher) => {
      const prefsJson = JSON.stringify(teacher.prefs || []);
      db.exec(`INSERT INTO teachers (id, name, initial, priority, email, max_classes_per_day, prefs) VALUES ('${escapeSql(teacher.id)}', '${escapeSql(teacher.name)}', '${escapeSql(teacher.initial)}', ${teacher.priority}, ${teacher.email ? `'${escapeSql(teacher.email)}'` : 'NULL'}, ${teacher.maxClassesPerDay || 'NULL'}, '${escapeSql(prefsJson)}');`);
    });

    // 7. Courses
    db.exec("DELETE FROM courses;");
    state.courses.forEach((course) => {
      db.exec(`INSERT INTO courses (id, code, title, teacher_id, room_id, batch_id, type, sessions_per_week, duration_slots, color) VALUES ('${escapeSql(course.id)}', '${escapeSql(course.code)}', '${escapeSql(course.title)}', '${escapeSql(course.teacherId)}', '${escapeSql(course.roomId)}', '${escapeSql(course.batchId)}', '${escapeSql(course.type)}', ${course.sessionsPerWeek}, ${course.durationSlots}, ${course.color ? `'${escapeSql(course.color)}'` : 'NULL'});`);
    });

    // 8. Routine
    db.exec("DELETE FROM routine;");
    state.routine.forEach((entry) => {
      db.exec(`INSERT INTO routine (id, course_id, day, start_slot_index, duration_slots, is_manual_override) VALUES ('${escapeSql(entry.id)}', '${escapeSql(entry.courseId)}', '${escapeSql(entry.day)}', ${entry.startSlotIndex}, ${entry.durationSlots}, ${entry.isManualOverride ? 1 : 0});`);
    });

    // 9. Unscheduled
    db.exec("DELETE FROM unscheduled;");
    (state.unscheduled || []).forEach((u) => {
      db.exec(`INSERT INTO unscheduled (course_id, session_index, reason) VALUES ('${escapeSql(u.course.id)}', ${u.sessionIndex}, '${escapeSql(u.reason)}');`);
    });

    db.exec('COMMIT;');
    saveDatabaseToDisk(db);
  } catch (err) {
    db.exec('ROLLBACK;');
    console.error('Error saving project state to SQLite:', err);
    throw err;
  }
}

/**
 * Loads complete ProjectState from SQLite database
 */
export async function loadProjectStateFromDb(): Promise<ProjectState> {
  const db = await getDatabase();

  // 1. Settings
  let title = "Academic Class Routine Timetable";
  const settingsRes = db.exec("SELECT value FROM app_settings WHERE key = 'title'");
  if (settingsRes.length > 0 && settingsRes[0].values.length > 0) {
    title = settingsRes[0].values[0][0] as string;
  }

  // 2. Days
  const daysRes = db.exec("SELECT name FROM days ORDER BY sort_order ASC");
  const days: string[] = daysRes.length > 0 ? daysRes[0].values.map((v) => v[0] as string) : [];

  // 3. Slots
  const slotsRes = db.exec("SELECT id, label, slot_group, is_break FROM time_slots ORDER BY sort_order ASC");
  const slots: TimeSlot[] = slotsRes.length > 0 ? slotsRes[0].values.map((v) => ({
    id: v[0] as string,
    label: v[1] as string,
    group: v[2] as 'morning' | 'afternoon',
    isBreak: Boolean(v[3]),
  })) : [];

  // 4. Rooms
  const roomsRes = db.exec("SELECT id, name, type, capacity FROM rooms ORDER BY name ASC");
  const rooms: Room[] = roomsRes.length > 0 ? roomsRes[0].values.map((v) => ({
    id: v[0] as string,
    name: v[1] as string,
    type: v[2] as Room['type'],
    capacity: v[3] !== null ? (v[3] as number) : undefined,
  })) : [];

  // 5. Batches
  const batchesRes = db.exec("SELECT id, name, department, student_count FROM batches ORDER BY name ASC");
  const batches: Batch[] = batchesRes.length > 0 ? batchesRes[0].values.map((v) => ({
    id: v[0] as string,
    name: v[1] as string,
    department: v[2] !== null ? (v[2] as string) : undefined,
    studentCount: v[3] !== null ? (v[3] as number) : undefined,
  })) : [];

  // 6. Teachers
  const teachersRes = db.exec("SELECT id, name, initial, priority, email, max_classes_per_day, prefs FROM teachers ORDER BY priority ASC, name ASC");
  const teachers: Teacher[] = teachersRes.length > 0 ? teachersRes[0].values.map((v) => {
    let prefs = [];
    try {
      if (v[6]) prefs = JSON.parse(v[6] as string);
    } catch {
      prefs = [];
    }
    return {
      id: v[0] as string,
      name: v[1] as string,
      initial: v[2] as string,
      priority: v[3] as number,
      email: v[4] !== null ? (v[4] as string) : undefined,
      maxClassesPerDay: v[5] !== null ? (v[5] as number) : undefined,
      prefs,
    };
  }) : [];

  // 7. Courses
  const coursesRes = db.exec("SELECT id, code, title, teacher_id, room_id, batch_id, type, sessions_per_week, duration_slots, color FROM courses ORDER BY code ASC");
  const courses: Course[] = coursesRes.length > 0 ? coursesRes[0].values.map((v) => ({
    id: v[0] as string,
    code: v[1] as string,
    title: v[2] as string,
    teacherId: v[3] as string,
    roomId: v[4] as string,
    batchId: v[5] as string,
    type: v[6] as Course['type'],
    sessionsPerWeek: v[7] as number,
    durationSlots: v[8] as number,
    color: v[9] !== null ? (v[9] as string) : undefined,
  })) : [];

  // 8. Routine
  const routineRes = db.exec("SELECT id, course_id, day, start_slot_index, duration_slots, is_manual_override FROM routine");
  const routine: RoutineEntry[] = routineRes.length > 0 ? routineRes[0].values.map((v) => ({
    id: v[0] as string,
    courseId: v[1] as string,
    day: v[2] as string,
    startSlotIndex: v[3] as number,
    durationSlots: v[4] as number,
    isManualOverride: Boolean(v[5]),
  })) : [];

  // 9. Unscheduled
  const unscheduledRes = db.exec("SELECT course_id, session_index, reason FROM unscheduled");
  const unscheduledMap = new Map<string, Course>(courses.map(c => [c.id, c]));
  const unscheduled: UnscheduledCourse[] = unscheduledRes.length > 0 ? unscheduledRes[0].values.map((v) => {
    const courseId = v[0] as string;
    const course = unscheduledMap.get(courseId) || {
      id: courseId,
      code: 'UNKNOWN',
      title: 'Unknown Course',
      teacherId: '',
      roomId: '',
      batchId: '',
      type: 'theory',
      sessionsPerWeek: 1,
      durationSlots: 1,
    };
    return {
      course,
      sessionIndex: v[1] as number,
      reason: v[2] as string,
    };
  }) : [];

  return {
    title,
    days,
    slots,
    rooms,
    batches,
    teachers,
    courses,
    routine,
    unscheduled,
  };
}

function escapeSql(str: string): string {
  if (!str) return '';
  return str.replace(/'/g, "''");
}
