import '../style/feed.scss'; 
import { usePost } from '../hook/usePost';
import { useEffect } from 'react';
import PostComponent from '../components/PostComponent';
import Navbar from '../../shared/components/Navbar';


const Feed = () => {

  const { feed, handleGetFeed, loading } = usePost()
  
  useEffect(() => {
    handleGetFeed()
  }, [])

  if (loading || !feed) {
    return (<main> <h1>Feed is loading...</h1> </main>)
  }
  

  return (
    <main className="feed-page">
      <Navbar />
          <div className="feed">
              <div className="posts">
          {feed.map(post => {
                    return <PostComponent key={post._id} user={post.user} post={post} />
                  })}
              </div>
          </div>
    </main>
  )
}

export default Feed
