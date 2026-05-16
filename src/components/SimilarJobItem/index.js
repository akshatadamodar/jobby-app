const SimilarJobItem = props => {
  const {job} = props

  return (
    <li>
      <img src={job.company_logo_url} alt='similar job company logo' />
      <h1>{job.title}</h1>
      <p>{job.rating}</p>

      <h1>Description</h1>
      <p>{job.job_description}</p>

      <p>{job.location}</p>
      <p>{job.employment_type}</p>
    </li>
  )
}

export default SimilarJobItem
