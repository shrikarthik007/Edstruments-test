/**
 * Field Configuration Registry
 * 
 * Single source of truth for all filterable fields.
 * To add a new filterable field, simply add an entry here — the UI
 * and filtering engine will pick it up automatically.
 */
import type { FilterFieldConfig } from '../types';
import {
    FieldType,
    TextOperator,
    NumberOperator,
    DateOperator,
    AmountOperator,
    SingleSelectOperator,
    MultiSelectOperator,
    BooleanOperator,
} from '../types';

// ─── Operator labels per type ────────────────────────────────────
const TEXT_OPERATORS = [
    { value: TextOperator.Equals, label: 'Equals' },
    { value: TextOperator.Contains, label: 'Contains' },
    { value: TextOperator.StartsWith, label: 'Starts With' },
    { value: TextOperator.EndsWith, label: 'Ends With' },
    { value: TextOperator.DoesNotContain, label: 'Does Not Contain' },
];

const NUMBER_OPERATORS = [
    { value: NumberOperator.Equals, label: 'Equals' },
    { value: NumberOperator.GreaterThan, label: 'Greater Than' },
    { value: NumberOperator.LessThan, label: 'Less Than' },
    { value: NumberOperator.GreaterThanOrEqual, label: 'Greater Than or Equal' },
    { value: NumberOperator.LessThanOrEqual, label: 'Less Than or Equal' },
];

const DATE_OPERATORS = [
    { value: DateOperator.Between, label: 'Between' },
];

const AMOUNT_OPERATORS = [
    { value: AmountOperator.Between, label: 'Between' },
];

const SINGLE_SELECT_OPERATORS = [
    { value: SingleSelectOperator.Is, label: 'Is' },
    { value: SingleSelectOperator.IsNot, label: 'Is Not' },
];

const MULTI_SELECT_OPERATORS = [
    { value: MultiSelectOperator.In, label: 'In' },
    { value: MultiSelectOperator.NotIn, label: 'Not In' },
];

const BOOLEAN_OPERATORS = [
    { value: BooleanOperator.Is, label: 'Is' },
];

// ─── Department options ──────────────────────────────────────────
const DEPARTMENT_OPTIONS = [
    { value: 'Engineering', label: 'Engineering' },
    { value: 'Marketing', label: 'Marketing' },
    { value: 'Sales', label: 'Sales' },
    { value: 'Human Resources', label: 'Human Resources' },
    { value: 'Finance', label: 'Finance' },
    { value: 'Design', label: 'Design' },
    { value: 'Product', label: 'Product' },
    { value: 'Operations', label: 'Operations' },
    { value: 'Legal', label: 'Legal' },
    { value: 'Customer Support', label: 'Customer Support' },
];

// ─── Skills options ──────────────────────────────────────────────
const SKILLS_OPTIONS = [
    { value: 'React', label: 'React' },
    { value: 'TypeScript', label: 'TypeScript' },
    { value: 'Node.js', label: 'Node.js' },
    { value: 'GraphQL', label: 'GraphQL' },
    { value: 'Python', label: 'Python' },
    { value: 'Java', label: 'Java' },
    { value: 'AWS', label: 'AWS' },
    { value: 'Docker', label: 'Docker' },
    { value: 'Kubernetes', label: 'Kubernetes' },
    { value: 'SQL', label: 'SQL' },
    { value: 'MongoDB', label: 'MongoDB' },
    { value: 'Redis', label: 'Redis' },
    { value: 'Figma', label: 'Figma' },
    { value: 'CSS', label: 'CSS' },
    { value: 'JavaScript', label: 'JavaScript' },
    { value: 'Vue.js', label: 'Vue.js' },
    { value: 'Angular', label: 'Angular' },
    { value: 'Go', label: 'Go' },
    { value: 'Rust', label: 'Rust' },
    { value: 'C++', label: 'C++' },
];

// ─── Country options ─────────────────────────────────────────────
const COUNTRY_OPTIONS = [
    { value: 'USA', label: 'USA' },
    { value: 'UK', label: 'UK' },
    { value: 'Canada', label: 'Canada' },
    { value: 'Germany', label: 'Germany' },
    { value: 'India', label: 'India' },
    { value: 'Australia', label: 'Australia' },
    { value: 'Japan', label: 'Japan' },
    { value: 'France', label: 'France' },
];

// ─── Field Config Registry ──────────────────────────────────────
export const FIELD_CONFIGS: FilterFieldConfig[] = [
    {
        key: 'name',
        label: 'Name',
        type: FieldType.Text,
        operators: TEXT_OPERATORS,
    },
    {
        key: 'email',
        label: 'Email',
        type: FieldType.Text,
        operators: TEXT_OPERATORS,
    },
    {
        key: 'department',
        label: 'Department',
        type: FieldType.SingleSelect,
        operators: SINGLE_SELECT_OPERATORS,
        options: DEPARTMENT_OPTIONS,
    },
    {
        key: 'role',
        label: 'Role',
        type: FieldType.Text,
        operators: TEXT_OPERATORS,
    },
    {
        key: 'salary',
        label: 'Salary',
        type: FieldType.Amount,
        operators: AMOUNT_OPERATORS,
    },
    {
        key: 'joinDate',
        label: 'Join Date',
        type: FieldType.Date,
        operators: DATE_OPERATORS,
    },
    {
        key: 'isActive',
        label: 'Active Status',
        type: FieldType.Boolean,
        operators: BOOLEAN_OPERATORS,
    },
    {
        key: 'skills',
        label: 'Skills',
        type: FieldType.MultiSelect,
        operators: MULTI_SELECT_OPERATORS,
        options: SKILLS_OPTIONS,
    },
    {
        key: 'address.city',
        label: 'City',
        type: FieldType.Text,
        operators: TEXT_OPERATORS,
    },
    {
        key: 'address.state',
        label: 'State',
        type: FieldType.Text,
        operators: TEXT_OPERATORS,
    },
    {
        key: 'address.country',
        label: 'Country',
        type: FieldType.SingleSelect,
        operators: SINGLE_SELECT_OPERATORS,
        options: COUNTRY_OPTIONS,
    },
    {
        key: 'projects',
        label: 'Projects',
        type: FieldType.Number,
        operators: NUMBER_OPERATORS,
    },
    {
        key: 'lastReview',
        label: 'Last Review',
        type: FieldType.Date,
        operators: DATE_OPERATORS,
    },
    {
        key: 'performanceRating',
        label: 'Performance Rating',
        type: FieldType.Number,
        operators: NUMBER_OPERATORS,
    },
];

/** Lookup a field config by its key */
export const getFieldConfig = (key: string): FilterFieldConfig | undefined =>
    FIELD_CONFIGS.find((f) => f.key === key);
