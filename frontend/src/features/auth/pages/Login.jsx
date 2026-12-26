import { Link, useNavigate } from 'react-router'
import '../style/form.scss'
import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'

const Login = () => {

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const { user, handleLogin, loading } = useAuth()
    const navigate = useNavigate()

    if (loading) {
        return (
            <h1>Loading.....</h1>
        )
    }
    

    async function handleFormSubmit(e) {
        e.preventDefault()        

        await handleLogin(username, password)
            .then(res => {
            console.log(res);
            navigate('/')
        })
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
                          required
                          id='username'
                          type="text"
                          name="username"
                          placeholder="Enter Username"
                      />
                      
                      <input
                          onInput={(e) => { setPassword(e.target.value) }}
                          value={password}
                          id='password'
                          type="password"
                          required
                          name="password"
                          placeholder="Enter Password"
                      />
                      
                      <button className='button primary-button' type="submit">Login</button>
                  
                  </form>

                  <p>Don't have an account? <Link className='toggleAuthForm' to='/register'>Register</Link> </p>
              </div>
      </main>
    </div>
  )
}

export default Login
