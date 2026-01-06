import React, { useMemo } from 'react';
import { Box, Select, MenuItem, FormControl, InputLabel, IconButton, Paper } from '@mui/material';
import { Delete } from 'lucide-react';
import type { FilterCondition, FieldDefinition } from '../types';
import { fieldDefinitions } from '../data/fieldDefinitions';
import { ValueInput } from './ValueInput';

interface FilterRowProps {
  condition: FilterCondition;
  onFieldChange: (field: string) => void;
  onOperatorChange: (operator: string) => void;
  onValueChange: (value: any) => void;
  onRemove: () => void;
}

export const FilterRow: React.FC<FilterRowProps> = ({
  condition,
  onFieldChange,
  onOperatorChange,
  onValueChange,
  onRemove,
}) => {
  const fieldDef = useMemo(
    () => fieldDefinitions.find((f) => f.key === condition.field),
    [condition.field]
  );

  const getDefaultValue = (fieldDef: FieldDefinition | undefined): any => {
    if (!fieldDef) return '';
    
    switch (fieldDef.type) {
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

  const handleFieldChange = (newField: string) => {
    const newFieldDef = fieldDefinitions.find((f) => f.key === newField);
    if (newFieldDef) {
      onFieldChange(newField);
      // Reset operator to first available operator for new field
      onOperatorChange(newFieldDef.operators[0]);
      // Reset value to default for new field type
      onValueChange(getDefaultValue(newFieldDef));
    }
  };

  const getOperatorLabel = (operator: string): string => {
    const labels: Record<string, string> = {
      equals: 'Equals',
      contains: 'Contains',
      startsWith: 'Starts With',
      endsWith: 'Ends With',
      doesNotContain: 'Does Not Contain',
      greaterThan: 'Greater Than',
      lessThan: 'Less Than',
      greaterThanOrEqual: 'Greater Than or Equal',
      lessThanOrEqual: 'Less Than or Equal',
      between: 'Between',
      is: 'Is',
      isNot: 'Is Not',
      in: 'In',
      notIn: 'Not In',
    };
    return labels[operator] || operator;
  };

  return (
    <Paper elevation={1} sx={{ p: 2, mb: 2, borderRadius: 2, backgroundColor: 'background.default' }}>
      <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
        {/* Field Selector */}
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Field</InputLabel>
          <Select
            value={condition.field}
            label="Field"
            onChange={(e) => handleFieldChange(e.target.value)}
          >
            {fieldDefinitions.map((field) => (
              <MenuItem key={field.key} value={field.key}>
                {field.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Operator Selector */}
        <FormControl size="small" sx={{ minWidth: 200 }}>
          <InputLabel>Operator</InputLabel>
          <Select
            value={condition.operator}
            label="Operator"
            onChange={(e) => onOperatorChange(e.target.value)}
            disabled={!fieldDef}
          >
            {fieldDef?.operators.map((operator) => (
              <MenuItem key={operator} value={operator}>
                {getOperatorLabel(operator)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Value Input */}
        <Box sx={{ flex: 1 }}>
          {fieldDef && (
            <ValueInput
              fieldDef={fieldDef}
              value={condition.value}
              onChange={onValueChange}
            />
          )}
        </Box>

        {/* Remove Button */}
        <IconButton
          color="error"
          onClick={onRemove}
          size="small"
          sx={{ mt: 0.5 }}
        >
          <Delete size={20} />
        </IconButton>
      </Box>
    </Paper>
  );
};

