import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

class Login extends Component {
  state = {username: '', password: '', errorMsg: ''}

  onChangeUsername = e => this.setState({username: e.target.value})

  onChangePassword = e => this.setState({password: e.target.value})

  onSubmitForm = async e => {
    e.preventDefault()

    const {username, password} = this.state

    const response = await fetch('https://apis.ccbp.in/login', {
      method: 'POST',
      body: JSON.stringify({username, password}),
    })

    const data = await response.json()

    if (response.ok) {
      Cookies.set('jwt_token', data.jwt_token, {expires: 30})
      this.props.history.replace('/')
    } else {
      this.setState({errorMsg: data.error_msg})
    }
  }

  render() {
    if (Cookies.get('jwt_token')) {
      return <Redirect to="/" />
    }

    const {errorMsg} = this.state

    return (
      <form onSubmit={this.onSubmitForm}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
        />

        <label htmlFor="username">USERNAME</label>

        <input
          id="username"
          type="text"
          placeholder="Username"
          onChange={this.onChangeUsername}
        />

        <label htmlFor="password">PASSWORD</label>

        <input
          id="password"
          type="password"
          placeholder="Password"
          onChange={this.onChangePassword}
        />

        <button type="submit">Login</button>

        {errorMsg && <p>{errorMsg}</p>}
      </form>
    )
  }
}

export default Login
