import '../style/createPost.scss'
import { useState, useRef } from 'react'
import { usePost } from '../hook/usePost'
import { useNavigate } from 'react-router'



const CreatePost = () => {

  const [caption, setCaption] = useState('')
  const postImageInputFeildRef = useRef(null)

  const navigate = useNavigate()

  const { loading, handleCreatePost } = usePost()
  

  async function submitHandler(e) {
    e.preventDefault()

    const file = postImageInputFeildRef.current.files[0]

    await handleCreatePost(file, caption)

    navigate('/')

  }

  if (loading) {
    return (
      <main>
        <h1>Creating Post</h1>
      </main>
    )
  }

  return (
    <main className="createPostPage">
      <div className="form-container">

        <h1>Create Post</h1>

        <form onSubmit={submitHandler}>

          <label
            className="post-image-label"
            htmlFor="postImage">Select Image
          </label>

          <input
            ref={postImageInputFeildRef}
            hidden
            type="file"
            name="postImage"
            id="postImage"
          />

          <input
            value={caption}
            onChange={(e) => {setCaption(e.target.value)}}
            type="text"
            name="caption"
            placeholder="Enter Caption"
            id="caption"
          />

          <button className="button primary-button">Create Post</button>

        </form>
      </div>
   </main>
  )
}

export default CreatePost
