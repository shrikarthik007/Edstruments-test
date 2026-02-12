/**
 * DataTable — Sortable employee data table with real-time filtering.
 * Features: sortable columns, array/nested object rendering, empty state,
 * record counts, and visual polish.
 */
import React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import TableSortLabel from '@mui/material/TableSortLabel';
import { SearchX } from 'lucide-react';
import type { Employee, SortState } from '../../types';
import { formatCurrency, formatDate } from '../../utils/helpers';

// ─── Column definitions ──────────────────────────────────────────
interface ColumnDef {
    key: string;
    label: string;
    minWidth?: number;
    render?: (employee: Employee) => React.ReactNode;
    align?: 'left' | 'right' | 'center';
}

const COLUMNS: ColumnDef[] = [
    { key: 'id', label: 'ID', minWidth: 60 },
    { key: 'name', label: 'Name', minWidth: 150 },
    { key: 'email', label: 'Email', minWidth: 200 },
    { key: 'department', label: 'Department', minWidth: 130 },
    { key: 'role', label: 'Role', minWidth: 160 },
    {
        key: 'salary',
        label: 'Salary',
        minWidth: 110,
        align: 'right',
        render: (emp) => formatCurrency(emp.salary),
    },
    {
        key: 'joinDate',
        label: 'Join Date',
        minWidth: 120,
        render: (emp) => formatDate(emp.joinDate),
    },
    {
        key: 'isActive',
        label: 'Active',
        minWidth: 80,
        align: 'center',
        render: (emp) => (
            <Chip
                label={emp.isActive ? 'Active' : 'Inactive'}
                size="small"
                color={emp.isActive ? 'success' : 'default'}
                variant={emp.isActive ? 'filled' : 'outlined'}
                sx={{ fontWeight: 500, fontSize: '0.75rem' }}
            />
        ),
    },
    {
        key: 'skills',
        label: 'Skills',
        minWidth: 200,
        render: (emp) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                {emp.skills.map((skill) => (
                    <Chip
                        key={skill}
                        label={skill}
                        size="small"
                        variant="outlined"
                        sx={{ height: 22, fontSize: '0.7rem' }}
                    />
                ))}
            </Box>
        ),
    },
    {
        key: 'address.city',
        label: 'City',
        minWidth: 120,
        render: (emp) => emp.address.city,
    },
    {
        key: 'address.country',
        label: 'Country',
        minWidth: 100,
        render: (emp) => emp.address.country,
    },
    {
        key: 'projects',
        label: 'Projects',
        minWidth: 90,
        align: 'right',
    },
    {
        key: 'lastReview',
        label: 'Last Review',
        minWidth: 120,
        render: (emp) => formatDate(emp.lastReview),
    },
    {
        key: 'performanceRating',
        label: 'Rating',
        minWidth: 90,
        align: 'center',
        render: (emp) => (
            <Chip
                label={emp.performanceRating.toFixed(1)}
                size="small"
                color={
                    emp.performanceRating >= 4.5
                        ? 'success'
                        : emp.performanceRating >= 3.5
                            ? 'warning'
                            : 'error'
                }
                sx={{ fontWeight: 600, minWidth: 42 }}
            />
        ),
    },
];

// ─── Props ───────────────────────────────────────────────────────
interface DataTableProps {
    data: Employee[];
    sortState: SortState | null;
    onSort: (key: string) => void;
}

export const DataTable: React.FC<DataTableProps> = ({
    data,
    sortState,
    onSort,
}) => {
    // Empty state
    if (data.length === 0) {
        return (
            <Paper
                elevation={0}
                sx={{
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 2,
                    p: 6,
                    textAlign: 'center',
                }}
            >
                <SearchX size={48} style={{ opacity: 0.3, marginBottom: 16 }} />
                <Typography variant="h6" color="text.secondary" gutterBottom>
                    No results found
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Try adjusting your filters to find what you're looking for.
                </Typography>
            </Paper>
        );
    }

    return (
        <TableContainer
            component={Paper}
            elevation={0}
            sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                maxHeight: 'calc(100vh - 320px)',
            }}
        >
            <Table stickyHeader size="small" aria-label="Employee data table">
                <TableHead>
                    <TableRow>
                        {COLUMNS.map((col) => (
                            <TableCell
                                key={col.key}
                                align={col.align ?? 'left'}
                                sx={{
                                    minWidth: col.minWidth,
                                    fontWeight: 700,
                                    fontSize: '0.8rem',
                                    bgcolor: 'background.paper',
                                    borderBottom: '2px solid',
                                    borderColor: 'divider',
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                <TableSortLabel
                                    active={sortState?.key === col.key}
                                    direction={
                                        sortState?.key === col.key ? sortState.direction : 'asc'
                                    }
                                    onClick={() => onSort(col.key)}
                                >
                                    {col.label}
                                </TableSortLabel>
                            </TableCell>
                        ))}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {data.map((employee) => (
                        <TableRow
                            key={employee.id}
                            hover
                            sx={{
                                '&:last-child td, &:last-child th': { border: 0 },
                                transition: 'background-color 0.1s ease',
                            }}
                        >
                            {COLUMNS.map((col) => (
                                <TableCell
                                    key={col.key}
                                    align={col.align ?? 'left'}
                                    sx={{ fontSize: '0.82rem', py: 1.2 }}
                                >
                                    {col.render
                                        ? col.render(employee)
                                        : String(
                                            (employee as unknown as Record<string, unknown>)[col.key] ?? ''
                                        )}
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};
