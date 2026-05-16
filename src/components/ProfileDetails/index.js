import {Component} from 'react'
import Cookies from 'js-cookie'

class ProfileDetails extends Component {
  state = {
    profile: null,
    isLoading: true,
    isFailed: false,
  }

  componentDidMount() {
    this.getProfile()
  }

  getProfile = async () => {
    this.setState({isLoading: true, isFailed: false})

    const token = Cookies.get('jwt_token')

    const response = await fetch('https://apis.ccbp.in/profile', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    if (response.ok) {
      const data = await response.json()
      this.setState({
        profile: data.profile_details,
        isLoading: false,
      })
    } else {
      this.setState({
        isFailed: true,
        isLoading: false,
      })
    }
  }

  render() {
    const {profile, isLoading, isFailed} = this.state

    if (isLoading) {
      return <div data-testid="loader">Loading</div>
    }

    if (isFailed) {
      return (
        <button type="button" onClick={this.getProfile}>
          Retry
        </button>
      )
    }

    return (
      <div>
        <img src={profile.profile_image_url} alt="profile" />
        <h1>{profile.name}</h1>
        <p>{profile.short_bio}</p>
      </div>
    )
  }
}

export default ProfileDetails