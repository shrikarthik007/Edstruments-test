/**
 * useSorting — Manages column sort state and applies sorting to data.
 */
import { useState, useMemo, useCallback } from 'react';
import type { SortState, Employee } from '../types';
import { getNestedValue } from '../utils/helpers';

interface UseSortingReturn {
    sortState: SortState | null;
    sortedData: Employee[];
    toggleSort: (key: string) => void;
}

export function useSorting(data: Employee[]): UseSortingReturn {
    const [sortState, setSortState] = useState<SortState | null>(null);

    const toggleSort = useCallback(
        (key: string) => {
            setSortState((prev) => {
                if (prev?.key === key) {
                    // Toggle direction, or clear if already desc
                    if (prev.direction === 'asc') return { key, direction: 'desc' };
                    return null; // Clear sort
                }
                return { key, direction: 'asc' };
            });
        },
        []
    );

    const sortedData = useMemo(() => {
        if (!sortState) return data;

        const { key, direction } = sortState;
        const multiplier = direction === 'asc' ? 1 : -1;

        return [...data].sort((a, b) => {
            const aVal = getNestedValue(a, key);
            const bVal = getNestedValue(b, key);

            // Handle nulls
            if (aVal === null || aVal === undefined) return 1;
            if (bVal === null || bVal === undefined) return -1;

            // Arrays — sort by length
            if (Array.isArray(aVal) && Array.isArray(bVal)) {
                return (aVal.length - bVal.length) * multiplier;
            }

            // Booleans
            if (typeof aVal === 'boolean' && typeof bVal === 'boolean') {
                return (Number(aVal) - Number(bVal)) * multiplier;
            }

            // Numbers
            if (typeof aVal === 'number' && typeof bVal === 'number') {
                return (aVal - bVal) * multiplier;
            }

            // Dates (ISO strings)
            const aDate = Date.parse(String(aVal));
            const bDate = Date.parse(String(bVal));
            if (!isNaN(aDate) && !isNaN(bDate)) {
                return (aDate - bDate) * multiplier;
            }

            // Strings
            return String(aVal).localeCompare(String(bVal)) * multiplier;
        });
    }, [data, sortState]);

    return { sortState, sortedData, toggleSort };
}
