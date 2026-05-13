import { authAPI, usersAPI, tasksAPI, announcementsAPI, branchesAPI } from "./api";
import { mockUsers } from "../data/mockData";

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";

export const authService = {
  login: async (email, password) => {
    if (USE_MOCK) {
      const foundUser = mockUsers.find((u) => u.email === email);
      if (foundUser) {
        return { success: true, user: foundUser };
      }
      return { success: false, message: "Invalid credentials" };
    }
    try {
      const response = await authAPI.login(email, password);
      return { success: true, user: response.user };
    } catch (error) {
      return { success: false, message: error.message };
    }
  },
  logout: async () => {
    if (!USE_MOCK) {
      await authAPI.logout();
    }
  },
};

export const usersService = {
  getAll: async () => {
    if (USE_MOCK) {
      return mockUsers;
    }
    return usersAPI.getAll();
  },
  getByBranch: async (branch) => {
    if (USE_MOCK) {
      return mockUsers.filter((u) => u.branch === branch && u.role === "employee");
    }
    return usersAPI.getByBranch(branch);
  },
};

export const tasksService = {
  getAll: async () => {
    if (USE_MOCK) {
      const { mockTasks } = await import("../data/mockData");
      return mockTasks;
    }
    return tasksAPI.getAll();
  },
  getByBranch: async (branch) => {
    if (USE_MOCK) {
      const { mockTasks } = await import("../data/mockData");
      return mockTasks.filter((t) => t.branch === branch);
    }
    return tasksAPI.getByBranch(branch);
  },
};

export const announcementsService = {
  getAll: async () => {
    if (USE_MOCK) {
      const { mockAnnouncements } = await import("../data/mockData");
      return mockAnnouncements;
    }
    return announcementsAPI.getAll();
  },
  getByBranch: async (branch) => {
    if (USE_MOCK) {
      const { mockAnnouncements } = await import("../data/mockData");
      return mockAnnouncements.filter(
        (a) => a.branch === branch || a.branch === "all"
      );
    }
    return announcementsAPI.getByBranch(branch);
  },
};

export const branchesService = {
  getAll: async () => {
    if (USE_MOCK) {
      const { mockBranches } = await import("../data/mockData");
      return mockBranches;
    }
    return branchesAPI.getAll();
  },
};