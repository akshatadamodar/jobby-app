import {Component} from 'react'
import Cookies from 'js-cookie'
import Header from '../Header'
import SimilarJobItem from '../SimilarJobItem'

class JobItemDetails extends Component {
  state = {
    jobDetails: {},
    similarJobs: [],
    isLoading: true,
    isFailed: false,
  }

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    this.setState({isLoading: true, isFailed: false})

    const {match} = this.props
    const {id} = match.params
    const token = Cookies.get('jwt_token')

    const response = await fetch(`https://apis.ccbp.in/jobs/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    if (response.ok === true) {
      const data = await response.json()
      this.setState({
        jobDetails: data.job_details,
        similarJobs: data.similar_jobs,
        isLoading: false,
      })
    } else {
      this.setState({isFailed: true, isLoading: false})
    }
  }

  renderLoadingView = () => <div data-testid="loader">Loading</div>

  renderFailureView = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button type="button" onClick={this.getJobDetails}>
        Retry
      </button>
    </div>
  )

  renderSuccessView = () => {
    const {jobDetails, similarJobs} = this.state
    const {
      title,
      rating,
      company_logo_url,
      company_website_url,
      location,
      employment_type,
      package_per_annum,
      job_description,
      skills,
      life_at_company,
    } = jobDetails

    return (
      <div>
        <img src={company_logo_url} alt="job details company logo" />
        <h1>{title}</h1>
        <p>{rating}</p>
        <p>{location}</p>
        <p>{employment_type}</p>
        <p>{package_per_annum}</p>

        <h1>Description</h1>
        <p>{job_description}</p>

        <a href={company_website_url} target="_blank" rel="noreferrer">
          Visit
        </a>

        <h1>Skills</h1>
        <ul>
          {skills.map(eachSkill => (
            <li key={eachSkill.name}>
              <img src={eachSkill.image_url} alt={eachSkill.name} />
              <p>{eachSkill.name}</p>
            </li>
          ))}
        </ul>

        <h1>Life at Company</h1>
        <p>{life_at_company.description}</p>
        <img src={life_at_company.image_url} alt="life at company" />

        <h1>Similar Jobs</h1>
        <ul>
          {similarJobs.map(eachJob => (
            <SimilarJobItem key={eachJob.id} job={eachJob} />
          ))}
        </ul>
      </div>
    )
  }

  render() {
    const {isLoading, isFailed} = this.state

    return (
      <>
        <Header />
        {isLoading && this.renderLoadingView()}
        {isFailed && this.renderFailureView()}
        {!isLoading && !isFailed && this.renderSuccessView()}
      </>
    )
  }
}

export default JobItemDetails