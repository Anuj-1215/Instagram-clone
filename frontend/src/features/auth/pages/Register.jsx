import "../style/form.scss"
import { Link, useNavigate } from "react-router"
import { useState } from "react"
import { useAuth } from "../hooks/useAuth"

const Register = () => {
    const { loading, handleRegister } = useAuth()

    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')    
    const [password, setPassword] = useState('')

    const navigate = useNavigate()

    async function handleFormSubmit(e) {
        e.preventDefault()   

        await handleRegister(username, email, password)
        
        navigate('/')
    }


    if (loading) {
        return (
            <main>
                <h1>Loading....</h1>
            </main>
        )
    }


  return (
    <div>
          <main>
              <div className="form-container">
                  <h1 className="heading">Register</h1>
                  <form onSubmit={handleFormSubmit}>
                      
                    <input
                        type="text"
                        name="username"
                        placeholder="Enter Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                      />
                      
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                                            

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                                            
                      <button type="submit">Register</button>
                  
                  </form>

                  <p>Already have an account? <Link className='toggleAuthForm' to='/login'>Login</Link> </p>
              </div>
      </main>
    </div>
  )
}

export default Register
