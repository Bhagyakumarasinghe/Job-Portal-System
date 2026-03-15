import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

const emptyForm = {
  title: "",
  company: "",
  location: "",
  salary: "",
  description: ""
};

const RecruiterDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState("");
  const [editingId, setEditingId] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  const fetchJobs = async () => {
    try {
      const { data } = await axiosClient.get("/jobs/recruiter/my-posts");
      setJobs(data.jobs);
    } catch (error) {
      setJobs([]);
    }
  };

  const fetchApplicants = async (jobId) => {
    if (!jobId) {
      setApplicants([]);
      return;
    }

    try {
      const { data } = await axiosClient.get(`/jobs/${jobId}/applicants`);
      setApplicants(data.applicants);
    } catch (error) {
      setApplicants([]);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    fetchApplicants(selectedJobId);
  }, [selectedJobId]);

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      if (editingId) {
        await axiosClient.put(`/jobs/${editingId}`, {
          ...form,
          salary: Number(form.salary)
        });
        setMessage("Job updated");
      } else {
        await axiosClient.post("/jobs", {
          ...form,
          salary: Number(form.salary)
        });
        setMessage("Job posted");
      }

      setForm(emptyForm);
      setEditingId("");
      fetchJobs();
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to save job");
    }
  };

  const onEdit = (job) => {
    setEditingId(job._id);
    setForm({
      title: job.title,
      company: job.company,
      location: job.location,
      salary: String(job.salary),
      description: job.description
    });
  };

  const onDelete = async (jobId) => {
    try {
      await axiosClient.delete(`/jobs/${jobId}`);
      if (selectedJobId === jobId) {
        setSelectedJobId("");
      }
      fetchJobs();
      setApplicants([]);
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to delete job");
    }
  };

  const onStatusChange = async (applicationId, status) => {
    try {
      await axiosClient.patch(`/applications/${applicationId}/status`, { status });
      fetchApplicants(selectedJobId);
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to update application status");
    }
  };

  return (
    <main className="container section">
      <h1>Recruiter Dashboard</h1>

      <section className="card form-card">
        <h2>{editingId ? "Edit Job" : "Post New Job"}</h2>
        {message && <p className="alert">{message}</p>}
        <form className="form" onSubmit={onSubmit}>
          <input name="title" placeholder="Job title" value={form.title} onChange={onChange} required />
          <input name="company" placeholder="Company" value={form.company} onChange={onChange} required />
          <input name="location" placeholder="Location" value={form.location} onChange={onChange} required />
          <input
            name="salary"
            type="number"
            min="0"
            placeholder="Salary"
            value={form.salary}
            onChange={onChange}
            required
          />
          <textarea
            name="description"
            placeholder="Job description"
            rows="4"
            value={form.description}
            onChange={onChange}
            required
          />
          <div className="inline-actions">
            <button className="btn btn-primary" type="submit">
              {editingId ? "Update Job" : "Post Job"}
            </button>
            {editingId && (
              <button
                className="btn btn-outline"
                type="button"
                onClick={() => {
                  setEditingId("");
                  setForm(emptyForm);
                }}
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="grid jobs-grid">
        {jobs.map((job) => (
          <article key={job._id} className="card">
            <h3>{job.title}</h3>
            <p className="muted">{job.company}</p>
            <p>{job.location}</p>
            <div className="inline-actions">
              <button className="btn btn-outline" type="button" onClick={() => onEdit(job)}>
                Edit
              </button>
              <button className="btn btn-danger" type="button" onClick={() => onDelete(job._id)}>
                Delete
              </button>
              <button
                className="btn btn-primary"
                type="button"
                onClick={() => setSelectedJobId(job._id)}
              >
                View Applicants
              </button>
            </div>
          </article>
        ))}
      </section>

      <section className="card">
        <h2>Applicants</h2>
        {!selectedJobId ? (
          <p>Select a job to view applicants.</p>
        ) : applicants.length === 0 ? (
          <p>No applicants yet.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Resume</th>
                  <th>Update</th>
                </tr>
              </thead>
              <tbody>
                {applicants.map((item) => (
                  <tr key={item._id}>
                    <td>{item.userId?.name}</td>
                    <td>{item.userId?.email}</td>
                    <td>{item.status}</td>
                    <td>
                      <a href={`http://localhost:5000/${item.resume}`} target="_blank" rel="noreferrer">
                        Open
                      </a>
                    </td>
                    <td>
                      <select value={item.status} onChange={(e) => onStatusChange(item._id, e.target.value)}>
                        <option value="submitted">submitted</option>
                        <option value="reviewed">reviewed</option>
                        <option value="shortlisted">shortlisted</option>
                        <option value="rejected">rejected</option>
                        <option value="hired">hired</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
};

export default RecruiterDashboard;
