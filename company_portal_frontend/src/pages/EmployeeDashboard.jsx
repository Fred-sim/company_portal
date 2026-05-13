import { useEffect, useState } from "react";
import { useAuth } from "../context/useAuth";
import { tasksService, announcementsService } from "../services/dataService";

export default function EmployeeDashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [branchTasks, branchAnnouncements] = await Promise.all([
          tasksService.getByBranch(user.branch),
          announcementsService.getByBranch(user.branch),
        ]);
        setTasks(branchTasks);
        setAnnouncements(branchAnnouncements);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user.branch]);

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-semibold">Company Portal</h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">Welcome, {user.name}</span>
              <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">
                {user.branch} - {user.position}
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
            {user.branch} Branch Dashboard
          </h2>

          {loading ? (
            <div className="text-center py-8">Loading...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-semibold mb-4">Your Tasks</h3>
                <div className="space-y-3">
                  {tasks.map((task) => (
                    <div key={task.id} className="border-l-4 border-blue-500 pl-4 py-2">
                      <h4 className="font-medium">{task.title}</h4>
                      <p className="text-sm text-gray-600">
                        Status:{" "}
                        <span
                          className={`capitalize ${
                            task.status === "completed"
                              ? "text-green-600"
                              : task.status === "in-progress"
                              ? "text-yellow-600"
                              : "text-gray-600"
                          }`}
                        >
                          {task.status}
                        </span>
                      </p>
                      <p className="text-sm text-gray-500">Due: {task.dueDate}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-semibold mb-4">Announcements</h3>
                <div className="space-y-3">
                  {announcements.map((announcement) => (
                    <div key={announcement.id} className="border-l-4 border-green-500 pl-4 py-2">
                      <h4 className="font-medium">{announcement.title}</h4>
                      <p className="text-sm text-gray-600">{announcement.content}</p>
                      <p className="text-xs text-gray-500">{announcement.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}