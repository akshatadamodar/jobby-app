import {Link} from 'react-router-dom'

const JobItem = ({job}) => (
  <li>
    <Link to={`/jobs/${job.id}`}>
      <img src={job.company_logo_url} alt="company logo" />

      <h1>{job.title}</h1>

      <p>{job.rating}</p>

      <p>{job.location}</p>

      <p>{job.employment_type}</p>

      <h1>Description</h1>

      <p>{job.job_description}</p>
    </Link>
  </li>
)

export default JobItem
