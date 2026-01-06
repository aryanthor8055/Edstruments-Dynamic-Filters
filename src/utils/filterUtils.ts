import type { Employee, FilterCondition, FieldDefinition, DateRange, AmountRange } from '../types';
import { fieldDefinitions } from '../data/fieldDefinitions';

// Get nested value from object using dot notation
export const getNestedValue = (obj: any, path: string): any => {
  return path.split('.').reduce((current, prop) => current?.[prop], obj);
};

// Get field definition by key
export const getFieldDefinition = (fieldKey: string): FieldDefinition | undefined => {
  return fieldDefinitions.find(field => field.key === fieldKey);
};

// Text filtering functions
const applyTextFilter = (value: any, operator: string, filterValue: string): boolean => {
  const stringValue = String(value || '').toLowerCase();
  const filterStr = String(filterValue || '').toLowerCase();
  
  switch (operator) {
    case 'equals':
      return stringValue === filterStr;
    case 'contains':
      return stringValue.includes(filterStr);
    case 'startsWith':
      return stringValue.startsWith(filterStr);
    case 'endsWith':
      return stringValue.endsWith(filterStr);
    case 'doesNotContain':
      return !stringValue.includes(filterStr);
    default:
      return true;
  }
};

// Number filtering functions
const applyNumberFilter = (value: any, operator: string, filterValue: number): boolean => {
  const numValue = Number(value);
  const filterNum = Number(filterValue);
  
  if (isNaN(numValue) || isNaN(filterNum)) return false;
  
  switch (operator) {
    case 'equals':
      return numValue === filterNum;
    case 'greaterThan':
      return numValue > filterNum;
    case 'lessThan':
      return numValue < filterNum;
    case 'greaterThanOrEqual':
      return numValue >= filterNum;
    case 'lessThanOrEqual':
      return numValue <= filterNum;
    default:
      return true;
  }
};

// Date filtering functions
const applyDateFilter = (value: any, operator: string, filterValue: DateRange): boolean => {
  if (operator === 'between') {
    const dateValue = new Date(value);
    const startDate = new Date(filterValue.start);
    const endDate = new Date(filterValue.end);
    
    // Set time to start/end of day for proper comparison
    startDate.setHours(0, 0, 0, 0);
    endDate.setHours(23, 59, 59, 999);
    dateValue.setHours(12, 0, 0, 0);
    
    return dateValue >= startDate && dateValue <= endDate;
  }
  return true;
};

// Amount filtering functions
const applyAmountFilter = (value: any, operator: string, filterValue: AmountRange): boolean => {
  if (operator === 'between') {
    const numValue = Number(value);
    return numValue >= filterValue.min && numValue <= filterValue.max;
  }
  return true;
};

// Single select filtering functions
const applySingleSelectFilter = (value: any, operator: string, filterValue: string): boolean => {
  switch (operator) {
    case 'is':
      return value === filterValue;
    case 'isNot':
      return value !== filterValue;
    default:
      return true;
  }
};

// Multi-select filtering functions
const applyMultiSelectFilter = (value: any, operator: string, filterValue: string[]): boolean => {
  if (!Array.isArray(value)) return false;
  
  switch (operator) {
    case 'in':
      return filterValue.some(item => value.includes(item));
    case 'notIn':
      return !filterValue.some(item => value.includes(item));
    default:
      return true;
  }
};

// Boolean filtering functions
const applyBooleanFilter = (value: any, operator: string, filterValue: boolean): boolean => {
  if (operator === 'is') {
    return Boolean(value) === Boolean(filterValue);
  }
  return true;
};

// Apply a single filter condition to an employee
const applyFilterCondition = (employee: Employee, condition: FilterCondition): boolean => {
  const fieldDef = getFieldDefinition(condition.field);
  if (!fieldDef) return true;
  
  // Skip if value is empty or invalid
  if (condition.value === null || condition.value === undefined || condition.value === '') {
    // For range types, check if both values are provided
    if (fieldDef.type === 'date') {
      const range = condition.value as DateRange;
      if (!range || !range.start || !range.end) {
        return true; // Skip filter if incomplete
      }
    } else if (fieldDef.type === 'amount') {
      const range = condition.value as AmountRange;
      if (!range || range.min === undefined || range.max === undefined) {
        return true; // Skip filter if incomplete
      }
    } else if (fieldDef.type === 'multiSelect' && (!Array.isArray(condition.value) || condition.value.length === 0)) {
      return true; // Skip filter if no selections
    } else {
      return true; // Skip filter if value is empty
    }
  }
  
  const fieldValue = fieldDef.path 
    ? getNestedValue(employee, fieldDef.path)
    : (employee as any)[condition.field];
  
  // Handle null/undefined field values
  if (fieldValue === null || fieldValue === undefined) {
    return false;
  }
  
  switch (fieldDef.type) {
    case 'text':
      return applyTextFilter(fieldValue, condition.operator, condition.value);
    case 'number':
      return applyNumberFilter(fieldValue, condition.operator, condition.value);
    case 'date':
      return applyDateFilter(fieldValue, condition.operator, condition.value);
    case 'amount':
      return applyAmountFilter(fieldValue, condition.operator, condition.value);
    case 'singleSelect':
      return applySingleSelectFilter(fieldValue, condition.operator, condition.value);
    case 'multiSelect':
      return applyMultiSelectFilter(fieldValue, condition.operator, condition.value);
    case 'boolean':
      return applyBooleanFilter(fieldValue, condition.operator, condition.value);
    default:
      return true;
  }
};

// Filter employees based on all conditions (AND logic between different fields)
export const filterEmployees = (
  employees: Employee[],
  conditions: FilterCondition[]
): Employee[] => {
  if (conditions.length === 0) return employees;
  
  return employees.filter(employee => {
    return conditions.every(condition => applyFilterCondition(employee, condition));
  });
};

