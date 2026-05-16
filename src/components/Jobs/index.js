import {Component} from 'react'
import Cookies from 'js-cookie'

import Header from '../Header'
import ProfileDetails from '../ProfileDetails'
import JobItem from '../JobItem'

const employmentTypesList = [
  {label: 'Full Time', employmentTypeId: 'FULLTIME'},
  {label: 'Part Time', employmentTypeId: 'PARTTIME'},
  {label: 'Freelance', employmentTypeId: 'FREELANCE'},
  {label: 'Internship', employmentTypeId: 'INTERNSHIP'},
]

const salaryRangesList = [
  {salaryRangeId: '1000000', label: '10 LPA and above'},
  {salaryRangeId: '2000000', label: '20 LPA and above'},
  {salaryRangeId: '3000000', label: '30 LPA and above'},
  {salaryRangeId: '4000000', label: '40 LPA and above'},
]

const locationsList = [
  {locationId: 'Hyderabad', label: 'Hyderabad'},
  {locationId: 'Bangalore', label: 'Bangalore'},
  {locationId: 'Chennai', label: 'Chennai'},
  {locationId: 'Delhi', label: 'Delhi'},
  {locationId: 'Mumbai', label: 'Mumbai'},
]

class Jobs extends Component {
  state = {
    jobsList: [],
    employmentTypes: [],
    salaryRange: '',
    searchInput: '',
    locations: [],
    isLoading: true,
    isFailed: false,
  }

  componentDidMount() {
    this.getJobs()
  }

  getJobs = async () => {
    this.setState({isLoading: true, isFailed: false})

    const {employmentTypes, salaryRange, searchInput, locations} = this.state
    const token = Cookies.get('jwt_token')

    const jobsApiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentTypes.join(
      ',',
    )}&minimum_package=${salaryRange}&search=${searchInput}`

    const response = await fetch(jobsApiUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: 'GET',
    })

    if (response.ok === true) {
      const data = await response.json()

      const filteredJobs =
        locations.length > 0
          ? data.jobs.filter(eachJob => locations.includes(eachJob.location))
          : data.jobs

      this.setState({
        jobsList: filteredJobs,
        isLoading: false,
      })
    } else {
      this.setState({
        isFailed: true,
        isLoading: false,
      })
    }
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickSearchButton = () => {
    this.getJobs()
  }

  onChangeEmploymentType = event => {
    const {value, checked} = event.target

    this.setState(
      prevState => ({
        employmentTypes: checked
          ? [...prevState.employmentTypes, value]
          : prevState.employmentTypes.filter(each => each !== value),
      }),
      this.getJobs,
    )
  }

  onChangeSalaryRange = event => {
    this.setState({salaryRange: event.target.value}, this.getJobs)
  }

  onChangeLocation = event => {
    const {value, checked} = event.target

    this.setState(
      prevState => ({
        locations: checked
          ? [...prevState.locations, value]
          : prevState.locations.filter(each => each !== value),
      }),
      this.getJobs,
    )
  }

  renderEmploymentTypes = () => (
    <ul>
      {employmentTypesList.map(eachType => (
        <li key={eachType.employmentTypeId}>
          <input
            type="checkbox"
            id={eachType.employmentTypeId}
            value={eachType.employmentTypeId}
            onChange={this.onChangeEmploymentType}
          />
          <label htmlFor={eachType.employmentTypeId}>{eachType.label}</label>
        </li>
      ))}
    </ul>
  )

  renderSalaryRanges = () => (
    <ul>
      {salaryRangesList.map(eachSalary => (
        <li key={eachSalary.salaryRangeId}>
          <input
            type="radio"
            id={eachSalary.salaryRangeId}
            name="salary"
            value={eachSalary.salaryRangeId}
            onChange={this.onChangeSalaryRange}
          />
          <label htmlFor={eachSalary.salaryRangeId}>{eachSalary.label}</label>
        </li>
      ))}
    </ul>
  )

  renderLocations = () => (
    <ul>
      {locationsList.map(eachLocation => (
        <li key={eachLocation.locationId}>
          <input
            type="checkbox"
            id={eachLocation.locationId}
            value={eachLocation.locationId}
            onChange={this.onChangeLocation}
          />
          <label htmlFor={eachLocation.locationId}>{eachLocation.label}</label>
        </li>
      ))}
    </ul>
  )

  renderLoadingView = () => (
    <div data-testid="loader">
      <p>Loading...</p>
    </div>
  )

  renderFailureView = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button type="button" onClick={this.getJobs}>
        Retry
      </button>
    </div>
  )

  renderJobsSuccessView = () => {
    const {jobsList} = this.state

    if (jobsList.length === 0) {
      return (
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no jobs"
          />
          <h1>No Jobs Found</h1>
          <p>We could not find any jobs. Try other filters</p>
        </div>
      )
    }

    return (
      <ul>
        {jobsList.map(eachJob => (
          <JobItem key={eachJob.id} job={eachJob} />
        ))}
      </ul>
    )
  }

  renderJobsView = () => {
    const {isLoading, isFailed} = this.state

    if (isLoading) {
      return this.renderLoadingView()
    }

    if (isFailed) {
      return this.renderFailureView()
    }

    return this.renderJobsSuccessView()
  }

  render() {
    const {searchInput} = this.state

    return (
      <>
        <Header />

        <div className="jobs-page-container">
          <div className="sidebar-container">
            <ProfileDetails />

            <hr />

            <h1>Type of Employment</h1>
            {this.renderEmploymentTypes()}

            <hr />

            <h1>Salary Range</h1>
            {this.renderSalaryRanges()}

            <hr />

            <h1>Location</h1>
            {this.renderLocations()}
          </div>

          <div className="jobs-container">
            <input
              type="search"
              value={searchInput}
              onChange={this.onChangeSearchInput}
            />

            <button
              type="button"
              data-testid="searchButton"
              onClick={this.onClickSearchButton}
            >
              Search
            </button>

            {this.renderJobsView()}
          </div>
        </div>
      </>
    )
  }
}

export default Jobs