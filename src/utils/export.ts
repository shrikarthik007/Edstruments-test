/**
 * Export utilities — CSV and JSON export for filtered data.
 */
import type { Employee } from '../types';

/**
 * Export filtered employee data as CSV file download.
 */
export function exportToCSV(data: Employee[], filename = 'employees_export.csv'): void {
    const headers = [
        'ID', 'Name', 'Email', 'Department', 'Role', 'Salary',
        'Join Date', 'Active', 'Skills', 'City', 'State', 'Country',
        'Projects', 'Last Review', 'Performance Rating',
    ];

    const rows = data.map((emp) => [
        emp.id,
        `"${emp.name}"`,
        `"${emp.email}"`,
        `"${emp.department}"`,
        `"${emp.role}"`,
        emp.salary,
        emp.joinDate,
        emp.isActive ? 'Yes' : 'No',
        `"${emp.skills.join(', ')}"`,
        `"${emp.address.city}"`,
        `"${emp.address.state}"`,
        `"${emp.address.country}"`,
        emp.projects,
        emp.lastReview,
        emp.performanceRating,
    ]);

    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    downloadFile(csv, filename, 'text/csv');
}

/**
 * Export filtered employee data as JSON file download.
 */
export function exportToJSON(data: Employee[], filename = 'employees_export.json'): void {
    const json = JSON.stringify(data, null, 2);
    downloadFile(json, filename, 'application/json');
}

/**
 * Trigger a file download in the browser.
 */
function downloadFile(content: string, filename: string, mimeType: string): void {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

/**
 * Format data for display (used in tooltips and summaries).
 */
export function getExportSummary(totalCount: number, filteredCount: number): string {
    if (totalCount === filteredCount) {
        return `Exporting all ${totalCount} records`;
    }
    return `Exporting ${filteredCount} of ${totalCount} records (filtered)`;
}
