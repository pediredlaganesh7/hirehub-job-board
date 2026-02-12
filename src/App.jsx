import { useState } from "react";
import jobs from "./data/jobs";
import JobCard from "./components/JobCard";
import Filters from "./components/Filters";
import "./App.css";

function App() {

  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("All");
  const [type, setType] = useState("All");
  const [darkMode, setDarkMode] = useState(false);

  const filteredJobs = jobs
    .filter(job =>
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (location === "All" || job.location === location) &&
      (type === "All" || job.type === type)
    )
    .sort((a, b) => a.title.localeCompare(b.title));

  return (
    <div className={darkMode ? "app dark" : "app"}>

      {/* NAVBAR */}
      <nav className="navbar">
        <h2>HireHub</h2>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <h1>Find Your Dream Job</h1>
        <p>Browse and apply to the best opportunities</p>
      </section>

      {/* FILTERS */}
      <div className="container">
        <Filters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          location={location}
          setLocation={setLocation}
          type={type}
          setType={setType}
        />

        <p className="job-count">
          Showing {filteredJobs.length} job(s)
        </p>

        {filteredJobs.length === 0 ? (
          <div className="no-jobs">
            No jobs found. Try different filters.
          </div>
        ) : (
          <div className="grid">
            {filteredJobs.map(job => (
              <JobCard
                key={job.id}
                job={job}
                searchTerm={searchTerm}
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default App;
