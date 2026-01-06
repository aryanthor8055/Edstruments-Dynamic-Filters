import { useMemo, useState } from 'react';
import { Container, Typography, Box, ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { FilterBuilder } from './components/FilterBuilder';
import { DataTable } from './components/DataTable';
import type { FilterCondition } from './types';
import { sampleData } from './data/sampleData';
import { filterEmployees } from './utils/filterUtils';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  const [filterConditions, setFilterConditions] = useState<FilterCondition[]>([]);

  const filteredEmployees = useMemo(() => {
    return filterEmployees(sampleData, filterConditions);
  }, [filterConditions]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth={false} sx={{ py: 4, px: { xs: 2, sm: 3, md: 4 } }}>
        <Box sx={{ mb: 4, pb: 3, borderBottom: 2, borderColor: 'divider', pt: 2 }}>
          <Typography 
            variant="h4" 
            component="h1" 
            gutterBottom 
            sx={{ 
              fontWeight: 700, 
              color: '#1976d2',
              fontSize: '2rem',
              display: 'block',
              visibility: 'visible',
              opacity: 1
            }}
          >
            Dynamic Filter Component System
          </Typography>
          <Typography 
            variant="body1" 
            color="text.secondary" 
            sx={{ 
              fontSize: '1.1rem',
              mt: 1,
              display: 'block',
              visibility: 'visible',
              opacity: 1
            }}
          >
            Build and apply filters to employee data with real-time updates
          </Typography>
        </Box>

        <FilterBuilder
          conditions={filterConditions}
          onConditionsChange={setFilterConditions}
        />

        <DataTable employees={sampleData} filteredEmployees={filteredEmployees} />
      </Container>
    </ThemeProvider>
  );
}

export default App;

