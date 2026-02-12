/**
 * MultiSelectFilterInput — Multi-select dropdown with checkboxes.
 * Used for "In / Not In" operators on array fields like skills.
 */
import React from 'react';
import FormControl from '@mui/material/FormControl';
import Select, { type SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import type { SelectOption } from '../../../types';

interface MultiSelectFilterInputProps {
    value: string[];
    options: SelectOption[];
    onChange: (value: string[]) => void;
}

export const MultiSelectFilterInput: React.FC<MultiSelectFilterInputProps> = ({
    value,
    options,
    onChange,
}) => {
    const handleChange = (e: SelectChangeEvent<string[]>) => {
        const selected = e.target.value;
        onChange(typeof selected === 'string' ? selected.split(',') : selected);
    };

    return (
        <FormControl size="small" sx={{ minWidth: 220 }}>
            <Select
                multiple
                value={value}
                onChange={handleChange}
                displayEmpty
                aria-label="Select multiple values"
                renderValue={(selected) => {
                    if (selected.length === 0) {
                        return <em style={{ color: '#999' }}>Select values...</em>;
                    }
                    return (
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                            {selected.map((v) => (
                                <Chip
                                    key={v}
                                    label={options.find((o) => o.value === v)?.label ?? v}
                                    size="small"
                                    sx={{ height: 22 }}
                                />
                            ))}
                        </Box>
                    );
                }}
            >
                {options.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>
                        <Checkbox checked={value.includes(opt.value)} size="small" />
                        <ListItemText primary={opt.label} />
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
};
