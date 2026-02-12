/**
 * Core type definitions for the Dynamic Filter Component System.
 * All types related to filtering, field configuration, and data models.
 */

// ─── Field Type Enum ─────────────────────────────────────────────
export enum FieldType {
  Text = 'text',
  Number = 'number',
  Date = 'date',
  Amount = 'amount',
  SingleSelect = 'single_select',
  MultiSelect = 'multi_select',
  Boolean = 'boolean',
}

// ─── Operator Definitions ────────────────────────────────────────
export enum TextOperator {
  Equals = 'equals',
  Contains = 'contains',
  StartsWith = 'starts_with',
  EndsWith = 'ends_with',
  DoesNotContain = 'does_not_contain',
}

export enum NumberOperator {
  Equals = 'equals',
  GreaterThan = 'greater_than',
  LessThan = 'less_than',
  GreaterThanOrEqual = 'gte',
  LessThanOrEqual = 'lte',
}

export enum DateOperator {
  Between = 'between',
}

export enum AmountOperator {
  Between = 'between',
}

export enum SingleSelectOperator {
  Is = 'is',
  IsNot = 'is_not',
}

export enum MultiSelectOperator {
  In = 'in',
  NotIn = 'not_in',
}

export enum BooleanOperator {
  Is = 'is',
}

// Union of all operator types
export type FilterOperator =
  | TextOperator
  | NumberOperator
  | DateOperator
  | AmountOperator
  | SingleSelectOperator
  | MultiSelectOperator
  | BooleanOperator;

// ─── Operator Metadata ──────────────────────────────────────────
export interface OperatorOption {
  value: FilterOperator;
  label: string;
}

// ─── Select Option ───────────────────────────────────────────────
export interface SelectOption {
  value: string;
  label: string;
}

// ─── Field Configuration ─────────────────────────────────────────
export interface FilterFieldConfig {
  /** Dot-notation key for nested access, e.g. "address.city" */
  key: string;
  /** Human-readable label shown in dropdowns */
  label: string;
  /** Data type — determines available operators & input component */
  type: FieldType;
  /** Available operators for this field type */
  operators: OperatorOption[];
  /** Predefined options (for SingleSelect / MultiSelect fields) */
  options?: SelectOption[];
}

// ─── Filter Value Types ──────────────────────────────────────────
export interface DateRangeValue {
  from: string | null;
  to: string | null;
}

export interface AmountRangeValue {
  min: number | null;
  max: number | null;
}

export type FilterValue =
  | string
  | number
  | boolean
  | string[]
  | DateRangeValue
  | AmountRangeValue
  | null;

// ─── Filter Condition ────────────────────────────────────────────
export interface FilterCondition {
  /** Unique ID for this filter row */
  id: string;
  /** Field key matching FilterFieldConfig.key */
  fieldKey: string;
  /** Selected operator */
  operator: FilterOperator | '';
  /** Current filter value */
  value: FilterValue;
}

// ─── Sort State ──────────────────────────────────────────────────
export type SortDirection = 'asc' | 'desc';

export interface SortState {
  key: string;
  direction: SortDirection;
}

// ─── Employee Data Model ─────────────────────────────────────────
export interface EmployeeAddress {
  city: string;
  state: string;
  country: string;
}

export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  role: string;
  salary: number;
  joinDate: string;
  isActive: boolean;
  skills: string[];
  address: EmployeeAddress;
  projects: number;
  lastReview: string;
  performanceRating: number;
}
