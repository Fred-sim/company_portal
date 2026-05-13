// Mock data for company portal

export const mockUsers = [
  {
    id: 1,
    name: "John Smith",
    email: "john.smith@company.com",
    role: "employee",
    branch: "New York",
    position: "Software Engineer",
    avatar: "https://ui-avatars.com/api/?name=John+Smith&background=random"
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah.johnson@company.com",
    role: "employee",
    branch: "New York",
    position: "Product Manager",
    avatar: "https://ui-avatars.com/api/?name=Sarah+Johnson&background=random"
  },
  {
    id: 3,
    name: "Michael Chen",
    email: "michael.chen@company.com",
    role: "employee",
    branch: "Los Angeles",
    position: "Designer",
    avatar: "https://ui-avatars.com/api/?name=Michael+Chen&background=random"
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily.davis@company.com",
    role: "employee",
    branch: "Los Angeles",
    position: "Developer",
    avatar: "https://ui-avatars.com/api/?name=Emily+Davis&background=random"
  },
  {
    id: 5,
    name: "Robert Wilson",
    email: "robert.wilson@company.com",
    role: "employee",
    branch: "Chicago",
    position: "Analyst",
    avatar: "https://ui-avatars.com/api/?name=Robert+Wilson&background=random"
  },
  {
    id: 6,
    name: "Lisa Anderson",
    email: "lisa.anderson@company.com",
    role: "employer",
    branch: "Headquarters",
    position: "HR Director",
    avatar: "https://ui-avatars.com/api/?name=Lisa+Anderson&background=random"
  }
];

export const mockBranches = [
  { id: 1, name: "New York", address: "123 Main St, New York, NY", employees: 2 },
  { id: 2, name: "Los Angeles", address: "456 Sunset Blvd, Los Angeles, CA", employees: 2 },
  { id: 3, name: "Chicago", address: "789 Lake Shore Dr, Chicago, IL", employees: 1 },
  { id: 4, name: "Headquarters", address: "100 Corporate Plaza, New York, NY", employees: 1 }
];

export const mockTasks = [
  { id: 1, title: "Complete Q2 reports", branch: "New York", assignedTo: 1, status: "in-progress", dueDate: "2024-06-15" },
  { id: 2, title: "Design new landing page", branch: "Los Angeles", assignedTo: 3, status: "completed", dueDate: "2024-06-10" },
  { id: 3, title: "Client meeting prep", branch: "New York", assignedTo: 2, status: "pending", dueDate: "2024-06-20" },
  { id: 4, title: "Code review", branch: "Chicago", assignedTo: 5, status: "in-progress", dueDate: "2024-06-18" }
];

export const mockAnnouncements = [
  { id: 1, title: "New Office Opening", content: "We're excited to announce our new Chicago office!", branch: "all", date: "2024-06-01" },
  { id: 2, title: "Team Building Event", content: "NY team: Beach cleanup this Saturday", branch: "New York", date: "2024-06-05" },
  { id: 3, title: "LA Office Renovation", content: "LA office will be closed for renovation June 10-12", branch: "Los Angeles", date: "2024-06-03" }
];