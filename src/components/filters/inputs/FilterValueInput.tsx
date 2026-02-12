/**
 * FilterValueInput — Factory component that renders the appropriate input
 * based on the field type. This is the core dynamic rendering mechanism.
 */
import React from 'react';
import type {
    FilterFieldConfig,
    FilterValue,
    DateRangeValue,
    AmountRangeValue,
} from '../../../types';
import { FieldType } from '../../../types';
import { TextFilterInput } from './TextFilterInput';
import { NumberFilterInput } from './NumberFilterInput';
import { DateRangeFilterInput } from './DateRangeFilterInput';
import { AmountRangeFilterInput } from './AmountRangeFilterInput';
import { SelectFilterInput } from './SelectFilterInput';
import { MultiSelectFilterInput } from './MultiSelectFilterInput';
import { BooleanFilterInput } from './BooleanFilterInput';

interface FilterValueInputProps {
    fieldConfig: FilterFieldConfig;
    value: FilterValue;
    onChange: (value: FilterValue) => void;
}

/**
 * Renders the correct input component based on the field type.
 * Handles default value initialization for each type.
 */
export const FilterValueInput: React.FC<FilterValueInputProps> = ({
    fieldConfig,
    value,
    onChange,
}) => {
    switch (fieldConfig.type) {
        case FieldType.Text:
            return (
                <TextFilterInput
                    value={typeof value === 'string' ? value : ''}
                    onChange={onChange}
                />
            );

        case FieldType.Number:
            return (
                <NumberFilterInput
                    value={typeof value === 'number' || typeof value === 'string' ? value : ''}
                    onChange={(v) => onChange(v as FilterValue)}
                />
            );

        case FieldType.Date:
            return (
                <DateRangeFilterInput
                    value={
                        isDateRange(value)
                            ? value
                            : { from: null, to: null }
                    }
                    onChange={onChange}
                />
            );

        case FieldType.Amount:
            return (
                <AmountRangeFilterInput
                    value={
                        isAmountRange(value)
                            ? value
                            : { min: null, max: null }
                    }
                    onChange={onChange}
                />
            );

        case FieldType.SingleSelect:
            return (
                <SelectFilterInput
                    value={typeof value === 'string' ? value : ''}
                    options={fieldConfig.options ?? []}
                    onChange={onChange}
                />
            );

        case FieldType.MultiSelect:
            return (
                <MultiSelectFilterInput
                    value={Array.isArray(value) ? value : []}
                    options={fieldConfig.options ?? []}
                    onChange={onChange}
                />
            );

        case FieldType.Boolean:
            return (
                <BooleanFilterInput
                    value={typeof value === 'boolean' ? value : true}
                    onChange={onChange}
                />
            );

        default:
            return null;
    }
};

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
