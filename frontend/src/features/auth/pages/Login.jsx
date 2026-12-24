import { Link } from 'react-router'
import '../style/form.scss'
import { useState } from 'react'

const Login = () => {

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    async function handleFormSubmit(e) {
        e.preventDefault()        
    }

  return (
    <div>
          <main>
              <div className="form-container">
                  <h1 className='heading'>Login</h1>
                  <form onSubmit={handleFormSubmit}>
                  
                      <input
                          onInput={(e) => { setUsername(e.target.value) }}
                          value={username}
                          type="text"
                          name="username"
                          placeholder="Enter Username"
                      />
                      
                      <input
                          onInput={(e) => { setPassword(e.target.value) }}
                          value={password}
                          type="password"
                          name="password"
                          placeholder="Enter Password"
                      />
                      
                      <button type="submit">Login</button>
                  
                  </form>

                  <p>Don't have an account? <Link className='toggleAuthForm' to='/register'>Register</Link> </p>
              </div>
      </main>
    </div>
  )
}

export default Login
