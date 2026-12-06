import { useCallback, useEffect, useState } from 'react';

export const SAVED_OPPORTUNITIES_STORAGE_KEY = 'careerswami_saved_opportunities';

/**
 * Safely reads and validates saved opportunity IDs from browser Local Storage.
 * Handles missing storage, null values, malformed JSON, non-array payloads,
 * invalid element types, and duplicate IDs without throwing.
 *
 * @param {number[]} validIds - Optional allow-list of valid opportunity IDs.
 * @returns {number[]} Sanitized array of unique integer opportunity IDs.
 */
function readSavedIdsFromStorage(validIds) {
  if (typeof window === 'undefined' || !window.localStorage) {
    return [];
  }

  try {
    const rawValue = window.localStorage.getItem(SAVED_OPPORTUNITIES_STORAGE_KEY);
    if (!rawValue) {
      return [];
    }

    const parsed = JSON.parse(rawValue);
    if (!Array.isArray(parsed)) {
      return [];
    }

    const validIdSet = Array.isArray(validIds) ? new Set(validIds) : null;
    const uniqueIds = new Set();

    for (const item of parsed) {
      if (typeof item === 'number' && Number.isInteger(item)) {
        if (!validIdSet || validIdSet.has(item)) {
          uniqueIds.add(item);
        }
      }
    }

    return Array.from(uniqueIds);
  } catch {
    return [];
  }
}

/**
 * Custom hook that manages saved opportunity IDs and syncs them with Local Storage.
 * Keeps persistence logic isolated from presentational components.
 *
 * @param {number[]} validIds - Valid opportunity IDs from the dataset.
 * @returns {{
 *   savedIds: number[],
 *   isSaved: (id: number) => boolean,
 *   toggleSave: (id: number) => void
 * }}
 */
export function useSavedOpportunities(validIds = []) {
  const [savedIds, setSavedIds] = useState(() => readSavedIdsFromStorage(validIds));

  useEffect(() => {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }

    try {
      window.localStorage.setItem(
        SAVED_OPPORTUNITIES_STORAGE_KEY,
        JSON.stringify(savedIds)
      );
    } catch {
      // Ignore write errors when browser storage is blocked or full.
    }
  }, [savedIds]);

  const isSaved = useCallback(
    (id) => savedIds.includes(id),
    [savedIds]
  );

  const toggleSave = useCallback((id) => {
    setSavedIds((prevIds) => {
      if (prevIds.includes(id)) {
        return prevIds.filter((savedId) => savedId !== id);
      }
      return [...prevIds, id];
    });
  }, []);

  return {
    savedIds,
    isSaved,
    toggleSave,
  };
}
