import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { DaysSlotsPanel } from './components/DaysSlotsPanel';
import { RoomsPanel } from './components/RoomsPanel';
import { BatchesPanel } from './components/BatchesPanel';
import { TeachersPanel } from './components/TeachersPanel';
import { CoursesPanel } from './components/CoursesPanel';
import { RoutineGrid } from './components/RoutineGrid';
import { MoveModal } from './components/MoveModal';
import { AiAssistantModal } from './components/AiAssistantModal';
import { UNIVERSITY_SAMPLE_PROJECT } from './data/sampleData';
import { solveRoutine } from './utils/solver';
import { ProjectState, RoutineEntry } from './types';
import { loadProjectState, saveProjectState } from './services/dbService';

export default function App() {
  const [state, setState] = useState<ProjectState>(() => {
    const { routine, unscheduled } = solveRoutine(UNIVERSITY_SAMPLE_PROJECT);
    return {
      ...UNIVERSITY_SAMPLE_PROJECT,
      routine,
      unscheduled,
    };
  });

  const [isLoadingDb, setIsLoadingDb] = useState<boolean>(true);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  // Load state from SQLite on startup
  useEffect(() => {
    let isMounted = true;
    async function initDb() {
      try {
        const loadedState = await loadProjectState();
        if (isMounted && loadedState) {
          // If loaded routine is empty, solve routine once for initial display
          if (!loadedState.routine || loadedState.routine.length === 0) {
            const { routine, unscheduled } = solveRoutine(loadedState);
            loadedState.routine = routine;
            loadedState.unscheduled = unscheduled;
          }
          setState(loadedState);
        }
      } catch (err) {
        console.warn('Initial SQLite load notice:', err);
      } finally {
        if (isMounted) setIsLoadingDb(false);
      }
    }
    initDb();
    return () => {
      isMounted = false;
    };
  }, []);

  // Automatically save project state to SQLite on every change
  useEffect(() => {
    if (isLoadingDb) return; // Don't overwrite during initial loading phase

    let isMounted = true;
    const saveTimer = setTimeout(async () => {
      const success = await saveProjectState(state);
      if (success && isMounted) {
        setLastSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      }
    }, 300);

    return () => {
      clearTimeout(saveTimer);
      isMounted = false;
    };
  }, [state, isLoadingDb]);

  const [activeTab, setActiveTab] = useState<string>('routine');
  const [selectedEntryToMove, setSelectedEntryToMove] = useState<RoutineEntry | null>(null);
  const [isAiModalOpen, setIsAiModalOpen] = useState<boolean>(false);


  // Trigger solver algorithm
  const handleGenerateRoutine = () => {
    const { routine, unscheduled } = solveRoutine(state);
    setState((prev) => ({
      ...prev,
      routine,
      unscheduled,
    }));
    setActiveTab('routine');
  };

  // Move or reschedule class
  const handleConfirmMove = (entryId: string, newDay: string, newStartSlot: number) => {
    setState((prev) => ({
      ...prev,
      routine: prev.routine.map((r) =>
        r.id === entryId
          ? { ...r, day: newDay, startSlotIndex: newStartSlot, isManualOverride: true }
          : r
      ),
    }));
  };

  // Unschedule class session
  const handleUnschedule = (entryId: string) => {
    const entryToUnschedule = state.routine.find((r) => r.id === entryId);
    if (!entryToUnschedule) return;

    const course = state.courses.find((c) => c.id === entryToUnschedule.courseId);

    setState((prev) => ({
      ...prev,
      routine: prev.routine.filter((r) => r.id !== entryId),
      unscheduled: course
        ? [
            ...prev.unscheduled,
            {
              course,
              sessionIndex: 1,
              reason: 'Unscheduled manually by administrator.',
            },
          ]
        : prev.unscheduled,
    }));
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans flex flex-col selection:bg-amber-500 selection:text-slate-950">
      
      {/* Top Bar Header */}
      <Header
        state={state}
        setState={setState}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onGenerate={handleGenerateRoutine}
        onOpenAiModal={() => setIsAiModalOpen(true)}
        lastSavedAt={lastSavedAt}
      />

      {/* Main Content Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        
        {/* Step Panels */}
        {activeTab === 'days' && <DaysSlotsPanel state={state} setState={setState} />}
        {activeTab === 'rooms' && <RoomsPanel state={state} setState={setState} />}
        {activeTab === 'batches' && <BatchesPanel state={state} setState={setState} />}
        {activeTab === 'teachers' && <TeachersPanel state={state} setState={setState} />}
        {activeTab === 'courses' && <CoursesPanel state={state} setState={setState} />}
        {activeTab === 'routine' && (
          <RoutineGrid
            state={state}
            onGenerate={handleGenerateRoutine}
            onSelectEntryToMove={(entry) => setSelectedEntryToMove(entry)}
          />
        )}

      </main>

      {/* Manual Reschedule Modal */}
      <MoveModal
        entry={selectedEntryToMove}
        state={state}
        onClose={() => setSelectedEntryToMove(null)}
        onConfirmMove={handleConfirmMove}
        onUnschedule={handleUnschedule}
      />

      {/* AI Timetable Optimizer Modal */}
      <AiAssistantModal
        state={state}
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
      />

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500 print:hidden">
        <p className="font-serif font-medium text-slate-700">
          Smart Routine Maker — Academic Class Routine &amp; Timetable Generator
        </p>
        <p className="text-[11px] text-slate-400 mt-0.5">
          Zero-conflict scheduling algorithm with teacher preference matching.
        </p>
      </footer>
    </div>
  );
}
