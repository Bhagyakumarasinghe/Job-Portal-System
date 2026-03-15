import { useEffect, useMemo, useState } from "react";
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
import axiosClient from "../api/axiosClient";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Legend, Tooltip);

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [message, setMessage] = useState("");

  const fetchAdminData = async () => {
    try {
      const [usersRes, jobsRes, analyticsRes] = await Promise.all([
        axiosClient.get("/admin/users"),
        axiosClient.get("/admin/jobs"),
        axiosClient.get("/admin/analytics")
      ]);

      setUsers(usersRes.data.users);
      setJobs(jobsRes.data.jobs);
      setAnalytics(analyticsRes.data);
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to fetch admin data");
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const applicationsByStatusData = useMemo(() => {
    const labels = analytics?.applicationsByStatus?.map((item) => item._id) || [];
    const values = analytics?.applicationsByStatus?.map((item) => item.count) || [];

    return {
      labels,
      datasets: [
        {
          label: "Applications",
          data: values,
          backgroundColor: ["#0a9396", "#ee9b00", "#ca6702", "#bb3e03", "#005f73"]
        }
      ]
    };
  }, [analytics]);

  const jobsPerMonthData = useMemo(() => {
    const labels =
      analytics?.jobsPerMonth?.map((item) => `${item._id.year}-${String(item._id.month).padStart(2, "0")}`) || [];
    const values = analytics?.jobsPerMonth?.map((item) => item.count) || [];

    return {
      labels,
      datasets: [
        {
          label: "Jobs Posted",
          data: values,
          backgroundColor: "#0a9396"
        }
      ]
    };
  }, [analytics]);

  const updateRole = async (userId, role) => {
    try {
      await axiosClient.patch(`/admin/users/${userId}/role`, { role });
      fetchAdminData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to update role");
    }
  };

  const deleteUser = async (userId) => {
    try {
      await axiosClient.delete(`/admin/users/${userId}`);
      fetchAdminData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to delete user");
    }
  };

  const deleteJob = async (jobId) => {
    try {
      await axiosClient.delete(`/admin/jobs/${jobId}`);
      fetchAdminData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to delete job");
    }
  };

  return (
    <main className="container section">
      <h1>Admin Dashboard</h1>
      {message && <p className="alert error">{message}</p>}

      <section className="stats-grid">
        <article className="card stat">
          <h3>Total Users</h3>
          <p>{analytics?.totals?.users || 0}</p>
        </article>
        <article className="card stat">
          <h3>Total Jobs</h3>
          <p>{analytics?.totals?.jobs || 0}</p>
        </article>
        <article className="card stat">
          <h3>Total Applications</h3>
          <p>{analytics?.totals?.applications || 0}</p>
        </article>
      </section>

      <section className="grid two-col">
        <article className="card">
          <h2>Applications by Status</h2>
          <Doughnut data={applicationsByStatusData} />
        </article>
        <article className="card">
          <h2>Jobs Posted per Month</h2>
          <Bar data={jobsPerMonthData} />
        </article>
      </section>

      <section className="card">
        <h2>Manage Users</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>
                    <div className="inline-actions">
                      <select value={user.role} onChange={(e) => updateRole(user._id, e.target.value)}>
                        <option value="jobseeker">jobseeker</option>
                        <option value="recruiter">recruiter</option>
                        <option value="admin">admin</option>
                      </select>
                      <button className="btn btn-danger" type="button" onClick={() => deleteUser(user._id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card">
        <h2>Manage Jobs</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Company</th>
                <th>Posted By</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job._id}>
                  <td>{job.title}</td>
                  <td>{job.company}</td>
                  <td>{job.createdBy?.name}</td>
                  <td>
                    <button className="btn btn-danger" type="button" onClick={() => deleteJob(job._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
};

export default AdminDashboard;
