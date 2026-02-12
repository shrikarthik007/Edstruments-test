/**
 * useFilters — Manages filter condition state and produces filtered data.
 *
 * Provides add / update / remove / clear operations for FilterConditions,
 * along with localStorage persistence (bonus feature).
 */
import { useState, useMemo, useCallback, useEffect } from 'react';
import type { FilterCondition, Employee, FilterValue } from '../types';
import { FIELD_CONFIGS } from '../config/fieldConfig';
import { applyFilters } from '../engine/filterEngine';
import { generateId } from '../utils/helpers';

const STORAGE_KEY = 'edstruments_filter_conditions';

/** Create an empty filter condition */
function createEmptyCondition(): FilterCondition {
    return {
        id: generateId(),
        fieldKey: '',
        operator: '',
        value: null,
    };
}

/** Load persisted filters from localStorage */
function loadPersistedFilters(): FilterCondition[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
    } catch {
        // Ignore parse errors
    }
    return [];
}

/** Save filters to localStorage */
function persistFilters(conditions: FilterCondition[]) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(conditions));
    } catch {
        // Ignore storage errors
    }
}

interface UseFiltersReturn {
    conditions: FilterCondition[];
    filteredData: Employee[];
    totalCount: number;
    filteredCount: number;
    addFilter: () => void;
    updateFilter: (id: string, updates: Partial<FilterCondition>) => void;
    removeFilter: (id: string) => void;
    clearFilters: () => void;
    updateFilterValue: (id: string, value: FilterValue) => void;
}

export function useFilters(data: Employee[]): UseFiltersReturn {
    const [conditions, setConditions] = useState<FilterCondition[]>(() => {
        const persisted = loadPersistedFilters();
        return persisted.length > 0 ? persisted : [];
    });

    // Persist to localStorage whenever conditions change
    useEffect(() => {
        persistFilters(conditions);
    }, [conditions]);

    const addFilter = useCallback(() => {
        setConditions((prev) => [...prev, createEmptyCondition()]);
    }, []);

    const updateFilter = useCallback(
        (id: string, updates: Partial<FilterCondition>) => {
            setConditions((prev) =>
                prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
            );
        },
        []
    );

    const updateFilterValue = useCallback((id: string, value: FilterValue) => {
        setConditions((prev) =>
            prev.map((c) => (c.id === id ? { ...c, value } : c))
        );
    }, []);

    const removeFilter = useCallback((id: string) => {
        setConditions((prev) => prev.filter((c) => c.id !== id));
    }, []);

    const clearFilters = useCallback(() => {
        setConditions([]);
    }, []);

    // Memoized filtered data — only recalculates when data or conditions change
    const filteredData = useMemo(
        () => applyFilters(data, conditions, FIELD_CONFIGS),
        [data, conditions]
    );

    return {
        conditions,
        filteredData,
        totalCount: data.length,
        filteredCount: filteredData.length,
        addFilter,
        updateFilter,
        removeFilter,
        clearFilters,
        updateFilterValue,
    };
}
