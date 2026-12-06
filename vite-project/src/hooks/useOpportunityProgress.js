import { useCallback, useEffect, useState } from 'react';

export const OPPORTUNITY_PROGRESS_STORAGE_KEY = 'careerswami_opportunity_progress';

/**
 * Safely reads saved preparation progress (checked checklist step indices and notes)
 * per opportunity ID from Local Storage without crashing on corrupt payloads.
 *
 * @returns {Record<string, { completedSteps: number[], note: string }>}
 */
function readProgressFromStorage() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return {};
  }

  try {
    const raw = window.localStorage.getItem(OPPORTUNITY_PROGRESS_STORAGE_KEY);
    if (!raw) {
      return {};
    }

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }

    const sanitized = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        const steps = Array.isArray(value.completedSteps)
          ? Array.from(
              new Set(
                value.completedSteps.filter(
                  (step) => typeof step === 'number' && Number.isInteger(step) && step >= 0
                )
              )
            )
          : [];
        const note = typeof value.note === 'string' ? value.note : '';
        sanitized[key] = { completedSteps: steps, note };
      }
    }

    return sanitized;
  } catch {
    return {};
  }
}

/**
 * Custom hook managing interactive preparation checklist progress and personal notes
 * inside the Opportunity Details view, persisted in Local Storage.
 */
export function useOpportunityProgress() {
  const [progressMap, setProgressMap] = useState(readProgressFromStorage);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }

    try {
      window.localStorage.setItem(
        OPPORTUNITY_PROGRESS_STORAGE_KEY,
        JSON.stringify(progressMap)
      );
    } catch {
      // Ignore storage quota or privacy-mode write failures.
    }
  }, [progressMap]);

  const getProgress = useCallback(
    (id) => progressMap[String(id)] ?? { completedSteps: [], note: '' },
    [progressMap]
  );

  const toggleStep = useCallback((id, stepIndex) => {
    const key = String(id);
    setProgressMap((prev) => {
      const current = prev[key] ?? { completedSteps: [], note: '' };
      const exists = current.completedSteps.includes(stepIndex);
      const completedSteps = exists
        ? current.completedSteps.filter((idx) => idx !== stepIndex)
        : [...current.completedSteps, stepIndex];

      return {
        ...prev,
        [key]: { ...current, completedSteps },
      };
    });
  }, []);

  const updateNote = useCallback((id, note) => {
    const key = String(id);
    setProgressMap((prev) => {
      const current = prev[key] ?? { completedSteps: [], note: '' };
      return {
        ...prev,
        [key]: { ...current, note },
      };
    });
  }, []);

  const totalCompletedSteps = Object.values(progressMap).reduce(
    (sum, entry) => sum + (entry?.completedSteps?.length ?? 0),
    0
  );

  return {
    getProgress,
    toggleStep,
    updateNote,
    totalCompletedSteps,
  };
}
