

const employees = [
  {
    id: 1,
    firstName: "Rahul",
    email: "employee1@gmail.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Fix login bug",
        taskDescription: "Resolve authentication issue in login module",
        taskDate: "2026-03-12",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create landing page",
        taskDescription: "Design and implement landing page UI",
        taskDate: "2026-03-10",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "API integration",
        taskDescription: "Integrate payment API with backend",
        taskDate: "2026-03-09",
        category: "Backend"
      }
    ]
  },
  {
    id: 2,
    firstName: "Amit",
    email: "employee2@gmail.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Database schema",
        taskDescription: "Design schema for user management",
        taskDate: "2026-03-13",
        category: "Database"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Dashboard UI",
        taskDescription: "Create dashboard layout using React",
        taskDate: "2026-03-12",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Bug testing",
        taskDescription: "Test application for UI bugs",
        taskDate: "2026-03-08",
        category: "Testing"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Email service",
        taskDescription: "Setup email notification service",
        taskDate: "2026-03-07",
        category: "Backend"
      }
    ]
  },
  {
    id: 3,
    firstName: "Priya",
    email: "employee3@gmail.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "User profile page",
        taskDescription: "Develop profile management page",
        taskDate: "2026-03-14",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Optimize queries",
        taskDescription: "Improve database query performance",
        taskDate: "2026-03-10",
        category: "Database"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Add dark mode",
        taskDescription: "Implement dark theme toggle",
        taskDate: "2026-03-15",
        category: "UI"
      }
    ]
  },
  {
    id: 4,
    firstName: "Vikram",
    email: "employee4@gmail.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "API documentation",
        taskDescription: "Write documentation for REST APIs",
        taskDate: "2026-03-16",
        category: "Documentation"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "UI bug fixes",
        taskDescription: "Fix alignment issues in navbar",
        taskDate: "2026-03-11",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Deployment",
        taskDescription: "Deploy application to production server",
        taskDate: "2026-03-09",
        category: "DevOps"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Form validation",
        taskDescription: "Add validation to signup form",
        taskDate: "2026-03-17",
        category: "Frontend"
      }
    ]
  },
  {
    id: 5,
    firstName: "Sneha",
    email: "employee5@gmail.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Performance testing",
        taskDescription: "Test system performance under load",
        taskDate: "2026-03-18",
        category: "Testing"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Refactor code",
        taskDescription: "Clean up and optimize existing code",
        taskDate: "2026-03-19",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "SEO optimization",
        taskDescription: "Improve website SEO structure",
        taskDate: "2026-03-06",
        category: "Marketing"
      }
    ]
  }
];
  
  const admin = [
    {
      "id": 1,
      "email": "admin@gmail.com",
      "password": "123"
    }
  ]
  
  export const setLocalStorage = () =>{
    if(!localStorage.getItem('employees')) {
      localStorage.setItem('employees', JSON.stringify(employees))
    }
    if(!localStorage.getItem('admin')) {
      localStorage.setItem('admin', JSON.stringify(admin))
    }
  }

  export const getLocalStorage = () =>{
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin= JSON.parse(localStorage.getItem('admin'))

    return {employees, admin}
  }