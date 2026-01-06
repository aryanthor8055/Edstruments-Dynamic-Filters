// Field types supported by the filter system
export type FieldType = 
  | 'text'
  | 'number'
  | 'date'
  | 'amount'
  | 'singleSelect'
  | 'multiSelect'
  | 'boolean';

// Operators for text fields
export type TextOperator = 'equals' | 'contains' | 'startsWith' | 'endsWith' | 'doesNotContain';

// Operators for number fields
export type NumberOperator = 'equals' | 'greaterThan' | 'lessThan' | 'greaterThanOrEqual' | 'lessThanOrEqual';

// Operators for date fields
export type DateOperator = 'between';

// Operators for amount fields
export type AmountOperator = 'between';

// Operators for single select fields
export type SingleSelectOperator = 'is' | 'isNot';

// Operators for multi-select fields
export type MultiSelectOperator = 'in' | 'notIn';

// Operators for boolean fields
export type BooleanOperator = 'is';

// Union of all operators
export type FilterOperator = 
  | TextOperator 
  | NumberOperator 
  | DateOperator 
  | AmountOperator 
  | SingleSelectOperator 
  | MultiSelectOperator 
  | BooleanOperator;

// Filter condition interface
export interface FilterCondition {
  id: string;
  field: string;
  operator: FilterOperator;
  value: any; // Can be string, number, array, boolean, or date range object
}

// Field definition interface
export interface FieldDefinition {
  key: string;
  label: string;
  type: FieldType;
  operators: FilterOperator[];
  options?: string[]; // For select fields
  path?: string; // For nested fields (e.g., 'address.city')
}

// Date range value
export interface DateRange {
  start: string;
  end: string;
}

// Amount range value
export interface AmountRange {
  min: number;
  max: number;
}

// Employee data structure
export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  role: string;
  salary: number;
  joinDate: string;
  isActive: boolean;
  skills: string[];
  address: {
    city: string;
    state: string;
    country: string;
  };
  projects: number;
  lastReview: string;
  performanceRating: number;
}

// Filter state
export interface FilterState {
  conditions: FilterCondition[];
}

