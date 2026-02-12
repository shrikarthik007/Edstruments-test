/**
 * App.tsx — Main application shell.
 * Wires together: Theme → FilterBuilder → Filtering Engine → DataTable
 */
import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import Chip from '@mui/material/Chip';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Tooltip from '@mui/material/Tooltip';
import { Download, FileSpreadsheet, FileJson, Users } from 'lucide-react';
import { theme } from './config/theme';
import { useEmployees } from './hooks/useEmployees';
import { useFilters } from './hooks/useFilters';
import { useSorting } from './hooks/useSorting';
import { FilterBuilder } from './components/filters/FilterBuilder';
import { DataTable } from './components/table/DataTable';
import { exportToCSV, exportToJSON, getExportSummary } from './utils/export';

const App: React.FC = () => {
  const { data, loading, error } = useEmployees();
  const {
    conditions,
    filteredData,
    totalCount,
    filteredCount,
    addFilter,
    updateFilter,
    removeFilter,
    clearFilters,
  } = useFilters(data);
  const { sortState, sortedData, toggleSort } = useSorting(filteredData);

  // Export menu state
  const [exportAnchorEl, setExportAnchorEl] = React.useState<null | HTMLElement>(null);
  const exportMenuOpen = Boolean(exportAnchorEl);

  const handleExportClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setExportAnchorEl(event.currentTarget);
  };

  const handleExportClose = () => {
    setExportAnchorEl(null);
  };

  const handleExportCSV = () => {
    exportToCSV(sortedData);
    handleExportClose();
  };

  const handleExportJSON = () => {
    exportToJSON(sortedData);
    handleExportClose();
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* App Bar */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: 'background.paper',
          borderBottom: '1px solid',
          borderColor: 'divider',
          color: 'text.primary',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 1.5,
                background: 'linear-gradient(135deg, #4F46E5, #0EA5E9)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Users size={20} color="white" />
            </Box>
            <Typography variant="h6" fontWeight={700} sx={{ letterSpacing: '-0.02em' }}>
              Employee Directory
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {/* Record count */}
            <Chip
              label={`${filteredCount} / ${totalCount} records`}
              variant="outlined"
              size="small"
              sx={{ fontWeight: 500 }}
            />

            {/* Export button */}
            <Tooltip title={getExportSummary(totalCount, filteredCount)}>
              <Button
                variant="outlined"
                size="small"
                startIcon={<Download size={16} />}
                onClick={handleExportClick}
                sx={{ textTransform: 'none', fontWeight: 500 }}
              >
                Export
              </Button>
            </Tooltip>
            <Menu
              anchorEl={exportAnchorEl}
              open={exportMenuOpen}
              onClose={handleExportClose}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              <MenuItem onClick={handleExportCSV}>
                <ListItemIcon>
                  <FileSpreadsheet size={18} />
                </ListItemIcon>
                <ListItemText>Export as CSV</ListItemText>
              </MenuItem>
              <MenuItem onClick={handleExportJSON}>
                <ListItemIcon>
                  <FileJson size={18} />
                </ListItemIcon>
                <ListItemText>Export as JSON</ListItemText>
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="xl" sx={{ py: 3 }}>
        {/* Loading State */}
        {loading && (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: 400,
              flexDirection: 'column',
              gap: 2,
            }}
          >
            <CircularProgress />
            <Typography color="text.secondary">Loading employee data...</Typography>
          </Box>
        )}

        {/* Error State */}
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            Failed to load data: {error}
          </Alert>
        )}

        {/* Main UI */}
        {!loading && !error && (
          <>
            {/* Filter Builder */}
            <FilterBuilder
              conditions={conditions}
              onUpdate={updateFilter}
              onRemove={removeFilter}
              onAdd={addFilter}
              onClear={clearFilters}
              filteredCount={filteredCount}
              totalCount={totalCount}
            />

            {/* Data Table */}
            <DataTable
              data={sortedData}
              sortState={sortState}
              onSort={toggleSort}
            />
          </>
        )}
      </Container>
    </ThemeProvider>
  );
};

export default App;
