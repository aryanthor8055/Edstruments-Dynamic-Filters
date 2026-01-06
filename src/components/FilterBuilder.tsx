import React from 'react';
import { Box, Button, Typography, Paper } from '@mui/material';
import { Plus, Trash2 } from 'lucide-react';
import type { FilterCondition } from '../types';
import { fieldDefinitions } from '../data/fieldDefinitions';
import { FilterRow } from './FilterRow';

interface FilterBuilderProps {
  conditions: FilterCondition[];
  onConditionsChange: (conditions: FilterCondition[]) => void;
}

export const FilterBuilder: React.FC<FilterBuilderProps> = ({
  conditions,
  onConditionsChange,
}) => {
  const addFilter = () => {
    const firstField = fieldDefinitions[0];
    const newCondition: FilterCondition = {
      id: Date.now().toString(),
      field: firstField.key,
      operator: firstField.operators[0] as FilterCondition['operator'],
      value: getDefaultValue(firstField.type),
    };
    onConditionsChange([...conditions, newCondition]);
  };

  const getDefaultValue = (fieldType: string): any => {
    switch (fieldType) {
      case 'date':
        return { start: '', end: '' };
      case 'amount':
        return { min: 0, max: 0 };
      case 'multiSelect':
        return [];
      case 'boolean':
        return true;
      default:
        return '';
    }
  };

  const updateCondition = (id: string, updates: Partial<FilterCondition>) => {
    onConditionsChange(
      conditions.map((condition) =>
        condition.id === id ? { ...condition, ...updates } : condition
      )
    );
  };

  const removeCondition = (id: string) => {
    onConditionsChange(conditions.filter((condition) => condition.id !== id));
  };

  const clearAllFilters = () => {
    onConditionsChange([]);
  };

  return (
    <Paper elevation={2} sx={{ p: 3, mb: 3, borderRadius: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>Filters</Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            startIcon={<Plus size={18} />}
            onClick={addFilter}
            size="small"
          >
            Add Filter
          </Button>
          {conditions.length > 0 && (
            <Button
              variant="outlined"
              color="error"
              startIcon={<Trash2 size={18} />}
              onClick={clearAllFilters}
              size="small"
            >
              Clear All
            </Button>
          )}
        </Box>
      </Box>

      {conditions.length === 0 ? (
        <Typography variant="body2" color="text.secondary" sx={{ py: 2, textAlign: 'center' }}>
          No filters applied. Click "Add Filter" to start filtering.
        </Typography>
      ) : (
        <Box>
          {conditions.map((condition) => (
            <FilterRow
              key={condition.id}
              condition={condition}
              onFieldChange={(field) => updateCondition(condition.id, { field })}
              onOperatorChange={(operator) => updateCondition(condition.id, { operator: operator as FilterCondition['operator'] })}
              onValueChange={(value) => updateCondition(condition.id, { value })}
              onRemove={() => removeCondition(condition.id)}
            />
          ))}
        </Box>
      )}
    </Paper>
  );
};

