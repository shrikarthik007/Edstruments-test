/**
 * FilterBuilder — The main filter panel container.
 * Renders a list of FilterRows and provides add/clear controls.
 */
import React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import Collapse from '@mui/material/Collapse';
import { Plus, Trash2, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import type { FilterCondition } from '../../types';
import { FIELD_CONFIGS } from '../../config/fieldConfig';
import { FilterRow } from './FilterRow';

interface FilterBuilderProps {
    conditions: FilterCondition[];
    onUpdate: (id: string, updates: Partial<FilterCondition>) => void;
    onRemove: (id: string) => void;
    onAdd: () => void;
    onClear: () => void;
    filteredCount: number;
    totalCount: number;
}

export const FilterBuilder: React.FC<FilterBuilderProps> = ({
    conditions,
    onUpdate,
    onRemove,
    onAdd,
    onClear,
    filteredCount,
    totalCount,
}) => {
    const [expanded, setExpanded] = React.useState(true);
    const activeFilterCount = conditions.filter(
        (c) => c.fieldKey && c.operator
    ).length;

    return (
        <Paper
            elevation={0}
            sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                overflow: 'hidden',
                mb: 3,
                bgcolor: 'background.paper',
            }}
        >
            {/* Header */}
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    px: 2.5,
                    py: 1.5,
                    cursor: 'pointer',
                    '&:hover': { bgcolor: 'action.hover' },
                    transition: 'background-color 0.15s ease',
                }}
                onClick={() => setExpanded(!expanded)}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Filter size={20} />
                    <Typography variant="subtitle1" fontWeight={600}>
                        Filters
                    </Typography>
                    {activeFilterCount > 0 && (
                        <Chip
                            label={`${activeFilterCount} active`}
                            size="small"
                            color="primary"
                            sx={{ height: 24 }}
                        />
                    )}
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                        {filteredCount} of {totalCount} records
                    </Typography>
                    {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </Box>
            </Box>

            <Collapse in={expanded}>
                <Divider />
                <Box sx={{ px: 2.5, py: 2 }}>
                    {/* Filter rows */}
                    {conditions.length === 0 ? (
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ py: 2, textAlign: 'center' }}
                        >
                            No filters applied. Click "Add Filter" to get started.
                        </Typography>
                    ) : (
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                            {conditions.map((condition, index) => (
                                <React.Fragment key={condition.id}>
                                    {index > 0 && (
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, pl: 1 }}>
                                            <Chip
                                                label="AND"
                                                size="small"
                                                variant="outlined"
                                                sx={{
                                                    height: 20,
                                                    fontSize: '0.7rem',
                                                    fontWeight: 700,
                                                    color: 'primary.main',
                                                    borderColor: 'primary.main',
                                                }}
                                            />
                                        </Box>
                                    )}
                                    <FilterRow
                                        condition={condition}
                                        fieldConfigs={FIELD_CONFIGS}
                                        onUpdate={onUpdate}
                                        onRemove={onRemove}
                                    />
                                </React.Fragment>
                            ))}
                        </Box>
                    )}

                    {/* Action buttons */}
                    <Divider sx={{ my: 1.5 }} />
                    <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-start' }}>
                        <Button
                            variant="outlined"
                            size="small"
                            startIcon={<Plus size={16} />}
                            onClick={onAdd}
                            sx={{ textTransform: 'none', fontWeight: 500 }}
                        >
                            Add Filter
                        </Button>
                        {conditions.length > 0 && (
                            <Button
                                variant="outlined"
                                size="small"
                                color="error"
                                startIcon={<Trash2 size={16} />}
                                onClick={onClear}
                                sx={{ textTransform: 'none', fontWeight: 500 }}
                            >
                                Clear All
                            </Button>
                        )}
                    </Box>
                </Box>
            </Collapse>
        </Paper>
    );
};
