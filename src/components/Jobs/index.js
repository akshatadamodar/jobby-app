import {Component} from 'react'
import Cookies from 'js-cookie'
import Header from '../Header'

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

class Jobs extends Component {
  state = {
    jobsList: [],
    employmentTypes: [],
    salaryRange: '',
    searchInput: '',
  }

  componentDidMount() {
    this.getJobs()
  }

  getJobs = async () => {
    const {employmentTypes, salaryRange, searchInput} = this.state
    const token = Cookies.get('jwt_token')

    const employmentParam = employmentTypes.join(',')

    const url =
      `https://apis.ccbp.in/jobs?employment_type=${employmentParam}` +
      `&minimum_package=${salaryRange}&search=${searchInput}`

    const response = await fetch(url, {
      headers: {Authorization: `Bearer ${token}`},
    })

    const data = await response.json()

    if (response.ok) {
      this.setState({jobsList: data.jobs})
    }
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onChangeEmploymentType = event => {
    const {employmentTypes} = this.state
    const {value, checked} = event.target

    if (checked) {
      this.setState(
        {employmentTypes: [...employmentTypes, value]},
        this.getJobs,
      )
    } else {
      this.setState(
        {
          employmentTypes: employmentTypes.filter(each => each !== value),
        },
        this.getJobs,
      )
    }
  }

  onChangeSalaryRange = event => {
    this.setState({salaryRange: event.target.value}, this.getJobs)
  }

  render() {
    const {jobsList, searchInput} = this.state

    return (
      <>
        <Header />

        <input
          type="search"
          value={searchInput}
          onChange={this.onChangeSearchInput}
        />

        <button type="button" data-testid="searchButton" onClick={this.getJobs}>
          Search
        </button>

        <h1>Type of Employment</h1>

        <ul>
          {employmentTypesList.map(type => (
            <li key={type.employmentTypeId}>
              <input
                type="checkbox"
                id={type.employmentTypeId}
                value={type.employmentTypeId}
                onChange={this.onChangeEmploymentType}
              />
              <label htmlFor={type.employmentTypeId}>{type.label}</label>
            </li>
          ))}
        </ul>

        <h1>Salary Range</h1>

        <ul>
          {salaryRangesList.map(range => (
            <li key={range.salaryRangeId}>
              <input
                type="radio"
                name="salary"
                id={range.salaryRangeId}
                value={range.salaryRangeId}
                onChange={this.onChangeSalaryRange}
              />
              <label htmlFor={range.salaryRangeId}>{range.label}</label>
            </li>
          ))}
        </ul>

        <ul>
          {jobsList.map(job => (
            <li key={job.id}>
              <img src={job.company_logo_url} alt="company logo" />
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

export default Jobs
