/**
 * NumberFilterInput — Number input with validation for numeric field filtering.
 */
import React from 'react';
import TextField from '@mui/material/TextField';

interface NumberFilterInputProps {
    value: number | string;
    onChange: (value: number | string) => void;
}

export const NumberFilterInput: React.FC<NumberFilterInputProps> = ({
    value,
    onChange,
}) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value;
        if (raw === '' || raw === '-') {
            onChange(raw);
            return;
        }
        const num = parseFloat(raw);
        if (!isNaN(num)) {
            onChange(num);
        }
    };

    return (
        <TextField
            size="small"
            type="number"
            placeholder="Enter number..."
            value={value ?? ''}
            onChange={handleChange}
            fullWidth
            sx={{ minWidth: 180 }}
            aria-label="Filter number value"
            inputProps={{ step: 'any' }}
        />
    );
};
