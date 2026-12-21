import "../style/form.scss"
import { Link } from "react-router"
import axios from 'axios'
import { useState } from "react"

const Register = () => {
    
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [email, setEmail] = useState('')


    async function handleFormSubmit(e) {
        e.preventDefault()

        await axios.post('http://localhost:3000/api/auth/register', {
            username,
            email,
            password
        }, {
            withCredentials: true
        })
            .then(res => {
            console.log(res.data);
            
            })
        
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
