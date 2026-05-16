import {Link} from 'react-router-dom'

const JobItem = props => {
  const {job} = props

  return (
    <li>
      <Link to={`/jobs/${job.id}`}>
        <img src={job.company_logo_url} alt="company logo" />
        <h1>{job.title}</h1>
        <p>{job.rating}</p>
        <p>{job.location}</p>
        <p>{job.employment_type}</p>
        <p>{job.package_per_annum}</p>
        <h1>Description</h1>
        <p>{job.job_description}</p>
      </Link>
    </li>
  )
}

export default JobItem
