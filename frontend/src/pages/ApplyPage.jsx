import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosClient from "../api/axiosClient";

const ApplyPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [resume, setResume] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!resume) {
      setError("Please upload your resume PDF");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("jobId", id);
      formData.append("resume", resume);

      await axiosClient.post("/applications", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      navigate("/applications");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to submit application");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container section auth-page">
      <h1>Apply for Job</h1>
      <form className="card form" onSubmit={onSubmit}>
        {error && <p className="alert error">{error}</p>}

        <label htmlFor="resume">Upload resume (PDF, max 2MB)</label>
        <input
          id="resume"
          type="file"
          accept="application/pdf"
          onChange={(event) => setResume(event.target.files?.[0] || null)}
        />

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Submitting..." : "Submit Application"}
        </button>
      </form>
    </main>
  );
};

export default ApplyPage;
