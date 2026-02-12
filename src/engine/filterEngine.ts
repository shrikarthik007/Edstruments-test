/**
 * Filter Engine — Pure filtering logic with zero UI dependencies.
 *
 * Combines multiple FilterConditions against an Employee[] dataset:
 *  - Same field  → OR  (any condition on that field must match)
 *  - Across fields → AND (all field groups must match)
 *
 * Handles: text, number, date, amount, single-select, multi-select, boolean,
 *          nested objects (dot-notation), and array fields.
 */
import dayjs from 'dayjs';
import type {
    Employee,
    FilterCondition,
    FilterFieldConfig,
    DateRangeValue,
    AmountRangeValue,
} from '../types';
import {
    FieldType,
    TextOperator,
    NumberOperator,
    DateOperator,
    AmountOperator,
    SingleSelectOperator,
    MultiSelectOperator,
} from '../types';
import { getNestedValue } from '../utils/helpers';

// ─── Public API ──────────────────────────────────────────────────

/**
 * Apply an array of filter conditions to the dataset.
 * Returns a new array containing only matching records.
 */
export function applyFilters(
    data: Employee[],
    conditions: FilterCondition[],
    fieldConfigs: FilterFieldConfig[]
): Employee[] {
    // Drop incomplete conditions (no field, no operator, or empty value)
    const validConditions = conditions.filter((c) => isConditionComplete(c));
    if (validConditions.length === 0) return data;

    // Group conditions by fieldKey for OR-within-field logic
    const groups = groupByField(validConditions);

    // Build a config lookup map for O(1) access
    const configMap = new Map(fieldConfigs.map((f) => [f.key, f]));

    return data.filter((record) => {
        // AND across field groups — every group must have at least one match
        return Array.from(groups.entries()).every(([fieldKey, fieldConditions]) => {
            const config = configMap.get(fieldKey);
            if (!config) return true; // unknown field — skip
            // OR within the same field
            return fieldConditions.some((condition) =>
                matchCondition(record, condition, config)
            );
        });
    });
}

// ─── Condition Completeness Check ────────────────────────────────

function isConditionComplete(c: FilterCondition): boolean {
    if (!c.fieldKey || !c.operator) return false;
    if (c.value === null || c.value === undefined) return false;
    if (typeof c.value === 'string' && c.value.trim() === '') return false;
    // For range values, at least one bound should be set
    if (isDateRange(c.value)) return c.value.from !== null || c.value.to !== null;
    if (isAmountRange(c.value)) return c.value.min !== null || c.value.max !== null;
    return true;
}

// ─── Group by field ──────────────────────────────────────────────

function groupByField(
    conditions: FilterCondition[]
): Map<string, FilterCondition[]> {
    const map = new Map<string, FilterCondition[]>();
    for (const c of conditions) {
        const existing = map.get(c.fieldKey) ?? [];
        existing.push(c);
        map.set(c.fieldKey, existing);
    }
    return map;
}

// ─── Single condition matcher ────────────────────────────────────

function matchCondition(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    record: Record<string, any>,
    condition: FilterCondition,
    config: FilterFieldConfig
): boolean {
    const rawValue = getNestedValue(record, condition.fieldKey);

    switch (config.type) {
        case FieldType.Text:
            return matchText(rawValue, condition);
        case FieldType.Number:
            return matchNumber(rawValue, condition);
        case FieldType.Date:
            return matchDate(rawValue, condition);
        case FieldType.Amount:
            return matchAmount(rawValue, condition);
        case FieldType.SingleSelect:
            return matchSingleSelect(rawValue, condition);
        case FieldType.MultiSelect:
            return matchMultiSelect(rawValue, condition);
        case FieldType.Boolean:
            return matchBoolean(rawValue, condition);
        default:
            return true;
    }
}

// ─── Text matching (case-insensitive) ────────────────────────────

function matchText(
    fieldValue: unknown,
    condition: FilterCondition
): boolean {
    if (fieldValue === null || fieldValue === undefined) return false;
    const haystack = String(fieldValue).toLowerCase();
    const needle = String(condition.value).toLowerCase();

    switch (condition.operator as TextOperator) {
        case TextOperator.Equals:
            return haystack === needle;
        case TextOperator.Contains:
            return haystack.includes(needle);
        case TextOperator.StartsWith:
            return haystack.startsWith(needle);
        case TextOperator.EndsWith:
            return haystack.endsWith(needle);
        case TextOperator.DoesNotContain:
            return !haystack.includes(needle);
        default:
            return true;
    }
}

// ─── Number matching ─────────────────────────────────────────────

function matchNumber(
    fieldValue: unknown,
    condition: FilterCondition
): boolean {
    if (fieldValue === null || fieldValue === undefined) return false;
    const num = Number(fieldValue);
    const target = Number(condition.value);
    if (isNaN(num) || isNaN(target)) return false;

    switch (condition.operator as NumberOperator) {
        case NumberOperator.Equals:
            return num === target;
        case NumberOperator.GreaterThan:
            return num > target;
        case NumberOperator.LessThan:
            return num < target;
        case NumberOperator.GreaterThanOrEqual:
            return num >= target;
        case NumberOperator.LessThanOrEqual:
            return num <= target;
        default:
            return true;
    }
}

// ─── Date range matching ─────────────────────────────────────────

function matchDate(
    fieldValue: unknown,
    condition: FilterCondition
): boolean {
    if (fieldValue === null || fieldValue === undefined) return false;
    const dateVal = dayjs(String(fieldValue));
    if (!dateVal.isValid()) return false;

    if (condition.operator === DateOperator.Between && isDateRange(condition.value)) {
        const { from, to } = condition.value;
        const fromDate = from ? dayjs(from) : null;
        const toDate = to ? dayjs(to) : null;
        if (fromDate && !fromDate.isValid()) return false;
        if (toDate && !toDate.isValid()) return false;
        if (fromDate && dateVal.isBefore(fromDate, 'day')) return false;
        if (toDate && dateVal.isAfter(toDate, 'day')) return false;
        return true;
    }
    return true;
}

// ─── Amount / Currency range matching ────────────────────────────

function matchAmount(
    fieldValue: unknown,
    condition: FilterCondition
): boolean {
    if (fieldValue === null || fieldValue === undefined) return false;
    const num = Number(fieldValue);
    if (isNaN(num)) return false;

    if (condition.operator === AmountOperator.Between && isAmountRange(condition.value)) {
        const { min, max } = condition.value;
        if (min !== null && num < min) return false;
        if (max !== null && num > max) return false;
        return true;
    }
    return true;
}

// ─── Single Select matching ─────────────────────────────────────

function matchSingleSelect(
    fieldValue: unknown,
    condition: FilterCondition
): boolean {
    if (fieldValue === null || fieldValue === undefined) return false;
    const val = String(fieldValue);
    const target = String(condition.value);

    switch (condition.operator as SingleSelectOperator) {
        case SingleSelectOperator.Is:
            return val === target;
        case SingleSelectOperator.IsNot:
            return val !== target;
        default:
            return true;
    }
}

// ─── Multi-Select matching (array fields) ────────────────────────

function matchMultiSelect(
    fieldValue: unknown,
    condition: FilterCondition
): boolean {
    // fieldValue should be an array (e.g. skills)
    const arr = Array.isArray(fieldValue) ? fieldValue.map(String) : [];
    const selectedValues = Array.isArray(condition.value) ? condition.value : [];

    if (selectedValues.length === 0) return true;

    switch (condition.operator as MultiSelectOperator) {
        case MultiSelectOperator.In:
            // Record matches if it has ANY of the selected values
            return selectedValues.some((sv) => arr.includes(sv));
        case MultiSelectOperator.NotIn:
            // Record matches if it has NONE of the selected values
            return !selectedValues.some((sv) => arr.includes(sv));
        default:
            return true;
    }
}

// ─── Boolean matching ────────────────────────────────────────────

function matchBoolean(
    fieldValue: unknown,
    condition: FilterCondition
): boolean {
    if (fieldValue === null || fieldValue === undefined) return false;
    const target = condition.value === true || condition.value === 'true';
    return Boolean(fieldValue) === target;
}

// ─── Type guards ─────────────────────────────────────────────────

function isDateRange(value: unknown): value is DateRangeValue {
    return (
        typeof value === 'object' &&
        value !== null &&
        'from' in value &&
        'to' in value
    );
}

function isAmountRange(value: unknown): value is AmountRangeValue {
    return (
        typeof value === 'object' &&
        value !== null &&
        'min' in value &&
        'max' in value
    );
}
