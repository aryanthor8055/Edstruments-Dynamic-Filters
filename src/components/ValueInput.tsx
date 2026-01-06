import React from 'react';
import { TextField, MenuItem, Switch, FormControlLabel, Box } from '@mui/material';
import type { FieldDefinition, DateRange, AmountRange } from '../types';

interface ValueInputProps {
  fieldDef: FieldDefinition;
  value: any;
  onChange: (value: any) => void;
}

export const ValueInput: React.FC<ValueInputProps> = ({ fieldDef, value, onChange }) => {
  const handleChange = (newValue: any) => {
    onChange(newValue);
  };

  switch (fieldDef.type) {
    case 'text':
      return (
        <TextField
          fullWidth
          size="small"
          value={value || ''}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="Enter value"
        />
      );

    case 'number':
      return (
        <TextField
          fullWidth
          size="small"
          type="number"
          value={value || ''}
          onChange={(e) => handleChange(Number(e.target.value))}
          placeholder="Enter number"
        />
      );

    case 'date':
      return (
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <TextField
            size="small"
            type="date"
            label="Start Date"
            value={(value as DateRange)?.start || ''}
            onChange={(e) =>
              handleChange({
                ...(value as DateRange),
                start: e.target.value,
                end: (value as DateRange)?.end || '',
              })
            }
            InputLabelProps={{ shrink: true }}
            sx={{ flex: 1 }}
          />
          <TextField
            size="small"
            type="date"
            label="End Date"
            value={(value as DateRange)?.end || ''}
            onChange={(e) =>
              handleChange({
                ...(value as DateRange),
                start: (value as DateRange)?.start || '',
                end: e.target.value,
              })
            }
            InputLabelProps={{ shrink: true }}
            sx={{ flex: 1 }}
          />
        </Box>
      );

    case 'amount':
      return (
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <TextField
            size="small"
            type="number"
            label="Min"
            value={(value as AmountRange)?.min || ''}
            onChange={(e) =>
              handleChange({
                ...(value as AmountRange),
                min: Number(e.target.value),
                max: (value as AmountRange)?.max || 0,
              })
            }
            InputLabelProps={{ shrink: true }}
            sx={{ flex: 1 }}
          />
          <TextField
            size="small"
            type="number"
            label="Max"
            value={(value as AmountRange)?.max || ''}
            onChange={(e) =>
              handleChange({
                ...(value as AmountRange),
                min: (value as AmountRange)?.min || 0,
                max: Number(e.target.value),
              })
            }
            InputLabelProps={{ shrink: true }}
            sx={{ flex: 1 }}
          />
        </Box>
      );

    case 'singleSelect':
      return (
        <TextField
          fullWidth
          size="small"
          select
          value={value || ''}
          onChange={(e) => handleChange(e.target.value)}
        >
          {fieldDef.options?.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
      );

    case 'multiSelect':
      return (
        <TextField
          fullWidth
          size="small"
          select
          SelectProps={{
            multiple: true,
            renderValue: (selected) => (selected as string[]).join(', '),
          }}
          value={value || []}
          onChange={(e) => handleChange(e.target.value)}
        >
          {fieldDef.options?.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
      );

    case 'boolean':
      return (
        <FormControlLabel
          control={
            <Switch
              checked={value === true}
              onChange={(e) => handleChange(e.target.checked)}
            />
          }
          label={value === true ? 'True' : 'False'}
        />
      );

    default:
      return null;
  }
};

