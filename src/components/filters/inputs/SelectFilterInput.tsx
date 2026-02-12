/**
 * SelectFilterInput — Single-select dropdown for "Is / Is Not" filtering.
 */
import React from 'react';
import FormControl from '@mui/material/FormControl';
import Select, { type SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import type { SelectOption } from '../../../types';

interface SelectFilterInputProps {
    value: string;
    options: SelectOption[];
    onChange: (value: string) => void;
}

export const SelectFilterInput: React.FC<SelectFilterInputProps> = ({
    value,
    options,
    onChange,
}) => {
    const handleChange = (e: SelectChangeEvent) => {
        onChange(e.target.value);
    };

    return (
        <FormControl size="small" sx={{ minWidth: 180 }}>
            <Select
                value={value}
                onChange={handleChange}
                displayEmpty
                aria-label="Select filter value"
            >
                <MenuItem value="" disabled>
                    <em>Select value...</em>
                </MenuItem>
                {options.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>
                        {opt.label}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
};
