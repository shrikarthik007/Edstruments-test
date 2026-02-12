/**
 * AmountRangeFilterInput — Min/Max number inputs for currency range filtering.
 */
import React from 'react';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';
import type { AmountRangeValue } from '../../../types';

interface AmountRangeFilterInputProps {
    value: AmountRangeValue;
    onChange: (value: AmountRangeValue) => void;
}

export const AmountRangeFilterInput: React.FC<AmountRangeFilterInputProps> = ({
    value,
    onChange,
}) => {
    const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value;
        onChange({
            ...value,
            min: raw === '' ? null : parseFloat(raw),
        });
    };

    const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value;
        onChange({
            ...value,
            max: raw === '' ? null : parseFloat(raw),
        });
    };

    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 300 }}>
            <TextField
                size="small"
                type="number"
                placeholder="Min"
                value={value.min ?? ''}
                onChange={handleMinChange}
                sx={{ minWidth: 130 }}
                aria-label="Minimum amount"
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">$</InputAdornment>
                    ),
                }}
            />
            <Typography variant="body2" color="text.secondary">
                to
            </Typography>
            <TextField
                size="small"
                type="number"
                placeholder="Max"
                value={value.max ?? ''}
                onChange={handleMaxChange}
                sx={{ minWidth: 130 }}
                aria-label="Maximum amount"
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">$</InputAdornment>
                    ),
                }}
            />
        </Box>
    );
};
