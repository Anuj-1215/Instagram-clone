import "../style/form.scss"
import { Link } from "react-router"
import axios from 'axios'

const Register = () => {
  return (
    <div>
          <main>
              <div className="form-container">
                  <h1 className="heading">Register</h1>
                  <form>
                      <input type="text" name="username" placeholder="Enter Username" />
                      <input type="email" name="email" placeholder="Enter email" />
                      <input type="password" name="password" placeholder="Enter Password" />
                      <button type="submit">Register</button>
                  </form>

                  <p>Already have an account? <Link className='toggleAuthForm' to='/login'>Login</Link> </p>
              </div>
      </main>
    </div>
  )
}

export default Register
