import { Heart, MessageCircle, Send, Bookmark } from 'lucide-react'
import { usePost } from '../hook/usePost'

const PostComponent = ({user, post}) => {
  
  const { handleLike } = usePost()

  const likeHandler = async () => {
    await handleLike(post._id)
  }

  return (
    <div className="post">
        <div className="user">
            <div className="img-wrapper">
                <img src={user.profileImage} alt="profile image" />                              
            </div>
            <p>{user.username}</p>
        </div>
        <img src={post.imgUrl} alt="post" />
                                        
        <div className="icons">
        <div className="left">
          
          <button onClick={likeHandler}><Heart
            className={`icon ${post.isLiked ? 'like-icon' : ''}`}
            stroke={post.isLiked ? '#ed4956' : 'currentColor'}
            fill={post.isLiked ? '#ed4956' : 'none'}
            size={22} />
          </button>

          <button><MessageCircle
            className='icon comment-icon'
            size={22} />
          </button>

          <button><Send
            className='icon share-icon'
            size={22} />
          </button>

              </div>
            <div className="right">
                <button><Bookmark className='icon save-icon' size={22} /></button>
            </div>
        </div>
        <div className="bottom">
          <p className="caption">{post.caption}</p>
        </div>
      </div>
      
  )
}

export default PostComponent
