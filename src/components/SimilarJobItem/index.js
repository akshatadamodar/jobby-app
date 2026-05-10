const SimilarJobItem = ({job}) => (
  <li>
    <img src={job.company_logo_url} alt="similar job company logo" />
    <h1>{job.title}</h1>
    <p>{job.rating}</p>
    <p>{job.location}</p>
    <p>{job.employment_type}</p>
    <p>{job.job_description}</p>
  </li>
)

export default SimilarJobItem
