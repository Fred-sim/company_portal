import { useEffect, useState } from "react";
import { useAuth } from "../context/useAuth";
import { usersService, tasksService, branchesService } from "../services/dataService";

export default function EmployerDashboard() {
  const { user, logout } = useAuth();
  const [employees, setEmployees] = useState([]);
  const [allTasks, setAllTasks] = useState([]);
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [allUsers, allTasksData, allBranches] = await Promise.all([
          usersService.getAll(),
          tasksService.getAll(),
          branchesService.getAll(),
        ]);
        setEmployees(allUsers.filter((u) => u.role === "employee"));
        setAllTasks(allTasksData);
        setBranches(allBranches);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const pendingTasks = allTasks.filter((t) => t.status === "pending").length;
  const inProgressTasks = allTasks.filter((t) => t.status === "in-progress").length;

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-semibold">Company Portal</h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">Welcome, {user.name}</span>
              <span className="text-sm bg-purple-100 text-purple-800 px-2 py-1 rounded">
                Employer - {user.position}
              </span>
              <button
                onClick={logout}
                className="text-gray-600 hover:text-gray-800"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Consolidated Dashboard
          </h2>

          {loading ? (
            <div className="text-center py-8">Loading...</div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white p-4 rounded-lg shadow">
                  <h3 className="text-sm text-gray-500">Total Employees</h3>
                  <p className="text-2xl font-bold text-blue-600">{employees.length}</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                  <h3 className="text-sm text-gray-500">Branches</h3>
                  <p className="text-2xl font-bold text-green-600">{branches.length}</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                  <h3 className="text-sm text-gray-500">Pending Tasks</h3>
                  <p className="text-2xl font-bold text-yellow-600">{pendingTasks}</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                  <h3 className="text-sm text-gray-500">In Progress</h3>
                  <p className="text-2xl font-bold text-orange-600">{inProgressTasks}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-semibold mb-4">Branch Overview</h3>
                  <div className="space-y-3">
                    {branches.map((branch) => (
                      <div key={branch.id} className="border rounded-lg p-3">
                        <h4 className="font-medium">{branch.name}</h4>
                        <p className="text-sm text-gray-600">{branch.address}</p>
                        <p className="text-sm text-gray-500">
                          Employees: {employees.filter((e) => e.branch === branch.name).length}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-semibold mb-4">All Tasks</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead>
                        <tr>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                            Title
                          </th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                            Branch
                          </th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {allTasks.map((task) => (
                          <tr key={task.id}>
                            <td className="px-4 py-2 text-sm">{task.title}</td>
                            <td className="px-4 py-2 text-sm">{task.branch}</td>
                            <td className="px-4 py-2 text-sm">
                              <span
                                className={`px-2 py-1 text-xs rounded ${
                                  task.status === "completed"
                                    ? "bg-green-100 text-green-800"
                                    : task.status === "in-progress"
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-gray-100 text-gray-800"
                                }`}
                              >
                                {task.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}