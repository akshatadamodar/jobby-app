import {Component} from 'react'
import Cookies from 'js-cookie'
import Header from '../Header'

class JobItemDetails extends Component {
  state = {jobDetails: {}, similarJobs: []}

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    const {match} = this.props
    const {id} = match.params

    const token = Cookies.get('jwt_token')

    const response = await fetch(`https://apis.ccbp.in/jobs/${id}`, {
      headers: {Authorization: `Bearer ${token}`},
    })

    const data = await response.json()

    if (response.ok) {
      this.setState({
        jobDetails: data.job_details,
        similarJobs: data.similar_jobs,
      })
    }
  }

  render() {
    const {jobDetails, similarJobs} = this.state

    return (
      <>
        <Header />

        <img src={jobDetails.company_logo_url} alt="job details company logo" />

        <h1>{jobDetails.title}</h1>

        <p>{jobDetails.rating}</p>
        <p>{jobDetails.location}</p>
        <p>{jobDetails.employment_type}</p>
        <p>{jobDetails.package_per_annum}</p>

        <h1>Description</h1>
        <a href={jobDetails.company_website_url}>Visit</a>
        <p>{jobDetails.job_description}</p>

        <h1>Skills</h1>

        <ul>
          {jobDetails.skills &&
            jobDetails.skills.map(skill => (
              <li key={skill.name}>
                <img src={skill.image_url} alt={skill.name} />
                <p>{skill.name}</p>
              </li>
            ))}
        </ul>

        <h1>Life at Company</h1>

        {jobDetails.life_at_company && (
          <>
            <p>{jobDetails.life_at_company.description}</p>
            <img
              src={jobDetails.life_at_company.image_url}
              alt="life at company"
            />
          </>
        )}

        <h1>Similar Jobs</h1>

        <ul>
          {similarJobs.map(job => (
            <li key={job.id}>
              <img src={job.company_logo_url} alt="similar job company logo" />

              <h1>{job.title}</h1>
              <p>{job.rating}</p>
              <p>{job.location}</p>
              <p>{job.employment_type}</p>

              <h1>Description</h1>
              <p>{job.job_description}</p>
            </li>
          ))}
        </ul>
      </>
    )
  }
}

export default JobItemDetails
