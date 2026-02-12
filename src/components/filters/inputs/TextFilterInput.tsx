/**
 * TextFilterInput — Text input for text field filtering.
 */
import React from 'react';
import TextField from '@mui/material/TextField';

interface TextFilterInputProps {
    value: string;
    onChange: (value: string) => void;
}

export const TextFilterInput: React.FC<TextFilterInputProps> = ({
    value,
    onChange,
}) => {
    return (
        <TextField
            size="small"
            placeholder="Enter value..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            fullWidth
            sx={{ minWidth: 180 }}
            aria-label="Filter value"
        />
    );
};
