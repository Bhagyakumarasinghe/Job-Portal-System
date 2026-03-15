import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import Pagination from "../components/Pagination";

const JobsPage = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const { data } = await axiosClient.get("/jobs", {
        params: { search: query, page, limit: 6 }
      });
      setJobs(data.jobs);
      setPagination(data.pagination);
    } catch (error) {
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [query, page]);

  const onSearch = (event) => {
    event.preventDefault();
    setPage(1);
    setQuery(search);
  };

  return (
    <main className="container section">
      <div className="page-head">
        <h1>Find your next role</h1>
        <p>Search by title, company or location and apply in a few clicks.</p>
      </div>

      <form className="search-row" onSubmit={onSearch}>
        <input
          type="text"
          placeholder="Search jobs, companies, locations"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Search
        </button>
      </form>

      {loading ? (
        <p>Loading jobs...</p>
      ) : jobs.length === 0 ? (
        <p>No jobs found.</p>
      ) : (
        <section className="grid jobs-grid">
          {jobs.map((job) => (
            <article key={job._id} className="card job-card">
              <h3>{job.title}</h3>
              <p className="muted">{job.company}</p>
              <p>{job.location}</p>
              <p>${job.salary.toLocaleString()} / year</p>
              <Link to={`/jobs/${job._id}`} className="btn btn-outline">
                View Details
              </Link>
            </article>
          ))}
        </section>
      )}

      <Pagination
        page={pagination.page || page}
        totalPages={pagination.totalPages || 1}
        onPageChange={setPage}
      />
    </main>
  );
};

export default JobsPage;
