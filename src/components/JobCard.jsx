const JobCard = ({ job, searchTerm }) => {

  const highlight = (text) => {
    if (!searchTerm) return text;
    const parts = text.split(new RegExp(`(${searchTerm})`, "gi"));
    return parts.map((part, index) =>
      part.toLowerCase() === searchTerm.toLowerCase()
        ? <mark key={index}>{part}</mark>
        : part
    );
  };

  const companyInitial = job.company.charAt(0);

  return (
    <div className="card">
      <div className="card-header">
        <div className="logo">{companyInitial}</div>
        <div>
          <h3>{highlight(job.title)}</h3>
          <p>{job.company}</p>
        </div>
      </div>

      <p className="location">{job.location}</p>
      <span className="badge">{job.type}</span>

      <button className="apply-btn">Apply Now</button>
    </div>
  );
};

export default JobCard;
