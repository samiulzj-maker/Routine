var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// electron/main.ts
var import_electron = require("electron");
var import_path2 = __toESM(require("path"), 1);

// src/db/sqliteManager.ts
var import_sql = __toESM(require("sql.js"), 1);
var import_fs = __toESM(require("fs"), 1);
var import_path = __toESM(require("path"), 1);

// src/data/sampleData.ts
var UNIVERSITY_SAMPLE_PROJECT = {
  title: "Department of Computer Science & Engineering - Autumn 2026",
  days: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
  slots: [
    { id: "slot-1", label: "08:20 - 09:50", group: "morning" },
    { id: "slot-2", label: "09:50 - 11:20", group: "morning" },
    { id: "slot-3", label: "11:20 - 12:50", group: "morning" },
    { id: "slot-4", label: "01:30 - 03:00", group: "afternoon" },
    { id: "slot-5", label: "03:00 - 04:30", group: "afternoon" },
    { id: "slot-6", label: "04:30 - 06:00", group: "afternoon" }
  ],
  rooms: [
    { id: "rm-401", name: "Room 401 (Theory)", type: "Theory", capacity: 80 },
    { id: "rm-402", name: "Room 402 (Theory)", type: "Theory", capacity: 80 },
    { id: "rm-407", name: "Room 407 (Smart Class)", type: "Theory", capacity: 60 },
    { id: "lab-1", name: "Software Lab 1", type: "Lab", capacity: 45 },
    { id: "lab-2", name: "Hardware & Microprocessor Lab", type: "Lab", capacity: 40 },
    { id: "lab-3", name: "AI & Network Systems Lab", type: "Lab", capacity: 40 }
  ],
  batches: [
    { id: "batch-l1t1", name: "Level-1 Term-I", department: "CSE", studentCount: 65 },
    { id: "batch-l2t1", name: "Level-2 Term-I", department: "CSE", studentCount: 60 },
    { id: "batch-l3t1", name: "Level-3 Term-I", department: "CSE", studentCount: 55 },
    { id: "batch-l4t1", name: "Level-4 Term-I", department: "CSE", studentCount: 50 }
  ],
  teachers: [
    {
      id: "tch-1",
      name: "Prof. Dr. M. A. H. Khan",
      initial: "MAHK",
      priority: 1,
      email: "mahkhan@dept.edu",
      prefs: [
        { day: "Saturday", slotIndex: 0 },
        { day: "Saturday", slotIndex: 1 },
        { day: "Monday", slotIndex: 0 }
      ]
    },
    {
      id: "tch-2",
      name: "Assoc. Prof. S. M. Rahman",
      initial: "SMR",
      priority: 2,
      email: "smr@dept.edu",
      prefs: [
        { day: "Sunday", slotIndex: 1 },
        { day: "Sunday", slotIndex: 2 },
        { day: "Tuesday", slotIndex: 1 }
      ]
    },
    {
      id: "tch-3",
      name: "Dr. Nazia Hossain",
      initial: "NH",
      priority: 2,
      email: "nhossain@dept.edu",
      prefs: [
        { day: "Saturday", slotIndex: 2 },
        { day: "Monday", slotIndex: 1 },
        { day: "Wednesday", slotIndex: 0 }
      ]
    },
    {
      id: "tch-4",
      name: "Lecturer Tanvir Ahmed",
      initial: "TA",
      priority: 3,
      email: "t.ahmed@dept.edu",
      prefs: [
        { day: "Sunday", slotIndex: 3 },
        { day: "Tuesday", slotIndex: 3 },
        { day: "Thursday", slotIndex: 0 }
      ]
    },
    {
      id: "tch-5",
      name: "Lecturer Farhana Nusrat",
      initial: "FN",
      priority: 3,
      email: "fnusrat@dept.edu",
      prefs: [
        { day: "Monday", slotIndex: 3 },
        { day: "Wednesday", slotIndex: 3 },
        { day: "Thursday", slotIndex: 1 }
      ]
    },
    {
      id: "tch-6",
      name: "Prof. K. M. Z. Islam",
      initial: "KMZI",
      priority: 1,
      email: "kmzi@dept.edu",
      prefs: [
        { day: "Sunday", slotIndex: 0 },
        { day: "Tuesday", slotIndex: 0 }
      ]
    }
  ],
  courses: [
    {
      id: "crs-101",
      code: "CSE 1101",
      title: "Structured Programming Concepts",
      teacherId: "tch-1",
      roomId: "rm-401",
      batchId: "batch-l1t1",
      type: "theory",
      sessionsPerWeek: 2,
      durationSlots: 1
    },
    {
      id: "crs-102",
      code: "CSE 1102",
      title: "Structured Programming Lab",
      teacherId: "tch-4",
      roomId: "lab-1",
      batchId: "batch-l1t1",
      type: "lab",
      sessionsPerWeek: 1,
      durationSlots: 2
    },
    {
      id: "crs-103",
      code: "MATH 1103",
      title: "Differential Calculus & Geometry",
      teacherId: "tch-3",
      roomId: "rm-401",
      batchId: "batch-l1t1",
      type: "theory",
      sessionsPerWeek: 2,
      durationSlots: 1
    },
    {
      id: "crs-201",
      code: "CSE 2101",
      title: "Data Structures & Algorithms",
      teacherId: "tch-2",
      roomId: "rm-402",
      batchId: "batch-l2t1",
      type: "theory",
      sessionsPerWeek: 2,
      durationSlots: 1
    },
    {
      id: "crs-202",
      code: "CSE 2102",
      title: "Data Structures Lab",
      teacherId: "tch-5",
      roomId: "lab-1",
      batchId: "batch-l2t1",
      type: "lab",
      sessionsPerWeek: 1,
      durationSlots: 2
    },
    {
      id: "crs-203",
      code: "EEE 2103",
      title: "Digital Logic Design",
      teacherId: "tch-6",
      roomId: "rm-402",
      batchId: "batch-l2t1",
      type: "theory",
      sessionsPerWeek: 2,
      durationSlots: 1
    },
    {
      id: "crs-301",
      code: "CSE 3101",
      title: "Database Management Systems",
      teacherId: "tch-3",
      roomId: "rm-407",
      batchId: "batch-l3t1",
      type: "theory",
      sessionsPerWeek: 2,
      durationSlots: 1
    },
    {
      id: "crs-302",
      code: "CSE 3102",
      title: "Database Systems Sessional",
      teacherId: "tch-4",
      roomId: "lab-3",
      batchId: "batch-l3t1",
      type: "lab",
      sessionsPerWeek: 1,
      durationSlots: 2
    },
    {
      id: "crs-303",
      code: "CSE 3105",
      title: "Computer Networks Architecture",
      teacherId: "tch-2",
      roomId: "rm-407",
      batchId: "batch-l3t1",
      type: "theory",
      sessionsPerWeek: 2,
      durationSlots: 1
    },
    {
      id: "crs-401",
      code: "CSE 4101",
      title: "Artificial Intelligence & ML",
      teacherId: "tch-1",
      roomId: "rm-407",
      batchId: "batch-l4t1",
      type: "theory",
      sessionsPerWeek: 2,
      durationSlots: 1
    },
    {
      id: "crs-402",
      code: "CSE 4102",
      title: "AI & Neural Networks Sessional",
      teacherId: "tch-5",
      roomId: "lab-3",
      batchId: "batch-l4t1",
      type: "lab",
      sessionsPerWeek: 1,
      durationSlots: 2
    },
    {
      id: "crs-403",
      code: "CSE 4100",
      title: "Senior Capstone Project",
      teacherId: "tch-6",
      roomId: "lab-2",
      batchId: "batch-l4t1",
      type: "project",
      sessionsPerWeek: 1,
      durationSlots: 2
    }
  ],
  routine: [],
  unscheduled: []
};

// src/db/sqliteManager.ts
var dbInstance = null;
var currentDbPath = import_path.default.join(process.cwd(), "database.db");
function setDatabasePath(customPath) {
  currentDbPath = customPath;
}
async function getDatabase() {
  if (dbInstance) return dbInstance;
  const SQL = await (0, import_sql.default)();
  const dir = import_path.default.dirname(currentDbPath);
  if (!import_fs.default.existsSync(dir)) {
    import_fs.default.mkdirSync(dir, { recursive: true });
  }
  if (import_fs.default.existsSync(currentDbPath)) {
    try {
      const fileBuffer = import_fs.default.readFileSync(currentDbPath);
      dbInstance = new SQL.Database(fileBuffer);
    } catch (err) {
      console.error("Error reading existing database.db, creating fresh database:", err);
      dbInstance = new SQL.Database();
    }
  } else {
    dbInstance = new SQL.Database();
  }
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
  const checkRooms = dbInstance.exec("SELECT COUNT(*) as cnt FROM rooms");
  const roomCount = checkRooms.length > 0 && checkRooms[0].values.length > 0 ? checkRooms[0].values[0][0] : 0;
  if (roomCount === 0) {
    console.log("Database empty. Seeding initial timetable data into SQLite database.db...");
    saveProjectStateToDb(UNIVERSITY_SAMPLE_PROJECT, dbInstance);
  }
  saveDatabaseToDisk(dbInstance);
  return dbInstance;
}
function saveDatabaseToDisk(db = dbInstance) {
  if (!db) return;
  try {
    const data = db.export();
    const buffer = Buffer.from(data);
    import_fs.default.writeFileSync(currentDbPath, buffer);
  } catch (err) {
    console.error("Failed to write database.db to disk:", err);
  }
}
function saveProjectStateToDb(state, db = dbInstance) {
  if (!db) return;
  db.exec("BEGIN TRANSACTION;");
  try {
    db.exec("INSERT OR REPLACE INTO app_settings (key, value) VALUES ('title', '" + escapeSql(state.title) + "');");
    db.exec("DELETE FROM days;");
    state.days.forEach((day, index) => {
      db.exec(`INSERT INTO days (name, sort_order) VALUES ('${escapeSql(day)}', ${index});`);
    });
    db.exec("DELETE FROM time_slots;");
    state.slots.forEach((slot, index) => {
      db.exec(`INSERT INTO time_slots (id, label, slot_group, is_break, sort_order) VALUES ('${escapeSql(slot.id)}', '${escapeSql(slot.label)}', '${escapeSql(slot.group)}', ${slot.isBreak ? 1 : 0}, ${index});`);
    });
    db.exec("DELETE FROM rooms;");
    state.rooms.forEach((room) => {
      db.exec(`INSERT INTO rooms (id, name, type, capacity) VALUES ('${escapeSql(room.id)}', '${escapeSql(room.name)}', '${escapeSql(room.type)}', ${room.capacity || "NULL"});`);
    });
    db.exec("DELETE FROM batches;");
    state.batches.forEach((batch) => {
      db.exec(`INSERT INTO batches (id, name, department, student_count) VALUES ('${escapeSql(batch.id)}', '${escapeSql(batch.name)}', ${batch.department ? `'${escapeSql(batch.department)}'` : "NULL"}, ${batch.studentCount || "NULL"});`);
    });
    db.exec("DELETE FROM teachers;");
    state.teachers.forEach((teacher) => {
      const prefsJson = JSON.stringify(teacher.prefs || []);
      db.exec(`INSERT INTO teachers (id, name, initial, priority, email, max_classes_per_day, prefs) VALUES ('${escapeSql(teacher.id)}', '${escapeSql(teacher.name)}', '${escapeSql(teacher.initial)}', ${teacher.priority}, ${teacher.email ? `'${escapeSql(teacher.email)}'` : "NULL"}, ${teacher.maxClassesPerDay || "NULL"}, '${escapeSql(prefsJson)}');`);
    });
    db.exec("DELETE FROM courses;");
    state.courses.forEach((course) => {
      db.exec(`INSERT INTO courses (id, code, title, teacher_id, room_id, batch_id, type, sessions_per_week, duration_slots, color) VALUES ('${escapeSql(course.id)}', '${escapeSql(course.code)}', '${escapeSql(course.title)}', '${escapeSql(course.teacherId)}', '${escapeSql(course.roomId)}', '${escapeSql(course.batchId)}', '${escapeSql(course.type)}', ${course.sessionsPerWeek}, ${course.durationSlots}, ${course.color ? `'${escapeSql(course.color)}'` : "NULL"});`);
    });
    db.exec("DELETE FROM routine;");
    state.routine.forEach((entry) => {
      db.exec(`INSERT INTO routine (id, course_id, day, start_slot_index, duration_slots, is_manual_override) VALUES ('${escapeSql(entry.id)}', '${escapeSql(entry.courseId)}', '${escapeSql(entry.day)}', ${entry.startSlotIndex}, ${entry.durationSlots}, ${entry.isManualOverride ? 1 : 0});`);
    });
    db.exec("DELETE FROM unscheduled;");
    (state.unscheduled || []).forEach((u) => {
      db.exec(`INSERT INTO unscheduled (course_id, session_index, reason) VALUES ('${escapeSql(u.course.id)}', ${u.sessionIndex}, '${escapeSql(u.reason)}');`);
    });
    db.exec("COMMIT;");
    saveDatabaseToDisk(db);
  } catch (err) {
    db.exec("ROLLBACK;");
    console.error("Error saving project state to SQLite:", err);
    throw err;
  }
}
async function loadProjectStateFromDb() {
  const db = await getDatabase();
  let title = "Academic Class Routine Timetable";
  const settingsRes = db.exec("SELECT value FROM app_settings WHERE key = 'title'");
  if (settingsRes.length > 0 && settingsRes[0].values.length > 0) {
    title = settingsRes[0].values[0][0];
  }
  const daysRes = db.exec("SELECT name FROM days ORDER BY sort_order ASC");
  const days = daysRes.length > 0 ? daysRes[0].values.map((v) => v[0]) : [];
  const slotsRes = db.exec("SELECT id, label, slot_group, is_break FROM time_slots ORDER BY sort_order ASC");
  const slots = slotsRes.length > 0 ? slotsRes[0].values.map((v) => ({
    id: v[0],
    label: v[1],
    group: v[2],
    isBreak: Boolean(v[3])
  })) : [];
  const roomsRes = db.exec("SELECT id, name, type, capacity FROM rooms ORDER BY name ASC");
  const rooms = roomsRes.length > 0 ? roomsRes[0].values.map((v) => ({
    id: v[0],
    name: v[1],
    type: v[2],
    capacity: v[3] !== null ? v[3] : void 0
  })) : [];
  const batchesRes = db.exec("SELECT id, name, department, student_count FROM batches ORDER BY name ASC");
  const batches = batchesRes.length > 0 ? batchesRes[0].values.map((v) => ({
    id: v[0],
    name: v[1],
    department: v[2] !== null ? v[2] : void 0,
    studentCount: v[3] !== null ? v[3] : void 0
  })) : [];
  const teachersRes = db.exec("SELECT id, name, initial, priority, email, max_classes_per_day, prefs FROM teachers ORDER BY priority ASC, name ASC");
  const teachers = teachersRes.length > 0 ? teachersRes[0].values.map((v) => {
    let prefs = [];
    try {
      if (v[6]) prefs = JSON.parse(v[6]);
    } catch {
      prefs = [];
    }
    return {
      id: v[0],
      name: v[1],
      initial: v[2],
      priority: v[3],
      email: v[4] !== null ? v[4] : void 0,
      maxClassesPerDay: v[5] !== null ? v[5] : void 0,
      prefs
    };
  }) : [];
  const coursesRes = db.exec("SELECT id, code, title, teacher_id, room_id, batch_id, type, sessions_per_week, duration_slots, color FROM courses ORDER BY code ASC");
  const courses = coursesRes.length > 0 ? coursesRes[0].values.map((v) => ({
    id: v[0],
    code: v[1],
    title: v[2],
    teacherId: v[3],
    roomId: v[4],
    batchId: v[5],
    type: v[6],
    sessionsPerWeek: v[7],
    durationSlots: v[8],
    color: v[9] !== null ? v[9] : void 0
  })) : [];
  const routineRes = db.exec("SELECT id, course_id, day, start_slot_index, duration_slots, is_manual_override FROM routine");
  const routine = routineRes.length > 0 ? routineRes[0].values.map((v) => ({
    id: v[0],
    courseId: v[1],
    day: v[2],
    startSlotIndex: v[3],
    durationSlots: v[4],
    isManualOverride: Boolean(v[5])
  })) : [];
  const unscheduledRes = db.exec("SELECT course_id, session_index, reason FROM unscheduled");
  const unscheduledMap = new Map(courses.map((c) => [c.id, c]));
  const unscheduled = unscheduledRes.length > 0 ? unscheduledRes[0].values.map((v) => {
    const courseId = v[0];
    const course = unscheduledMap.get(courseId) || {
      id: courseId,
      code: "UNKNOWN",
      title: "Unknown Course",
      teacherId: "",
      roomId: "",
      batchId: "",
      type: "theory",
      sessionsPerWeek: 1,
      durationSlots: 1
    };
    return {
      course,
      sessionIndex: v[1],
      reason: v[2]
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
    unscheduled
  };
}
function escapeSql(str) {
  if (!str) return "";
  return str.replace(/'/g, "''");
}

// electron/main.ts
var mainWindow = null;
function createWindow() {
  const userDataPath = import_electron.app.getPath("userData");
  const sqliteDbPath = import_path2.default.join(userDataPath, "database.db");
  console.log("[Electron Main] Storing SQLite database at:", sqliteDbPath);
  setDatabasePath(sqliteDbPath);
  getDatabase().catch((err) => {
    console.error("[Electron Main] Failed to initialize SQLite database:", err);
  });
  mainWindow = new import_electron.BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 700,
    title: "Smart Routine Maker",
    icon: import_path2.default.join(__dirname, "../public/favicon.ico"),
    webPreferences: {
      preload: import_path2.default.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  });
  const devServerUrl = process.env.VITE_DEV_SERVER_URL || "http://localhost:3000";
  const isDev = process.env.NODE_ENV !== "production" && !import_electron.app.isPackaged;
  if (isDev) {
    mainWindow.loadURL(devServerUrl);
  } else {
    mainWindow.loadFile(import_path2.default.join(__dirname, "../dist/index.html"));
  }
  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}
import_electron.ipcMain.handle("db:load-state", async () => {
  try {
    const state = await loadProjectStateFromDb();
    return state;
  } catch (err) {
    console.error("[IPC db:load-state Error]:", err);
    throw err;
  }
});
import_electron.ipcMain.handle("db:save-state", async (_event, state) => {
  try {
    const db = await getDatabase();
    saveProjectStateToDb(state, db);
    return { success: true };
  } catch (err) {
    console.error("[IPC db:save-state Error]:", err);
    return { success: false, error: err instanceof Error ? err.message : String(err) };
  }
});
import_electron.app.whenReady().then(() => {
  createWindow();
  import_electron.app.on("activate", () => {
    if (import_electron.BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});
import_electron.app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    import_electron.app.quit();
  }
});
