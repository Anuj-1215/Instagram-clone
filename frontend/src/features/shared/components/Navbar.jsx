import CreatePost from '../../post/pages/CreatePost'
import '../navbar.scss'
import { useNavigate } from 'react-router'


const Navbar = () => {

    const navigate = useNavigate()

  return (
      <nav className="navbar">
          <p>Insta</p>    
          <button
              onClick={() => {navigate('/createPost')}}
              className="button primary-button">New Post
          </button>
      </nav>
  )
}

export default Navbar
