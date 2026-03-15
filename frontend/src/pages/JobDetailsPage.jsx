import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import { useAuth } from "../context/AuthContext";

const JobDetailsPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJob = async () => {
      setLoading(true);
      try {
        const { data } = await axiosClient.get(`/jobs/${id}`);
        setJob(data.job);
      } catch (error) {
        setJob(null);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  if (loading) {
    return <main className="container section">Loading job details...</main>;
  }

  if (!job) {
    return <main className="container section">Job not found.</main>;
  }

  return (
    <main className="container section">
      <article className="card job-detail">
        <h1>{job.title}</h1>
        <p className="muted">
          {job.company} • {job.location}
        </p>
        <p className="salary">${job.salary.toLocaleString()} / year</p>
        <p>{job.description}</p>

        {user?.role === "jobseeker" ? (
          <Link to={`/jobs/${job._id}/apply`} className="btn btn-primary">
            Apply Now
          </Link>
        ) : (
          <Link to="/login" className="btn btn-outline">
            Login as job seeker to apply
          </Link>
        )}
      </article>
    </main>
  );
};

export default JobDetailsPage;
