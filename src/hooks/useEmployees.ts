/**
 * useEmployees — Fetches employee data with simulated async API call.
 * Uses the local dataset with a small delay to simulate network latency.
 */
import { useState, useEffect } from 'react';
import type { Employee } from '../types';
import { employees as employeeData } from '../data/employees';

interface UseEmployeesReturn {
    data: Employee[];
    loading: boolean;
    error: string | null;
}

export function useEmployees(): UseEmployeesReturn {
    const [data, setData] = useState<Employee[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Simulate API fetch with a short delay
        const timer = setTimeout(() => {
            try {
                setData(employeeData);
                setLoading(false);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to load data');
                setLoading(false);
            }
        }, 400);

        return () => clearTimeout(timer);
    }, []);

    return { data, loading, error };
}
