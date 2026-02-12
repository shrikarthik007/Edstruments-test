/**
 * BooleanFilterInput — Toggle switch for boolean field filtering.
 */
import React from 'react';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';

interface BooleanFilterInputProps {
    value: boolean;
    onChange: (value: boolean) => void;
}

export const BooleanFilterInput: React.FC<BooleanFilterInputProps> = ({
    value,
    onChange,
}) => {
    return (
        <FormControlLabel
            control={
                <Switch
                    checked={value}
                    onChange={(e) => onChange(e.target.checked)}
                    size="small"
                    aria-label="Boolean filter value"
                />
            }
            label={value ? 'Yes' : 'No'}
            sx={{ ml: 0.5 }}
        />
    );
};
