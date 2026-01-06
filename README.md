# Dynamic Filter Component System

A comprehensive, type-safe dynamic filter component system built with React 18 and TypeScript. This application allows users to build complex filter conditions and apply them to a data table in real-time.

## Features

### 🎯 Core Functionality

- **Dynamic Filter Builder**: Add multiple filter conditions with different field types
- **Multi-Type Filter Support**: Supports text, number, date, amount, single-select, multi-select, and boolean fields
- **Real-Time Filtering**: Table updates immediately as filters are applied or modified
- **Sortable Data Table**: Click column headers to sort data
- **Record Counts**: Displays total and filtered record counts

### 📊 Supported Field Types & Operators

#### Text Fields
- Operators: Equals, Contains, Starts With, Ends With, Does Not Contain
- Input: Text input field

#### Number Fields
- Operators: Equals, Greater Than, Less Than, Greater Than or Equal, Less Than or Equal
- Input: Number input field with validation

#### Date Fields
- Operators: Between (date range)
- Input: Date range picker with calendar interface

#### Amount/Currency Fields
- Operators: Between (amount range)
- Input: Number inputs for min/max amounts

#### Single Select Fields
- Operators: Is, Is Not
- Input: Dropdown with predefined options

#### Multi-Select Fields
- Operators: In, Not In
- Input: Multi-select dropdown with checkboxes

#### Boolean Fields
- Operators: Is
- Input: Toggle switch

### 🏗️ Architecture

The application follows a modular architecture with clear separation of concerns:

```
src/
├── components/          # React components
│   ├── FilterBuilder.tsx    # Main filter container
│   ├── FilterRow.tsx        # Individual filter row
│   ├── ValueInput.tsx       # Dynamic input component
│   └── DataTable.tsx        # Data table with sorting
├── data/               # Data and configurations
│   ├── fieldDefinitions.ts  # Field type definitions
│   └── sampleData.ts        # Sample employee data (50+ records)
├── types/              # TypeScript type definitions
│   └── index.ts
└── utils/              # Utility functions
    └── filterUtils.ts      # Filtering logic
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd assessment
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173` (or the port shown in the terminal)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Usage

### Adding Filters

1. Click the "Add Filter" button to create a new filter condition
2. Select a field from the dropdown (e.g., Name, Department, Salary)
3. Choose an appropriate operator based on the field type
4. Enter the filter value using the appropriate input method
5. The table will update automatically as you modify filters

### Removing Filters

- Click the delete icon (🗑️) on any filter row to remove that specific filter
- Click "Clear All" to remove all filters at once

### Sorting Data

- Click any column header to sort by that column
- Click again to reverse the sort order

## Component Usage Examples

### FilterBuilder Component

```tsx
import { FilterBuilder } from './components/FilterBuilder';
import { FilterCondition } from './types';

const [conditions, setConditions] = useState<FilterCondition[]>([]);

<FilterBuilder
  conditions={conditions}
  onConditionsChange={setConditions}
/>
```

### DataTable Component

```tsx
import { DataTable } from './components/DataTable';
import { filterEmployees } from './utils/filterUtils';

const filteredData = filterEmployees(allData, conditions);

<DataTable
  employees={allData}
  filteredEmployees={filteredData}
/>
```

## Data Structure

The application works with employee data that includes:

- Basic information (id, name, email)
- Department and role
- Salary and join date
- Active status (boolean)
- Skills (array)
- Address (nested object: city, state, country)
- Projects count
- Last review date
- Performance rating

## Filtering Logic

- **AND Logic**: Multiple filters on different fields use AND logic (all must match)
- **Case-Insensitive**: Text filters are case-insensitive
- **Nested Objects**: Supports filtering on nested object properties (e.g., `address.city`)
- **Array Fields**: Supports filtering on array fields (e.g., skills)
- **Date Ranges**: Supports date range filtering with proper date comparison
- **Empty Values**: Filters with empty values are automatically skipped

## Technology Stack

- **React 18**: UI library
- **TypeScript**: Type safety
- **Vite**: Build tool and dev server
- **Material UI**: Component library and styling
- **Lucide React**: Icons

## Performance Optimizations

- Memoized filter calculations using `useMemo`
- Efficient filtering algorithms for 50+ records
- Optimized re-renders with React best practices
- Sticky table headers for better UX

## Future Enhancements

Potential improvements for production use:

- Filter persistence (localStorage)
- Export to CSV/JSON
- Advanced operators (regex, custom ranges)
- Debounced filter updates
- Accessibility improvements (ARIA labels, keyboard navigation)
- Filter presets/saved filters
- OR logic within same field
- Filter validation and error messages

## License

This project is created for assessment purposes.

## Author

Built as part of a frontend developer assessment demonstrating:
- React and TypeScript expertise
- Component architecture and modularity
- State management
- Complex filtering logic
- User interface design

