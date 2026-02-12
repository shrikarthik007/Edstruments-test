/**
 * DateRangeFilterInput — Date range picker using MUI X DatePicker.
 * Provides From and To date fields for "Between" operator.
 */
import React from 'react';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import dayjs, { type Dayjs } from 'dayjs';
import type { DateRangeValue } from '../../../types';

interface DateRangeFilterInputProps {
    value: DateRangeValue;
    onChange: (value: DateRangeValue) => void;
}

export const DateRangeFilterInput: React.FC<DateRangeFilterInputProps> = ({
    value,
    onChange,
}) => {
    const fromDate = value.from ? dayjs(value.from) : null;
    const toDate = value.to ? dayjs(value.to) : null;

    const handleFromChange = (date: Dayjs | null) => {
        onChange({
            ...value,
            from: date ? date.format('YYYY-MM-DD') : null,
        });
    };

    const handleToChange = (date: Dayjs | null) => {
        onChange({
            ...value,
            to: date ? date.format('YYYY-MM-DD') : null,
        });
    };

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 300 }}>
                <DatePicker
                    label="From"
                    value={fromDate}
                    onChange={handleFromChange}
                    slotProps={{
                        textField: {
                            size: 'small',
                            sx: { minWidth: 140 },
                            'aria-label': 'From date',
                        },
                    }}
                />
                <Typography variant="body2" color="text.secondary">
                    to
                </Typography>
                <DatePicker
                    label="To"
                    value={toDate}
                    onChange={handleToChange}
                    slotProps={{
                        textField: {
                            size: 'small',
                            sx: { minWidth: 140 },
                            'aria-label': 'To date',
                        },
                    }}
                />
            </Box>
        </LocalizationProvider>
    );
};
