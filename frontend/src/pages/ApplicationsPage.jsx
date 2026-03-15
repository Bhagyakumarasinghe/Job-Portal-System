import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

const ApplicationsPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      setLoading(true);
      try {
        const { data } = await axiosClient.get("/applications/me");
        setApplications(data.applications);
      } catch (error) {
        setApplications([]);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  return (
    <main className="container section">
      <h1>My Applications</h1>
      {loading ? (
        <p>Loading applications...</p>
      ) : applications.length === 0 ? (
        <p>You have not applied for any jobs yet.</p>
      ) : (
        <section className="grid">
          {applications.map((application) => (
            <article key={application._id} className="card">
              <h3>{application.jobId?.title || "Job removed"}</h3>
              <p className="muted">{application.jobId?.company}</p>
              <p>Status: {application.status}</p>
              <a
                href={`http://localhost:5000/${application.resume}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                View Resume
              </a>
            </article>
          ))}
        </section>
      )}
    </main>
  );
};

export default ApplicationsPage;
