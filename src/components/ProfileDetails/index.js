import {Component} from 'react'
import Cookies from 'js-cookie'

class ProfileDetails extends Component {
  state = {profile: null}

  componentDidMount() {
    this.getProfile()
  }

  getProfile = async () => {
    const jwtToken = Cookies.get('jwt_token')

    const response = await fetch('https://apis.ccbp.in/profile', {
      headers: {Authorization: `Bearer ${jwtToken}`},
    })

    const data = await response.json()

    if (response.ok) {
      this.setState({profile: data.profile_details})
    }
  }

  render() {
    const {profile} = this.state

    if (!profile) return null

    return (
      <>
        <img src={profile.profile_image_url} alt="profile" />
        <h1>{profile.name}</h1>
        <p>{profile.short_bio}</p>
      </>
    )
  }
}

export default ProfileDetails
