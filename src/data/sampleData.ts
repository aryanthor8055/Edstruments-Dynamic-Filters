import type { Employee } from '../types';

// Generate sample employee data
export const generateSampleData = (): Employee[] => {
  const departments = ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Product', 'Design'];
  const roles = [
    'Senior Developer', 'Junior Developer', 'Tech Lead', 'Product Manager', 
    'Marketing Manager', 'Sales Representative', 'HR Manager', 'Finance Analyst',
    'Operations Manager', 'Designer', 'QA Engineer', 'DevOps Engineer'
  ];
  const cities = ['San Francisco', 'New York', 'Austin', 'Seattle', 'Boston', 'Chicago', 'Denver', 'Atlanta', 'Miami', 'Portland'];
  const states = ['CA', 'NY', 'TX', 'WA', 'MA', 'IL', 'CO', 'GA', 'FL', 'OR'];
  const skills = ['React', 'TypeScript', 'Node.js', 'GraphQL', 'Python', 'Java', 'AWS', 'Docker', 'Kubernetes', 'MongoDB', 'PostgreSQL', 'Redis'];
  
  const employees: Employee[] = [];
  
  const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'Robert', 'Jessica', 'William', 'Ashley', 'James', 'Amanda', 'Christopher', 'Melissa', 'Daniel', 'Nicole', 'Matthew', 'Michelle', 'Anthony', 'Kimberly'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee'];
  
  for (let i = 1; i <= 50; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const name = `${firstName} ${lastName}`;
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@company.com`;
    const department = departments[Math.floor(Math.random() * departments.length)];
    const role = roles[Math.floor(Math.random() * roles.length)];
    const salary = Math.floor(Math.random() * 100000) + 50000; // 50k - 150k
    const cityIndex = Math.floor(Math.random() * cities.length);
    const city = cities[cityIndex];
    const state = states[cityIndex];
    const isActive = Math.random() > 0.2; // 80% active
    const projects = Math.floor(Math.random() * 10) + 1;
    const performanceRating = Math.round((Math.random() * 2 + 3) * 10) / 10; // 3.0 - 5.0
    
    // Generate join date (random date in last 5 years)
    const joinDate = new Date();
    joinDate.setFullYear(joinDate.getFullYear() - Math.floor(Math.random() * 5));
    joinDate.setMonth(Math.floor(Math.random() * 12));
    joinDate.setDate(Math.floor(Math.random() * 28) + 1);
    
    // Generate last review date (within last year)
    const lastReview = new Date();
    lastReview.setMonth(lastReview.getMonth() - Math.floor(Math.random() * 12));
    lastReview.setDate(Math.floor(Math.random() * 28) + 1);
    
    // Generate random skills (2-5 skills)
    const numSkills = Math.floor(Math.random() * 4) + 2;
    const employeeSkills: string[] = [];
    const availableSkills = [...skills];
    for (let j = 0; j < numSkills; j++) {
      const skillIndex = Math.floor(Math.random() * availableSkills.length);
      employeeSkills.push(availableSkills.splice(skillIndex, 1)[0]);
    }
    
    employees.push({
      id: i,
      name,
      email,
      department,
      role,
      salary,
      joinDate: joinDate.toISOString().split('T')[0],
      isActive,
      skills: employeeSkills,
      address: {
        city,
        state,
        country: 'USA',
      },
      projects,
      lastReview: lastReview.toISOString().split('T')[0],
      performanceRating,
    });
  }
  
  return employees;
};

export const sampleData: Employee[] = generateSampleData();

