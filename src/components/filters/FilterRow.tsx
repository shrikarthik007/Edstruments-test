/**
 * FilterRow — A single filter condition row.
 * Contains: Field selector → Operator selector → Value input → Remove button.
 * Dynamically updates available operators and input type when field changes.
 */
import React, { useCallback } from 'react';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import Select, { type SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { X } from 'lucide-react';
import type {
    FilterCondition,
    FilterFieldConfig,
    FilterOperator,
    FilterValue,
} from '../../types';
import { FieldType } from '../../types';
import { FilterValueInput } from './inputs/FilterValueInput';

interface FilterRowProps {
    condition: FilterCondition;
    fieldConfigs: FilterFieldConfig[];
    onUpdate: (id: string, updates: Partial<FilterCondition>) => void;
    onRemove: (id: string) => void;
}

/** Get the default value for a field type */
function getDefaultValue(type: FieldType): FilterValue {
    switch (type) {
        case FieldType.Text:
            return '';
        case FieldType.Number:
            return '';
        case FieldType.Date:
            return { from: null, to: null };
        case FieldType.Amount:
            return { min: null, max: null };
        case FieldType.SingleSelect:
            return '';
        case FieldType.MultiSelect:
            return [];
        case FieldType.Boolean:
            return true;
        default:
            return null;
    }
}

export const FilterRow: React.FC<FilterRowProps> = ({
    condition,
    fieldConfigs,
    onUpdate,
    onRemove,
}) => {
    const selectedFieldConfig = fieldConfigs.find(
        (f) => f.key === condition.fieldKey
    );

    // When the field changes, reset operator and value
    const handleFieldChange = useCallback(
        (e: SelectChangeEvent) => {
            const newFieldKey = e.target.value;
            const newConfig = fieldConfigs.find((f) => f.key === newFieldKey);
            onUpdate(condition.id, {
                fieldKey: newFieldKey,
                operator: newConfig?.operators[0]?.value ?? '',
                value: newConfig ? getDefaultValue(newConfig.type) : null,
            });
        },
        [condition.id, fieldConfigs, onUpdate]
    );

    // When the operator changes, keep the value
    const handleOperatorChange = useCallback(
        (e: SelectChangeEvent) => {
            onUpdate(condition.id, {
                operator: e.target.value as FilterOperator,
            });
        },
        [condition.id, onUpdate]
    );

    // When the value changes
    const handleValueChange = useCallback(
        (value: FilterValue) => {
            onUpdate(condition.id, { value });
        },
        [condition.id, onUpdate]
    );

    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                py: 1,
                px: 0.5,
                flexWrap: 'wrap',
                '&:hover': {
                    bgcolor: 'action.hover',
                    borderRadius: 1,
                },
                transition: 'background-color 0.15s ease',
            }}
        >
            {/* Field Selector */}
            <FormControl size="small" sx={{ minWidth: 160 }}>
                <Select
                    value={condition.fieldKey}
                    onChange={handleFieldChange}
                    displayEmpty
                    aria-label="Select field"
                >
                    <MenuItem value="" disabled>
                        <em>Select field...</em>
                    </MenuItem>
                    {fieldConfigs.map((fc) => (
                        <MenuItem key={fc.key} value={fc.key}>
                            {fc.label}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>

            {/* Operator Selector — only shown when field is selected */}
            {selectedFieldConfig && (
                <FormControl size="small" sx={{ minWidth: 160 }}>
                    <Select
                        value={condition.operator}
                        onChange={handleOperatorChange}
                        displayEmpty
                        aria-label="Select operator"
                    >
                        {selectedFieldConfig.operators.map((op) => (
                            <MenuItem key={op.value} value={op.value}>
                                {op.label}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            )}

            {/* Value Input — only shown when field and operator are selected */}
            {selectedFieldConfig && condition.operator && (
                <FilterValueInput
                    fieldConfig={selectedFieldConfig}
                    value={condition.value}
                    onChange={handleValueChange}
                />
            )}

            {/* Remove Button */}
            <Tooltip title="Remove filter" arrow>
                <IconButton
                    size="small"
                    onClick={() => onRemove(condition.id)}
                    sx={{
                        color: 'error.main',
                        '&:hover': {
                            bgcolor: 'error.main',
                            color: 'white',
                        },
                        transition: 'all 0.15s ease',
                    }}
                    aria-label="Remove this filter"
                >
                    <X size={18} />
                </IconButton>
            </Tooltip>
        </Box>
    );
};
