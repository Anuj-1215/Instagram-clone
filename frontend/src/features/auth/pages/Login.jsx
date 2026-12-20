import { Link } from 'react-router'
import '../style/form.scss'

const Login = () => {
  return (
    <div>
          <main>
              <div className="form-container">
                  <h1 className='heading'>Login</h1>
                  <form>
                      <input type="text" name="username" placeholder="Enter Username" />
                      <input type="password" name="password" placeholder="Enter Password" />
                      <button type="submit">Login</button>
                  </form>

                  <p>Don't have an account? <Link className='toggleAuthForm' to='/register'>Register</Link> </p>
              </div>
      </main>
    </div>
  )
}

export default Login
