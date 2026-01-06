import React, { useMemo, useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  TableSortLabel,
} from '@mui/material';
import type { Employee } from '../types';

interface DataTableProps {
  employees: Employee[];
  filteredEmployees: Employee[];
}

type SortField = keyof Employee | 'address.city' | 'address.state';
type SortDirection = 'asc' | 'desc';

export const DataTable: React.FC<DataTableProps> = ({ employees, filteredEmployees }) => {
  const [sortField, setSortField] = useState<SortField>('id');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const getNestedValue = (obj: any, path: string): any => {
    return path.split('.').reduce((current, prop) => current?.[prop], obj);
  };

  const sortedEmployees = useMemo(() => {
    const sorted = [...filteredEmployees];
    sorted.sort((a, b) => {
      let aValue: any;
      let bValue: any;

      if (sortField.includes('.')) {
        aValue = getNestedValue(a, sortField);
        bValue = getNestedValue(b, sortField);
      } else {
        aValue = a[sortField as keyof Employee];
        bValue = b[sortField as keyof Employee];
      }

      // Handle different types
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortDirection === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
      }

      if (aValue instanceof Date && bValue instanceof Date) {
        return sortDirection === 'asc'
          ? aValue.getTime() - bValue.getTime()
          : bValue.getTime() - aValue.getTime();
      }

      if (Array.isArray(aValue) && Array.isArray(bValue)) {
        return sortDirection === 'asc'
          ? aValue.length - bValue.length
          : bValue.length - aValue.length;
      }

      return 0;
    });
    return sorted;
  }, [filteredEmployees, sortField, sortDirection]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };


  return (
    <Box>
      <Box 
        sx={{ 
          mb: 3, 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          p: 2,
          backgroundColor: 'background.paper',
          borderRadius: 1,
          boxShadow: 1
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600 }}>Employee Data</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
          Showing <strong>{filteredEmployees.length}</strong> of <strong>{employees.length}</strong> records
        </Typography>
      </Box>

      <TableContainer 
        component={Paper} 
        elevation={2}
        sx={{ 
          width: '100%',
          overflowX: 'auto',
          '& .MuiTable-root': {
            width: '100%',
            tableLayout: 'auto',
            minWidth: 1400,
          }
        }}
      >
        <Table stickyHeader sx={{ width: '100%' }}>
          <TableHead sx={{ backgroundColor: '#1976d2', '& .MuiTableCell-head': { color: '#ffffff !important', fontWeight: 600, backgroundColor: '#1976d2' }, '& .MuiTableSortLabel-root': { color: '#ffffff !important' }, '& .MuiTableSortLabel-icon': { color: '#ffffff !important', opacity: 1 } }}>
            <TableRow>
              <TableCell 
                sx={{ 
                  width: '4%', 
                  color: '#ffffff !important', 
                  fontWeight: 600,
                  backgroundColor: '#1976d2 !important',
                  '& .MuiTableSortLabel-root': { color: '#ffffff !important' }
                }}
              >
                <TableSortLabel
                  active={sortField === 'id'}
                  direction={sortField === 'id' ? sortDirection : 'asc'}
                  onClick={() => handleSort('id')}
                  sx={{ color: '#ffffff !important', '&:hover': { color: '#ffffff !important' }, '&.Mui-active': { color: '#ffffff !important' } }}
                >
                  ID
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ width: '10%', color: '#ffffff !important', fontWeight: 600, backgroundColor: '#1976d2 !important' }}>
                <TableSortLabel
                  active={sortField === 'name'}
                  direction={sortField === 'name' ? sortDirection : 'asc'}
                  onClick={() => handleSort('name')}
                  sx={{ color: '#ffffff !important', '&:hover': { color: '#ffffff !important' }, '&.Mui-active': { color: '#ffffff !important' } }}
                >
                  Name
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ width: '12%', color: '#ffffff !important', fontWeight: 600, backgroundColor: '#1976d2 !important' }}>
                <TableSortLabel
                  active={sortField === 'email'}
                  direction={sortField === 'email' ? sortDirection : 'asc'}
                  onClick={() => handleSort('email')}
                  sx={{ color: '#ffffff !important', '&:hover': { color: '#ffffff !important' }, '&.Mui-active': { color: '#ffffff !important' } }}
                >
                  Email
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ width: '8%', color: '#ffffff !important', fontWeight: 600, backgroundColor: '#1976d2 !important' }}>
                <TableSortLabel
                  active={sortField === 'department'}
                  direction={sortField === 'department' ? sortDirection : 'asc'}
                  onClick={() => handleSort('department')}
                  sx={{ color: '#ffffff !important', '&:hover': { color: '#ffffff !important' }, '&.Mui-active': { color: '#ffffff !important' } }}
                >
                  Department
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ width: '10%', color: '#ffffff !important', fontWeight: 600, backgroundColor: '#1976d2 !important' }}>
                <TableSortLabel
                  active={sortField === 'role'}
                  direction={sortField === 'role' ? sortDirection : 'asc'}
                  onClick={() => handleSort('role')}
                  sx={{ color: '#ffffff !important', '&:hover': { color: '#ffffff !important' }, '&.Mui-active': { color: '#ffffff !important' } }}
                >
                  Role
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ width: '7%', color: '#ffffff !important', fontWeight: 600, backgroundColor: '#1976d2 !important' }}>
                <TableSortLabel
                  active={sortField === 'salary'}
                  direction={sortField === 'salary' ? sortDirection : 'asc'}
                  onClick={() => handleSort('salary')}
                  sx={{ color: '#ffffff !important', '&:hover': { color: '#ffffff !important' }, '&.Mui-active': { color: '#ffffff !important' } }}
                >
                  Salary
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ width: '7%', color: '#ffffff !important', fontWeight: 600, backgroundColor: '#1976d2 !important' }}>
                <TableSortLabel
                  active={sortField === 'joinDate'}
                  direction={sortField === 'joinDate' ? sortDirection : 'asc'}
                  onClick={() => handleSort('joinDate')}
                  sx={{ color: '#ffffff !important', '&:hover': { color: '#ffffff !important' }, '&.Mui-active': { color: '#ffffff !important' } }}
                >
                  Join Date
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ width: '5%', color: '#ffffff !important', fontWeight: 600, backgroundColor: '#1976d2 !important' }}>
                <TableSortLabel
                  active={sortField === 'isActive'}
                  direction={sortField === 'isActive' ? sortDirection : 'asc'}
                  onClick={() => handleSort('isActive')}
                  sx={{ color: '#ffffff !important', '&:hover': { color: '#ffffff !important' }, '&.Mui-active': { color: '#ffffff !important' } }}
                >
                  Active
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ width: '12%', color: '#ffffff !important', fontWeight: 600, backgroundColor: '#1976d2 !important' }}>Skills</TableCell>
              <TableCell sx={{ width: '8%', color: '#ffffff !important', fontWeight: 600, backgroundColor: '#1976d2 !important' }}>
                <TableSortLabel
                  active={sortField === 'address.city'}
                  direction={sortField === 'address.city' ? sortDirection : 'asc'}
                  onClick={() => handleSort('address.city')}
                  sx={{ color: '#ffffff !important', '&:hover': { color: '#ffffff !important' }, '&.Mui-active': { color: '#ffffff !important' } }}
                >
                  City
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ width: '5%', color: '#ffffff !important', fontWeight: 600, backgroundColor: '#1976d2 !important' }}>
                <TableSortLabel
                  active={sortField === 'address.state'}
                  direction={sortField === 'address.state' ? sortDirection : 'asc'}
                  onClick={() => handleSort('address.state')}
                  sx={{ color: '#ffffff !important', '&:hover': { color: '#ffffff !important' }, '&.Mui-active': { color: '#ffffff !important' } }}
                >
                  State
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ width: '7%', minWidth: 80, color: '#ffffff !important', fontWeight: 600, backgroundColor: '#1976d2 !important' }}>
                <TableSortLabel
                  active={sortField === 'projects'}
                  direction={sortField === 'projects' ? sortDirection : 'asc'}
                  onClick={() => handleSort('projects')}
                  sx={{ color: '#ffffff !important', '&:hover': { color: '#ffffff !important' }, '&.Mui-active': { color: '#ffffff !important' } }}
                >
                  Projects
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ width: '7%', color: '#ffffff !important', fontWeight: 600, backgroundColor: '#1976d2 !important' }}>
                <TableSortLabel
                  active={sortField === 'lastReview'}
                  direction={sortField === 'lastReview' ? sortDirection : 'asc'}
                  onClick={() => handleSort('lastReview')}
                  sx={{ color: '#ffffff !important', '&:hover': { color: '#ffffff !important' }, '&.Mui-active': { color: '#ffffff !important' } }}
                >
                  Last Review
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ width: '6%', color: '#ffffff !important', fontWeight: 600, backgroundColor: '#1976d2 !important' }}>
                <TableSortLabel
                  active={sortField === 'performanceRating'}
                  direction={sortField === 'performanceRating' ? sortDirection : 'asc'}
                  onClick={() => handleSort('performanceRating')}
                  sx={{ color: '#ffffff !important', '&:hover': { color: '#ffffff !important' }, '&.Mui-active': { color: '#ffffff !important' } }}
                >
                  Rating
                </TableSortLabel>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sortedEmployees.length === 0 ? (
              <TableRow>
                <TableCell colSpan={14} align="center" sx={{ py: 4 }}>
                  <Typography variant="body1" color="text.secondary">
                    No results found
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              sortedEmployees.map((employee) => (
                <TableRow key={employee.id} hover sx={{ '&:hover': { backgroundColor: 'action.hover' } }}>
                  <TableCell sx={{ fontWeight: 500 }}>{employee.id}</TableCell>
                  <TableCell sx={{ wordBreak: 'break-word' }}>{employee.name}</TableCell>
                  <TableCell sx={{ color: 'primary.main', wordBreak: 'break-word', fontSize: '0.875rem' }}>{employee.email}</TableCell>
                  <TableCell sx={{ wordBreak: 'break-word' }}>{employee.department}</TableCell>
                  <TableCell sx={{ wordBreak: 'break-word' }}>{employee.role}</TableCell>
                  <TableCell sx={{ fontWeight: 500 }}>${employee.salary.toLocaleString()}</TableCell>
                  <TableCell>{employee.joinDate}</TableCell>
                  <TableCell>
                    <Box
                      component="span"
                      sx={{
                        px: 1,
                        py: 0.5,
                        borderRadius: 1,
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        backgroundColor: employee.isActive ? 'success.light' : 'error.light',
                        color: employee.isActive ? 'success.dark' : 'error.dark',
                      }}
                    >
                      {employee.isActive ? 'Yes' : 'No'}
                    </Box>
                  </TableCell>
                  <TableCell sx={{ wordBreak: 'break-word', fontSize: '0.875rem' }}>
                    {employee.skills.join(', ')}
                  </TableCell>
                  <TableCell>{employee.address.city}</TableCell>
                  <TableCell>{employee.address.state}</TableCell>
                  <TableCell sx={{ minWidth: 80, textAlign: 'center' }}>{employee.projects}</TableCell>
                  <TableCell>{employee.lastReview}</TableCell>
                  <TableCell sx={{ fontWeight: 500 }}>{employee.performanceRating}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

